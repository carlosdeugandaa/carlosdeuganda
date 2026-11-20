import { NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import QuotePDF from '@/components/QuotePDF';
import React from 'react';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const { clientName, clientEmail, packageName, price, features } = await req.json();

    const stream = await renderToStream(
      // 👇 We added 'as any' to bypass the strict TypeScript error
      React.createElement(QuotePDF, { clientName, clientEmail, packageName, price, features }) as any
    );

    return new NextResponse(stream as unknown as ReadableStream, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Quote-${clientName.replace(/\s+/g, '-')}.pdf"`,
      },
    });
  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}
