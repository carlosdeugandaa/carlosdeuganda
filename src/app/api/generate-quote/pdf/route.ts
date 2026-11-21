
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

    // CLIENT INFORMATION
    const clientName = cleanText(body.clientName, 100);
    const clientEmail = cleanText(body.clientEmail, 150);
    const clientPhone = cleanText(body.clientPhone, 30);
    const businessName = cleanText(body.businessName, 150);
    const industry = cleanText(body.industry, 100);

    // PROJECT INFORMATION
    const plan = cleanText(body.plan, 50);
    const goal = cleanText(body.goal, 2000);

    const features = Array.isArray(body.features)
      ? body.features
          .filter((feature: unknown) => typeof feature === 'string')
          .slice(0, 30)
          .map((feature: string) => cleanText(feature, 100))
      : [];

    // PROPOSAL INFORMATION
    const proposal = body.proposal;

    if (
      !clientName ||
      !clientEmail ||
      !plan ||
      !goal ||
      !proposal ||
      typeof proposal !== 'object'
    ) {
      return NextResponse.json(
        { success: false, error: 'Missing required quotation information.' },
        { status: 400 }
      );
    }

    const aiEstimate = cleanText(proposal.aiEstimate, 3000);
    const aiTimeline = cleanText(proposal.aiTimeline, 100);
    const aiPrice = cleanText(proposal.aiPrice, 100);

    if (!aiEstimate || !aiTimeline || !aiPrice) {
      return NextResponse.json(
        { success: false, error: 'Incomplete proposal information.' },
        { status: 400 }
      );
    }

    // PRICING BREAKDOWN
    let pricing;

    if (proposal.pricing && typeof proposal.pricing === 'object') {
      const p = proposal.pricing;

      const numericFields = [
        p.basePrice,
        p.featureCost,
        p.regularPrice,
        p.discountPercentage,
        p.discountAmount,
        p.finalPrice,
      ];

      if (
        numericFields.every(
          (value: unknown) =>
            typeof value === 'number' &&
            Number.isFinite(value) &&
            value >= 0
        )
      ) {
        pricing = {
          basePrice: p.basePrice,
          featureCost: p.featureCost,
          regularPrice: p.regularPrice,
          discountPercentage: p.discountPercentage,
          discountAmount: p.discountAmount,
          finalPrice: p.finalPrice,
          additionalFeatures: Array.isArray(p.additionalFeatures)
            ? p.additionalFeatures
                .filter((item: unknown) => typeof item === 'string')
                .slice(0, 30)
                .map((item: string) => cleanText(item, 100))
            : [],
        };
      }
    }

    // CAMPAIGN INFORMATION
    const campaign =
      proposal.campaign &&
      typeof proposal.campaign.active === 'boolean'
        ? {
            active: proposal.campaign.active,
            name: cleanText(proposal.campaign.name, 100),
          }
        : undefined;

    // GENERATE PDF
    const pdfBuffer = await renderToBuffer(
      <QuotePDF
        clientName={clientName}
        clientEmail={clientEmail}
        clientPhone={clientPhone}
        businessName={businessName}
        industry={industry}
        plan={plan}
        goal={goal}
        features={features}
        aiEstimate={aiEstimate}
        aiTimeline={aiTimeline}
        aiPrice={aiPrice}
        pricing={pricing}
        campaign={campaign}
      />
    );

    const safeName = clientName
      .replace(/[^a-z0-9]/gi, '-')
      .replace(/-+/g, '-')
      .toLowerCase();

    const filename = `carlos-tech-quotation-${safeName || 'client'}.pdf`;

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
        error: 'Unable to generate the quotation PDF. Please try again.',
      },
      { status: 500 }
    );
  }
}
