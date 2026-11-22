import { NextResponse } from "next/server";
import { generateText } from "ai";
import { model } from "@/lib/ai";
import { supabaseAdmin } from '@/lib/supabase';

export const runtime = "nodejs";

// ==========================================
// 1. CARLOS TECH LAUNCH PRICING
// ==========================================

const BASE_PRICES: Record<string, number> = {
  Business: 120000,
  "Business Plus": 250000,
  Enterprise: 400000,
};

const FEATURE_PRICES: Record<string, number> = {
  "E-commerce / Online Payments": 60000,
  "AI Customer Chatbot": 80000,
  "Booking / Appointment System": 50000,
  "Blog / Content Management": 25000,
  "Admin Dashboard": 60000,
  "Multi-language (English/Luganda)": 30000,
  "WhatsApp Integration": 15000,
  "Custom Graphics & Branding": 30000,
};

// Features already covered by the selected package.
const INCLUDED_FEATURES: Record<string, string[]> = {
  Business: [
    "WhatsApp Integration",
  ],
  "Business Plus": [
    "Custom Graphics & Branding",
  ],
  Enterprise: [],
};

// ==========================================
// 2. BLACK FRIDAY CAMPAIGN
// ==========================================

const BLACK_FRIDAY_DISCOUNT = 15;

function getKampalaDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Kampala",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function getCampaignDiscount() {
  const today = getKampalaDate();

  if (today >= "2026-11-21" && today <= "2026-11-30") {
    return BLACK_FRIDAY_DISCOUNT;
  }

  return 0;
}

// ==========================================
// 3. PRICING CALCULATION
// ==========================================

function calculatePrice(plan: string, features: string[]) {
  const basePrice = BASE_PRICES[plan];

  const included = INCLUDED_FEATURES[plan] || [];

  const additionalFeatures = features.filter(
    (feature) => !included.includes(feature)
  );

  const featureCost = additionalFeatures.reduce(
    (total, feature) => total + (FEATURE_PRICES[feature] || 0),
    0
  );

  const regularPrice = basePrice + featureCost;

  const discountPercentage = getCampaignDiscount();

  const discountAmount = Math.round(
    regularPrice * (discountPercentage / 100)
  );

  const finalPrice = regularPrice - discountAmount;

  return {
    basePrice,
    additionalFeatures,
    featureCost,
    regularPrice,
    discountPercentage,
    discountAmount,
    finalPrice,
  };
}

// ==========================================
// 4. DEVELOPMENT TIMELINE
// ==========================================

const FEATURE_DAYS: Record<string, number> = {
  "E-commerce / Online Payments": 3,
  "AI Customer Chatbot": 3,
  "Booking / Appointment System": 2,
  "Blog / Content Management": 1,
  "Admin Dashboard": 3,
  "Multi-language (English/Luganda)": 2,
  "WhatsApp Integration": 1,
  "Custom Graphics & Branding": 1,
};

function calculateTimeline(plan: string, features: string[]) {
  const baseDays: Record<string, number> = {
    Business: 7,
    "Business Plus": 14,
    Enterprise: 28,
  };

  const extraDays = features.reduce(
    (total, feature) => total + (FEATURE_DAYS[feature] || 0),
    0
  );

  const totalDays = baseDays[plan] + extraDays;
  const weeks = Math.ceil(totalDays / 7);

  return {
    totalDays,
    timeline: weeks === 1
      ? "Approximately 1 week"
      : weeks >= 4
        ? `Approximately ${weeks}+ weeks`
        : `Approximately ${weeks} weeks`,
  };
}

// ==========================================
// 5. FORMATTING
// ==========================================

function formatUGX(amount: number) {
  return `UGX ${new Intl.NumberFormat("en-UG").format(amount)}`;
}

