
import React from 'react';
import { NextResponse } from 'next/server';
import { renderToBuffer } from '@react-pdf/renderer';
import QuotePDF from '@/components/QuotePDF';

export const runtime = 'nodejs';

function cleanText(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // CLIENT DETAILS
    const clientName = cleanText(body.clientName, 100);
    const clientEmail = cleanText(body.clientEmail, 150);
    const clientPhone = cleanText(body.clientPhone, 30);
    const businessName = cleanText(body.businessName, 150);
    const industry = cleanText(body.industry, 100);

    // PROJECT DETAILS
    const plan = cleanText(body.plan, 100);
    const goal = cleanText(body.goal, 2000);

    const features = Array.isArray(body.features)
      ? body.features
          .filter((feature: unknown) => typeof feature === 'string')
          .map((feature: string) => cleanText(feature, 100))
          .filter(Boolean)
          .slice(0, 30)
      : [];

    // AI-GENERATED PROPOSAL
    const proposal = body.proposal || {};

    const aiEstimate = cleanText(proposal.aiEstimate, 4000);
    const aiTimeline = cleanText(proposal.aiTimeline, 100);
    const aiPrice = cleanText(proposal.aiPrice, 100);
    
    const disclaimer = cleanText(
      proposal.disclaimer,
      1000
    ) || 'This is a preliminary estimate. Final pricing, scope and timeline will be confirmed after consultation.';

    // PRICING BREAKDOWN
    const rawPricing = proposal.pricing || {};

    const pricing = {
      basePrice: Number(rawPricing.basePrice) || 0,
      featureCost: Number(rawPricing.featureCost) || 0,
      regularPrice: Number(rawPricing.regularPrice) || 0,
      discountPercentage: Number(rawPricing.discountPercentage) || 0,
      discountAmount: Number(rawPricing.discountAmount) || 0,
      finalPrice: Number(rawPricing.finalPrice) || 0,
      additionalFeatures: Array.isArray(rawPricing.additionalFeatures)
        ? rawPricing.additionalFeatures
            .filter((feature: unknown) => typeof feature === 'string')
            .map((feature: string) => cleanText(feature, 100))
        : [],
    };

    // CAMPAIGN DETAILS
    const rawCampaign = proposal.campaign || {};

    const campaign = {
      active: Boolean(rawCampaign.active),
      name: cleanText(rawCampaign.name, 100),
    };

    // VALIDATION
    if (!clientName || !clientEmail || !plan || !goal) {
      return NextResponse.json(
        {
          success: false,
          message: 'Missing required quotation information.',
        },
        { status: 400 }
      );
    }

    if (!aiPrice || !aiTimeline || !aiEstimate) {
      return NextResponse.json(
        {
          success: false,
          message: 'The quotation details are incomplete. Please generate the estimate again.',
        },
        { status: 400 }
      );
    }

    // CREATE PDF DOCUMENT
    const pdfDocument = React.createElement(QuotePDF, {
      clientName,
      clientEmail,
      clientPhone,
      businessName,
      industry,
      plan,
      goal,
      features,
      aiEstimate,
      aiTimeline,
      aiPrice,
      pricing,
      campaign,
      disclaimer,
    });

    // RENDER PDF
    const pdfBuffer = await renderToBuffer(pdfDocument);

    // CREATE SAFE FILE NAME
    const safeName = clientName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'client';

    const filename = `carlos-tech-quotation-${safeName}.pdf`;

    // RETURN PDF FOR DOWNLOAD
    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });

  } catch (error) {
    console.error('PDF generation error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Unable to generate the quotation PDF. Please try again.',
      },
      { status: 500 }
    );
  }
}
