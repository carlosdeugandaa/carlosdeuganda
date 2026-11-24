import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { model } from '@/lib/ai';
import { supabaseAdmin } from '@/lib/supabase';

export const runtime = 'nodejs';

// The GitHub repository details
const GITHUB_OWNER = 'carlosdeugandaa';
const GITHUB_REPO = 'carlosdeuganda';

export async function POST(req: Request) {
  try {
    const { error_message, file_path, line_number } = await req.json();

    if (!error_message || !file_path) {
      return NextResponse.json(
        { error: 'Missing error_message or file_path' },
        { status: 400 }
      );
    }

    // 1. FETCH THE RAW FILE FROM GITHUB
    const githubResponse = await fetch(
      `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${file_path}`,
      {
        headers: {
          Authorization: `token ${process.env.GITHUB_PAT}`,
          Accept: 'application/vnd.github.v3.raw', // Gets the raw text directly
        },
      }
    );

    if (!githubResponse.ok) {
      throw new Error(`Failed to fetch ${file_path} from GitHub. Check your PAT token.`);
    }

    const rawCode = await githubResponse.text();
    
    // 2. EXTRACT ONLY THE BROKEN LINES (The "Sniper" Logic)
    const lines = rawCode.split('\n');
    const startLine = Math.max(0, (line_number || 1) - 15); // 15 lines before
    const endLine = Math.min(lines.length, (line_number || 1) + 15); // 15 lines after
    const codeSnippet = lines.slice(startLine, endLine).join('\n');

    // 3. ASK GROQ TO FIX IT
    const { text: aiSolution } = await generateText({
      model,
      system: `You are a Senior Next.js and TypeScript Debugger. 
      You will be given an error message and a specific snippet of code.
      Your job is to identify the bug and provide the exact fixed code.
      
      RULES:
      - Do NOT rewrite the entire file.
      - Only provide the fixed block of code.
      - Explain in 1 sentence what was wrong.
      - Use Markdown code blocks for the code.`,
      prompt: `
ERROR MESSAGE:
${error_message}

FILE: ${file_path}
LINE: ${line_number}

CODE SNIPPET:
\`\`\`
${codeSnippet}
\`\`\`
      `,
    });

    // 4. SAVE THE LOG TO SUPABASE
    const { error: dbError } = await supabaseAdmin
      .from('debug_logs')
      .insert([
        {
          error_message,
          file_path,
          line_number: line_number || null,
          code_snippet: codeSnippet,
          ai_solution: aiSolution,
          status: 'pending',
        },
      ]);

    if (dbError) {
      console.error('Supabase Error:', dbError);
    }

    // 5. RETURN THE SOLUTION
    return NextResponse.json({
      success: true,
      file_path,
      line_number,
      code_snippet: codeSnippet,
      ai_solution: aiSolution,
    });

  } catch (error: any) {
    console.error('Debugger Agent Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to debug' },
      { status: 500 }
    );
  }
}
