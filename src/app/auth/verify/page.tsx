"use client";

import { useState, useTransition, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldCheck, Loader2, ArrowRight } from "lucide-react";
import { verifyOTP, resendOTP } from "@/app/actions/authActions";

export default function VerifyPage() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  useEffect(() => {
    if (!email) router.push("/auth/login");
  }, [email, router]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    startTransition(async () => {
      const res = await verifyOTP(email, otp);
      if (res.success) {
        setSuccessMsg("Verified successfully! Redirecting...");
        setTimeout(() => router.push("/auth/login"), 2000);
      } else {
        setError(res.error || "Verification failed");
      }
    });
  };

  const handleResend = async () => {
    setError("");
    setSuccessMsg("Resending...");
    const res = await resendOTP(email);
    if (res.success) {
      setSuccessMsg("New OTP sent to your email!");
    } else {
      setSuccessMsg("");
      setError(res.error || "Failed to resend");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card rounded-3xl p-8 relative z-10"
      >
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-violet-600 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-white text-center mb-2">Verify Email</h2>
        <p className="text-gray-400 text-center mb-6">We sent a 6-digit code to {email}</p>

        {error && <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/50 text-red-400 text-sm text-center">{error}</div>}
        {successMsg && <div className="mb-4 p-3 rounded-xl bg-green-500/20 border border-green-500/50 text-green-400 text-sm text-center">{successMsg}</div>}

        <form className="space-y-4" onSubmit={handleVerify}>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">6-Digit OTP</label>
            <input 
              type="text" 
              required
              maxLength={6}
              value={otp}
              onChange={e => setOtp(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-center tracking-[0.5em] font-mono text-xl focus:outline-none focus:border-teal-500 transition-colors"
              placeholder="••••••"
            />
          </div>
          
          <button 
            type="submit"
            disabled={isPending || otp.length < 6}
            className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-teal-500 to-violet-600 text-white font-bold hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Account"}
            {!isPending && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Didn't receive the code?{' '}
          <button type="button" onClick={handleResend} className="text-teal-400 font-medium hover:text-teal-300 transition-colors">
            Resend OTP
          </button>
        </p>
      </motion.div>
    </div>
  );
}
