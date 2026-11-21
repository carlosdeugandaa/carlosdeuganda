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
  const plan = searchParams.get("plan") || "Business Plus";

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [aiPrice, setAiPrice] = useState("");
  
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

    try {
      const response = await fetch("/api/generate-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, ...formData }),
      });

      if (!response.ok) throw new Error("Failed to generate");

      // Extract the price from the headers if we want to show it, or just use the PDF
      // Since we are streaming the PDF, we just trigger the download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Proposal-${formData.name.replace(/\s+/g, '-')}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      // Show the success screen with WhatsApp prompt
      setIsSuccess(true);
      
    } catch (error) {
      console.error(error);
      alert("Something went wrong generating your proposal.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-filled WhatsApp message
  const waMessage = encodeURIComponent(`Hi Carlos, I just generated a project proposal for the ${plan} plan. I'd like to discuss it further!`);
  const waLink = `https://wa.me/256755045225?text=${waMessage}`;

  if (isSuccess) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto text-center bg-white p-12 rounded-3xl shadow-2xl border border-black/5 mt-12">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl mb-4 text-[#1a1a1a]">Proposal Downloaded!</h2>
        <p className="text-[#6b6b6b] mb-8">
          Your custom PDF proposal has been downloaded to your device. We have also received your details.
        </p>
        
        <div className="bg-[#f7f5f0] p-6 rounded-2xl mb-8">
          <p className="text-lg font-medium mb-4 text-[#1a1a1a]">Want to get started immediately?</p>
          <a 
            href={waLink}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full px-8 py-4 bg-[#25D366] text-white font-medium rounded-full hover:bg-[#128C7E] transition shadow-lg"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Chat with Carlos on WhatsApp
          </a>
        </div>
        
        <button onClick={() => window.location.href = "/"} className="text-sm text-[#6b6b6b] hover:text-[#c56a4e] transition">
          Return to Homepage
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <h1 className="font-serif text-4xl md:text-5xl mb-4 dropcap text-[#1a1a1a]">Let's Scope Your Project</h1>
        <p className="text-[#6b6b6b]">
          You selected the <span className="font-bold text-[#1a1a1a]">{plan}</span> package. 
          Fill out the details below so our AI can generate a custom proposal tailored exactly to your business.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-black/5">
        
        {/* Section 1: Contact Info */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2 text-[#1a1a1a]">1. Your Details</h2>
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
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2 text-[#1a1a1a]">2. About Your Business</h2>
          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">What industry are you in?</label>
            <Input required value={formData.industry} onChange={(e) => setFormData({...formData, industry: e.target.value})} placeholder="e.g. Hospitality, Retail, Education..." />
          </div>
          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">What is the main goal of this project?</label>
            <Textarea required rows={4} value={formData.goal} onChange={(e) => setFormData({...formData, goal: e.target.value})} placeholder="Tell us what you want to achieve. (e.g. 'I want to sell my shoes online and accept Mobile Money' or 'I need a booking system for my clinic')." />
          </div>
        </div>

        {/* Section 3: Features */}
        <div className="space-y-4">
          <h2 className="font-serif text-2xl border-b border-black/10 pb-2 text-[#1a1a1a]">3. Required Features</h2>
          <p className="text-sm text-[#6b6b6b] mb-4">Select all the features you think you need.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {availableFeatures.map((feature) => (
              <label key={feature} className="flex items-center gap-3 p-3 border border-black/10 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                <input 
                  type="checkbox" 
                  checked={formData.features.includes(feature)}
                  onChange={() => handleFeatureToggle(feature)}
                  className="w-4 h-4 accent-[#c56a4e]"
                />
                <span className="text-sm text-[#1a1a1a]">{feature}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-6">
          <Button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-[#1a1a1a] hover:bg-[#c56a4e] py-6 text-lg text-white">
            {isSubmitting ? "AI is generating your proposal..." : "Generate Custom Proposal"}
          </Button>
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
        <Suspense fallback={<div className="text-center py-20">Loading form...</div>}>
          <ProjectForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
      }
