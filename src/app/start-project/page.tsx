
"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  industry: string;
  goal: string;
  features: string[];
}

interface Proposal {
  aiPrice: string;
  aiTimeline: string;
  aiEstimate: string;
  plan: string;
  pricing?: {
    basePrice: number;
    featureCost: number;
    regularPrice: number;
    discountPercentage: number;
    discountAmount: number;
    finalPrice: number;
    additionalFeatures: string[];
  };
  campaign?: {
    active: boolean;
    name: string;
  };
  disclaimer?: string;
}

function ProjectForm() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "Business";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    industry: "",
    goal: "",
    features: [],
  });

  const availableFeatures = [
    "E-commerce / Online Payments",
    "AI Customer Chatbot",
    "Booking / Appointment System",
    "Blog / Content Management",
    "Admin Dashboard",
    "Multi-language (English/Luganda)",
    "WhatsApp Integration",
    "Custom Graphics & Branding",
  ];

  const handleFeatureToggle = (feature: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));
  };

  // GENERATE PROJECT ESTIMATE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/generate-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          plan,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to generate quotation."
        );
      }

      setProposal(result.proposal);

    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // DOWNLOAD ACTUAL PDF QUOTATION
  const handleDownloadPDF = async () => {
    if (!proposal) return;

    setIsDownloading(true);
    setError("");

    try {
      const response = await fetch("/api/generate-quote/pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          clientName: formData.name,
          clientEmail: formData.email,
          clientPhone: formData.phone,
          businessName: formData.businessName,
          industry: formData.industry,
          plan,
          goal: formData.goal,
          features: formData.features,
          proposal,
        }),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);

        throw new Error(
          result?.error || "Unable to download your quotation."
        );
      }

      const pdfBlob = await response.blob();
      const pdfUrl = window.URL.createObjectURL(pdfBlob);

      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = `Carlos-Tech-Quotation-${formData.name
        .trim()
        .replace(/[^a-z0-9]/gi, "-")
        .toLowerCase()}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(pdfUrl);

    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to download your quotation. Please try again."
      );
    } finally {
      setIsDownloading(false);
    }
  };

  // WHATSAPP MESSAGE
  const generateWhatsAppLink = () => {
    if (!proposal) return "#";

    const message = `
Hello Carlos Tech! I have generated a project quotation on your website.

CLIENT DETAILS
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Business: ${formData.businessName || "Not provided"}
Industry: ${formData.industry}

PROJECT DETAILS
Selected Package: ${plan}
Goal: ${formData.goal}

REQUESTED FEATURES
${formData.features.map((feature) => "- " + feature).join("\n") || "Standard features"}

ESTIMATED QUOTATION
Price: ${proposal.aiPrice}
Timeline: ${proposal.aiTimeline}

${proposal.campaign?.active ? `Campaign: ${proposal.campaign.name}` : ""}

