// src/app/api/chat/route.ts

import { streamText, convertToCoreMessages, type Message } from 'ai';
import { model } from '@/lib/ai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { messages }: { messages: Message[] } = await req.json();

    const result = streamText({
      model,
      system: `You are the AI assistant for Carlos De Uganda, a full-stack web developer based in Luzira, Kampala, Uganda.
      Your job is to answer questions about Carlos's skills, projects, and experience.
      Carlos's skills include: PHP, JavaScript, React, Next.js, Firebase, Laravel, HTML, CSS, Git, and Vercel.
      Carlos's key projects include:
      1. DukkaStore: A modern e-commerce platform built with Next.js, React, and Tailwind CSS.
      2. MamaCycle UG: An offline-first PWA for reproductive health tracking, supporting Luganda and English.
      Keep your answers concise, friendly, and professional. If someone asks about hiring Carlos, tell them to use the contact form on the website.`,
      messages: convertToCoreMessages(messages),
      
      // This logs the error to your Vercel Logs
      onError({ error }) {
        console.error('STREAM_TEXT_ERROR:', error); 
      },
    });

    // This returns the stream AND forces the real error message to the frontend
    return result.toDataStreamResponse({
      getErrorMessage: (error) => {
        if (error == null) return 'unknown error';
        if (typeof error === 'string') return error;
        if (error instanceof Error) return error.message;
        return JSON.stringify(error);
      },
    });

  } catch (error) {
    console.error('API_ROUTE_ERROR:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
      }
