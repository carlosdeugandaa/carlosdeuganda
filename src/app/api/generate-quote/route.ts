import { NextResponse } from 'next/server';
import { renderToBuffer } from '@react-pdf/renderer';
import QuotePDF from '@/components/QuotePDF';
import React from 'react';
import { generateText } from 'ai';
import { model } from '@/lib/ai';

export const runtime = 'nodejs';

const WEB3FORMS_ACCESS_KEY = "169ec679-4acf-412d-8368-bc5d56b59801";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, phone, businessName, industry, goal, features, plan } = data;

    // 1. THE AI PRICING ALGORITHM
    const systemPrompt = `
      You are a Senior Software Estimator for Carlos Tech (a Ugandan web agency). 
      Calculate a custom price in UGX based on the client's chosen tier and requested features.
      
      BASE PRICES:
      - "Business" (Starter): 200,000 UGX
      - "Business Plus" (Growth): 500,000 UGX
      - "Enterprise" (Custom): 1,200,000 UGX

      FEATURE ADD-ONS (Add to base price):
      - E-commerce / Online Payments: +150,000 UGX
      - AI Customer Chatbot: +200,000 UGX
      - Booking / Appointment System: +100,000 UGX
      - Blog / Content Management: +50,000 UGX
      - Admin Dashboard: +150,000 UGX
      - Multi-language (English/Luganda): +80,000 UGX
      - WhatsApp Integration: +40,000 UGX
      - Custom Graphics & Branding: +60,000 UGX

      TIMELINE:
      - Starter: 1 week
      - Growth: 2 weeks
      - Enterprise: 4+ weeks
      Add 3-5 days for every complex feature (E-commerce, AI, Dashboards).

      OUTPUT INSTRUCTIONS:
      Return ONLY a valid JSON object with no markdown formatting, no backticks, just the raw JSON. The JSON must have these exact keys:
      {
        "aiPrice": "UGX [Total Price]",
        "aiTimeline": "[Total time]",
        "aiEstimate": "A 2-3 sentence professional paragraph explaining why this technology is perfect for their specific goal. Be encouraging."
      }
    `;

    const prompt = `
      Client: ${name} from ${businessName || "a business"} in the ${industry} industry.
      Goal: ${goal}
      Selected Tier: ${plan}
      Requested Features: ${features.length > 0 ? features.join(", ") : "None"}
    `;

    const { text: aiResponse } = await generateText({
      model,
      system: systemPrompt,
      prompt,
    });

    // Clean and parse the AI response
    let aiData;
    try {
      const cleanJson = aiResponse.replace(/```json/g, "").replace(/```/g, "").trim();
      aiData = JSON.parse(cleanJson);
    } catch (e) {
      console.error("AI JSON Parse Error:", e, aiResponse);
      aiData = {
        aiPrice: `Est. UGX ${plan === "Business" ? "200,000" : plan === "Business Plus" ? "500,000" : "1,200,000"}+`,
        aiTimeline: plan === "Enterprise" ? "4+ Weeks" : "2 Weeks",
        aiEstimate: "Based on your goals, we will build a custom solution tailored to your business needs using modern web technologies."
      };
    }

    // 2. SEND LEAD DETAILS TO YOUR EMAIL VIA WEB3FORMS
    const formData = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New Lead: AI Project Proposal Generated for ${name}`,
      from_name: "Carlos Tech Scoping Engine",
      name: name,
      email: email,
      phone: phone,
      business_name: businessName || "N/A",
      industry: industry,
      plan_chosen: plan,
      client_goal: goal,
      requested_features: features.join(", ") || "None",
      predicted_price: aiData.aiPrice,
      predicted_timeline: aiData.aiTimeline,
      ai_summary: aiData.aiEstimate
    };

    // Fire and forget: we don't need to wait for this to finish before generating the PDF
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(formData),
    }).catch(err => console.error("Web3Forms Error:", err));

    // 3. GENERATE THE PDF FOR THE CLIENT
    const pdfBuffer = await renderToBuffer(
      React.createElement(QuotePDF, {
        clientName: name,
        clientEmail: email,
        plan,
        goal,
        features,
        aiEstimate: aiData.aiEstimate,
        aiTimeline: aiData.aiTimeline,
        aiPrice: aiData.aiPrice,
      }) as any
    );

    // 4. RETURN THE PDF TO THE USER FOR DOWNLOAD
    return new NextResponse(pdfBuffer as unknown as ReadableStream, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Proposal-${name.replace(/\s+/g, '-')}.pdf"`,
      },
    });

  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
    }
