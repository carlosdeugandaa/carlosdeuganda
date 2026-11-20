"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

function ProjectForm() {
  const searchParams = useSearchParams();
  // This automatically grabs the plan they clicked on the homepage!
  const plan = searchParams.get("plan") || "Business Plus";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    industry: "",
    goal: "",
    features: [] as string[],
  });

  const availableFeatures = [
    "E-commerce / Online Payments",
    "AI Customer Chatbot",
    "Booking / Appointment System",
    "Blog / Content Management",
    "Admin Dashboard",
    "Multi-language (English/Luganda)",
    "WhatsApp Integration",
    "Custom Graphics & Branding"
  ];

  const handleFeatureToggle = (feature: string) => {
    setFormData((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // We will wire this up to the PDF generator in the next step!
    console.log("Submitting:", { plan, ...formData });
    
    // Simulate a delay for now
    setTimeout(() => {
      alert("Form submitted! In the next step, this will generate your PDF.");
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="font-serif text-4xl md:text-5xl mb-4 dropcap">
          Let's Scope Your Project
        </h1>
        <p className="text-[#6b6b6b]">
          You selected the <span className="font-bold text-[#1a1a1a]">{plan}</span> package. 
          Fill out the details below so we can generate a custom proposal tailored exactly to your business.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-black/5">
        
        {/* Section 1: Contact Info */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2">1. Your Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">Full Name</label>
              <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">Email Address</label>
              <Input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="john@business.com" />
            </div>
            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">Phone / WhatsApp</label>
              <Input required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="+256..." />
            </div>
            <div>
              <label className="block text-sm mb-1 text-[#6b6b6b]">Business Name</label>
              <Input value={formData.businessName} onChange={(e) => setFormData({...formData, businessName: e.target.value})} placeholder="e.g. Kampala Grill" />
            </div>
          </div>
        </div>

        {/* Section 2: The Business */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2">2. About Your Business</h2>
          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">What industry are you in?</label>
            <Input required value={formData.industry} onChange={(e) => setFormData({...formData, industry: e.target.value})} placeholder="e.g. Hospitality, Retail, Education, Real Estate..." />
          </div>
          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">What is the main goal of this project?</label>
            <Textarea required rows={4} value={formData.goal} onChange={(e) => setFormData({...formData, goal: e.target.value})} placeholder="Tell us what you want to achieve. (e.g. 'I want to sell my shoes online and accept Mobile Money' or 'I need a booking system for my clinic')." />
          </div>
        </div>

        {/* Section 3: Features */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2">3. Required Features</h2>
          <p className="text-sm text-[#6b6b6b] mb-4">Select all the features you think you need. If you aren't sure, don't worry—we will discuss it.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {availableFeatures.map((feature) => (
              <label key={feature} className="flex items-center gap-3 p-3 border border-black/10 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                <input 
                  type="checkbox" 
                  checked={formData.features.includes(feature)}
                  onChange={() => handleFeatureToggle(feature)}
                  className="w-4 h-4 accent-[#c56a4e]"
                />
                <span className="text-sm">{feature}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-6">
          <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-[#1a1a1a] hover:bg-[#c56a4e] py-6 text-lg">
            {isSubmitting ? "Generating Proposal..." : "Generate Custom Proposal"}
          </Button>
          <p className="text-center text-xs text-[#6b6b6b] mt-4">
            By clicking this, a custom PDF proposal will be generated and sent to Carlos Tech.
          </p>
        </div>

      </form>
    </div>
  );
}

// We wrap it in Suspense because we are using useSearchParams
export default function StartProjectPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24 bg-[#f7f5f0]">
        <Suspense fallback={<div className="text-center py-20">Loading form...</div>}>
          <ProjectForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
