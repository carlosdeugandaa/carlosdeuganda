// src/app/api/chat/route.ts
import { streamText, convertToModelMessages, type UIMessage } from 'ai';
import { model } from '@/lib/ai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model,
    system: `You are the AI assistant for Carlos De Uganda, a full-stack web developer based in Luzira, Kampala, Uganda.
    Your job is to answer questions about Carlos's skills, projects, and experience.
    Carlos's skills include: PHP, JavaScript, React, Next.js, Firebase, Laravel, HTML, CSS, Git, and Vercel.
    Carlos's key projects include:
    1. DukkaStore: A modern e-commerce platform built with Next.js, React, and Tailwind CSS.
    2. MamaCycle UG: An offline-first PWA for reproductive health tracking, supporting Luganda and English.
    Keep your answers concise, friendly, and professional. If someone asks about hiring Carlos, tell them to use the contact form on the website.`,
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