// ==========================================
// 6. API HANDLER
// ==========================================

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const {
      name,
      email,
      phone,
      businessName,
      industry,
      goal,
      features,
      plan,
    } = data;

    // Validate required information.
    if (
      !name?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !industry?.trim() ||
      !goal?.trim()
    ) {
      return NextResponse.json(
        { success: false, error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!BASE_PRICES[plan]) {
      return NextResponse.json(
        { success: false, error: "Invalid package selected." },
        { status: 400 }
      );
    }

    if (
      !Array.isArray(features) ||
      features.length > Object.keys(FEATURE_PRICES).length ||
      !features.every(
        (feature: unknown) =>
          typeof feature === "string" &&
          Object.hasOwn(FEATURE_PRICES, feature)
      )
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid project features." },
        { status: 400 }
      );
    }

    if (
      name.length > 120 ||
      email.length > 254 ||
      phone.length > 40 ||
      (businessName?.length || 0) > 150 ||
      industry.length > 120 ||
      goal.length > 3000
    ) {
      return NextResponse.json(
        { success: false, error: "Some submitted information is too long." },
        { status: 400 }
      );
    }

    // ======================================
    // 7. RUN OUR PRICING ALGORITHM
    // ======================================

    const pricing = calculatePrice(plan, features);
    const timing = calculateTimeline(plan, features);

    const aiPrice = formatUGX(pricing.finalPrice);
    const aiTimeline = timing.timeline;

    // ======================================
    // 8. AI PROJECT ANALYSIS
    // ======================================

    let aiEstimate =
      `Based on your requirements, Carlos Tech recommends a ${plan} solution ` +
      `designed for your ${industry} business. The proposed solution will focus ` +
      `on achieving your stated goal while incorporating the requested features.`;

    try {
      const { text } = await generateText({
        model,
        system: `
You are the project consultant for Carlos Tech, a Ugandan digital solutions agency.

Your job is to analyse a client's project requirements and write a professional,
personalised project proposal summary.

Explain:
1. What solution would best address the client's problem.
2. How the requested features will help their business.
3. The practical value the proposed solution will provide.

RULES:
- Write only 2-4 professional sentences.
- Be realistic, clear and encouraging.
- Do not invent features the client did not request.
- Do not invent prices or timelines.
- Do not promise results or business growth.
- Do not change the selected package.
- Use plain, understandable English.
        `,
        prompt: `
Client business: ${businessName || "Not provided"}
Industry: ${industry}
Selected package: ${plan}
Project goal: ${goal}
Requested features: ${features.join(", ") || "Standard package features"}
        `,
      });

      if (text.trim()) {
        aiEstimate = text.trim();
      }
    } catch (aiError) {
      console.error("AI Project Analysis Error:", aiError);
    }

    // ======================================
    // 9. SAVE LEAD TO SUPABASE DATABASE 👈 (ADDED HERE)
    // ======================================
    try {
      const { error: dbError } = await supabaseAdmin
        .from('leads')
        .insert([
          {
            name: name,
            email: email,
            phone: phone,
            business_name: businessName || null,
            project_goal: goal,
            estimated_price: aiPrice,
          }
        ]);

      if (dbError) {
        console.error("Supabase Insert Error:", dbError);
        // We don't return an error here so the user still gets their quote
      } else {
        console.log("Lead successfully saved to Supabase.");
      }
    } catch (dbConnectionError) {
      console.error("Supabase Connection Error:", dbConnectionError);
    }

    // ======================================
    // 10. SEND LEAD TO CARLOS TECH EMAIL
    // ======================================

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (accessKey) {
      try {
        const emailResponse = await fetch(
          "https://api.web3forms.com/submit",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              access_key: accessKey,
              subject: `New Carlos Tech Lead - ${name}`,
              from_name: "Carlos Tech Project Scoping Engine",
              name,
              email,
              phone,
              business_name: businessName || "Not provided",
              industry,
              selected_package: plan,
              project_goal: goal,
              requested_features: features.join(", ") || "None",
              regular_price: formatUGX(pricing.regularPrice),
              discount: `${pricing.discountPercentage}%`,
              estimated_price: aiPrice,
              estimated_timeline: aiTimeline,
              ai_project_analysis: aiEstimate,
            }),
          }
        );

        if (!emailResponse.ok) {
          console.error("Web3Forms submission failed.");
        }
      } catch (emailError) {
        console.error("Web3Forms Error:", emailError);
      }
    } else {
      console.warn("WEB3FORMS_ACCESS_KEY is not configured.");
    }

    // ======================================
    // 11. RETURN PROPOSAL TO THE WEBSITE
    // ======================================

    return NextResponse.json({
      success: true,

      proposal: {
        plan,
        aiPrice,
        aiTimeline,
        aiEstimate,

        pricing: {
          basePrice: formatUGX(pricing.basePrice),
          featureCost: formatUGX(pricing.featureCost),
          regularPrice: formatUGX(pricing.regularPrice),
          discountPercentage: pricing.discountPercentage,
          discountAmount: formatUGX(pricing.discountAmount),
          finalPrice: aiPrice,
          additionalFeatures: pricing.additionalFeatures,
        },

        campaign: {
          active: pricing.discountPercentage > 0,
          name: pricing.discountPercentage > 0
            ? "Black Friday Launch Offer"
            : null,
        },

        disclaimer:
          "This is an estimated quotation. Final pricing and timelines " +
          "may change following consultation and confirmation of project requirements.",
      },
    });

  } catch (error) {
    console.error("Project Quotation Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "We couldn't generate your quotation. Please try again.",
      },
      { status: 500 }
    );
  }
  }
