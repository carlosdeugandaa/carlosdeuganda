"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const packages = {
  Business: {
    price: "UGX 200,000",
    features: [
      "Basic Business Website (Up to 3 Pages)",
      "Responsive Design (Mobile Friendly)",
      "Standard Hosting & SSL Security",
      "Contact Form & WhatsApp Integration",
      "Basic SEO Setup",
    ],
  },
  "Business Plus": {
    price: "UGX 500,000",
    features: [
      "Business Website (Up to 7 Pages)",
      "Graphics Design (Logo & Branding)",
      "Custom Business Email",
      "Advanced SEO & Analytics",
      "Priority Support (24hr Response)",
    ],
  },
  Enterprise: {
    price: "From UGX 1,200,000",
    features: [
      "Custom Website & Web App (Up to 15 Pages)",
      "Full E-commerce + Payment Integration",
      "WhatsApp Automation & Chatbots",
      "IT Solutions & System Maintenance",
      "24/7 Dedicated Support",
    ],
  },
};

export default function QuoteForm() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedPackage, setSelectedPackage] = useState<keyof typeof packages>("Business Plus");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: name,
          clientEmail: email,
          packageName: selectedPackage,
          price: packages[selectedPackage].price,
          features: packages[selectedPackage].features,
        }),
      });

      if (!response.ok) throw new Error("Failed to generate");

      // Convert the response to a Blob and trigger download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Quote-${name.replace(/\s+/g, '-')}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error(error);
      alert("Something went wrong generating your quote.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md mx-auto mt-12 border border-black/10">
      <h3 className="font-serif text-2xl mb-2 text-center text-[#1a1a1a]">Generate Instant Quote</h3>
      <p className="text-sm text-[#6b6b6b] text-center mb-6">Select a package and download your branded PDF quote instantly.</p>
      
      <form onSubmit={handleGenerate} className="space-y-4">
        <div>
          <label className="block text-sm mb-1 text-[#6b6b6b]">Your Name / Business Name</label>
          <Input 
            required 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="e.g. Kampala Grill" 
            className="bg-transparent"
          />
        </div>
        <div>
          <label className="block text-sm mb-1 text-[#6b6b6b]">Email Address</label>
          <Input 
            type="email" 
            required 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="you@email.com" 
            className="bg-transparent"
          />
        </div>
        <div>
          <label className="block text-sm mb-1 text-[#6b6b6b]">Select Package</label>
          <select 
            value={selectedPackage} 
            onChange={(e) => setSelectedPackage(e.target.value as keyof typeof packages)}
            className="w-full h-10 px-3 py-2 border border-black/20 rounded-md text-sm bg-white focus:outline-none focus:border-[#c56a4e] text-[#1a1a1a]"
          >
            <option value="Business">Business (UGX 200,000)</option>
            <option value="Business Plus">Business Plus (UGX 500,000)</option>
            <option value="Enterprise">Enterprise (From UGX 1,200,000)</option>
          </select>
        </div>

        <Button type="submit" disabled={isGenerating} className="w-full rounded-full bg-[#1a1a1a] hover:bg-[#c56a4e] py-6 mt-4 text-white">
          {isGenerating ? "Generating PDF..." : "Download Quote PDF"}
        </Button>
      </form>
    </div>
  );
}
