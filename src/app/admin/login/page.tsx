"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase-browser";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // A timeout to prevent the page from hanging forever due to Supabase WebLock bug
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Login timed out. Please refresh the page and try again.")), 15000)
    );

    try {
      const { error } = await Promise.race([
        supabase.auth.signInWithPassword({
          email,
          password,
        }),
        timeout
      ]);

      if (error) {
        setError(error.message);
        setLoading(false);
      } else {
        // If successful, redirect to the admin dashboard
        router.push("/admin");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7f5f0] px-6">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-black/10">
        
        <div className="flex justify-center mb-8">
          <BrandLogo className="h-12 w-auto" />
        </div>

        <h1 className="font-serif text-2xl text-center mb-6 text-[#1a1a1a]">Admin Portal</h1>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 break-words">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="carlosdeuganda@gmail.com"
              required
              className="bg-transparent"
            />
          </div>
          <div>
            <label className="block text-sm mb-1 text-[#6b6b6b]">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="bg-transparent"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#1a1a1a] hover:bg-[#c56a4e] py-6 mt-2 text-white"
          >
            {loading ? "Logging in..." : "Log In"}
          </Button>
        </form>
      </div>
    </div>
  );
    }