I would like to discuss this project and confirm the final quotation.
    `.trim();

    return `https://wa.me/256755045225?text=${encodeURIComponent(message)}`;
  };

  // PROPOSAL RESULTS
  if (proposal) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto px-6 py-12"
      >
        <div className="bg-white rounded-3xl shadow-xl border border-black/5 overflow-hidden">

          <div className="bg-[#1a1a1a] text-white p-8 md:p-10 text-center">
            <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-5">
              <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <p className="text-sm text-gray-400 mb-2">
              YOUR PROJECT ESTIMATE IS READY
            </p>

            <h1 className="font-serif text-3xl md:text-4xl mb-3">
              Your Project Proposal
            </h1>

            <p className="text-gray-400">
              Thank you, {formData.name}. Here's an initial estimate based on your requirements.
            </p>
          </div>

          <div className="p-8 md:p-10">

            {/* ESTIMATED PRICE */}
            <div className="bg-[#f7f5f0] rounded-2xl p-6 md:p-8 text-center mb-8">
              <p className="text-sm text-[#6b6b6b] mb-2">
                ESTIMATED PROJECT INVESTMENT
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a]">
                {proposal.aiPrice}
              </h2>

              {proposal.campaign?.active && (
                <p className="text-sm text-green-700 mt-3 font-medium">
                  {proposal.campaign.name}
                  {proposal.pricing?.discountPercentage
                    ? ` — ${proposal.pricing.discountPercentage}% off`
                    : ""}
                </p>
              )}

              <div className="mt-5 pt-5 border-t border-black/10">
                <p className="text-sm text-[#6b6b6b]">
                  Estimated Development Timeline
                </p>
                <p className="text-lg font-semibold text-[#1a1a1a]">
                  {proposal.aiTimeline}
                </p>
              </div>
            </div>

            {/* PROPOSED SOLUTION */}
            <div className="mb-8">
              <h3 className="font-serif text-xl mb-3 text-[#1a1a1a]">
                Proposed Solution
              </h3>

              <p className="text-[#6b6b6b] leading-relaxed">
                {proposal.aiEstimate}
              </p>
            </div>

            {/* PROJECT SUMMARY */}
            <div className="mb-8">
              <h3 className="font-serif text-xl mb-3 text-[#1a1a1a]">
                Project Summary
              </h3>

              <div className="space-y-3 text-sm">
                <p><strong>Client:</strong> {formData.name}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
                <p><strong>Business:</strong> {formData.businessName || "Not provided"}</p>
                <p><strong>Package:</strong> {plan}</p>
                <p><strong>Industry:</strong> {formData.industry}</p>
                <p>
                  <strong>Features:</strong>{" "}
                  {formData.features.join(", ") || "Standard features"}
                </p>
              </div>
            </div>

            {/* PRICE BREAKDOWN */}
            {proposal.pricing && (
              <div className="mb-8 border border-black/10 rounded-xl p-5">
                <h3 className="font-serif text-xl mb-5 text-[#1a1a1a]">
                  Estimated Cost Breakdown
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6b6b6b]">Base package</span>
                    <span className="font-medium">
                      UGX {proposal.pricing.basePrice.toLocaleString("en-UG")}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-[#6b6b6b]">Additional features</span>
                    <span className="font-medium">
                      UGX {proposal.pricing.featureCost.toLocaleString("en-UG")}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-[#6b6b6b]">Subtotal</span>
                    <span className="font-medium">
                      UGX {proposal.pricing.regularPrice.toLocaleString("en-UG")}
                    </span>
                  </div>

                  {proposal.pricing.discountAmount > 0 && (
                    <div className="flex justify-between gap-4 text-green-700">
                      <span>
                        Discount ({proposal.pricing.discountPercentage}%)
                      </span>
                      <span className="font-medium">
                        - UGX {proposal.pricing.discountAmount.toLocaleString("en-UG")}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-black/10 pt-3 flex justify-between gap-4 font-bold">
                    <span>Estimated Total</span>
                    <span>
                      UGX {proposal.pricing.finalPrice.toLocaleString("en-UG")}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* DISCLAIMER */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8">
              <p className="font-semibold text-amber-900 mb-2">
                Important: This is an estimate, not a final quotation.
              </p>

              <p className="text-sm text-amber-800 leading-relaxed">
                The estimated price and timeline may change after further
                consultation, clarification of your requirements and project
                assessment by Carlos Tech. Your final quotation will be
                confirmed before development begins.
              </p>
            </div>

            {/* ACTIONS */}
            <div className="space-y-4">

              <Button
                type="button"
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="w-full rounded-full py-6 bg-[#1a1a1a] hover:bg-[#c56a4e] text-white"
              >
                {isDownloading
                  ? "Preparing Your PDF..."
                  : "Download Project Quotation"}
              </Button>

              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full rounded-full py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-medium transition"
              >
                Discuss My Project on WhatsApp
              </a>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 p-4 rounded-lg">
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={() => {
                  setProposal(null);
                  setError("");
                }}
                className="w-full text-sm text-[#6b6b6b] hover:text-[#c56a4e] py-2"
              >
                Back to Project Form
              </button>

            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // PROJECT FORM
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <p className="text-sm text-[#c56a4e] font-semibold tracking-widest mb-3">
          PROJECT SCOPING ENGINE
        </p>

        <h1 className="font-serif text-4xl md:text-5xl mb-4 text-[#1a1a1a]">
          Let's Scope Your Project
        </h1>

        <p className="text-[#6b6b6b]">
          You've selected the <strong>{plan}</strong> package.
          Tell us about your project and our AI-powered system
          will prepare an estimated quotation.
        </p>
      </motion.div>

      <form
        onSubmit={handleSubmit}
        className="space-y-8 bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-black/5"
      >

        {/* CLIENT DETAILS */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2 text-[#1a1a1a]">
            1. Your Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">
                Full Name
              </label>
              <Input
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">
                Email Address
              </label>
              <Input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">
                Phone / WhatsApp
              </label>
              <Input
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+256..."
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">
                Business Name
              </label>
              <Input
                value={formData.businessName}
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
                placeholder="Your business name"
              />
            </div>
          </div>
        </div>

        {/* BUSINESS INFORMATION */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2 text-[#1a1a1a]">
            2. About Your Business
          </h2>

          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">
              Industry
            </label>
            <Input
              required
              value={formData.industry}
              onChange={(e) =>
                setFormData({ ...formData, industry: e.target.value })
              }
              placeholder="e.g. Retail, Education, Hospitality..."
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">
              What do you want to achieve?
            </label>
            <Textarea
              required
              rows={4}
              value={formData.goal}
              onChange={(e) =>
                setFormData({ ...formData, goal: e.target.value })
              }
              placeholder="Describe the problem you want us to solve or what you want your project to accomplish..."
            />
          </div>
        </div>

        {/* FEATURES */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2 text-[#1a1a1a]">
            3. Required Features
          </h2>

          <p className="text-sm text-[#6b6b6b]">
            Select the features you think your project needs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {availableFeatures.map((feature) => (
              <label
                key={feature}
                className="flex items-center gap-3 p-3 border border-black/10 rounded-lg cursor-pointer hover:bg-gray-50 transition"
              >
                <input
                  type="checkbox"
                  checked={formData.features.includes(feature)}
                  onChange={() => handleFeatureToggle(feature)}
                  className="w-4 h-4 accent-[#c56a4e]"
                />

                <span className="text-sm text-[#1a1a1a]">
                  {feature}
                </span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 p-4 rounded-lg">
            {error}
          </p>
        )}

        {/* SUBMIT */}
        <div className="pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-[#1a1a1a] hover:bg-[#c56a4e] py-6 text-lg text-white"
          >
            {isSubmitting
              ? "Preparing Your Estimate..."
              : "Generate My Project Estimate"}
          </Button>

          <p className="text-xs text-center text-[#999] mt-4">
            No payment required. This is an initial estimate for discussion.
          </p>
        </div>

      </form>
    </div>
  );
}

export default function StartProjectPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24 bg-[#f7f5f0]">
        <Suspense
          fallback={
            <div className="text-center py-20">
              Loading form...
            </div>
          }
        >
          <ProjectForm />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
