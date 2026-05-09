"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail, Loader2 } from "lucide-react";
import { forgotPassword } from "@/app/actions/authActions";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    startTransition(async () => {
      const res = await forgotPassword(email);
      if (res.success) {
        setSuccessMsg(res.message || "Success");
      } else {
        setError(res.error || "Failed to send reset link");
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-black relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[100px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card rounded-3xl p-8 relative z-10"
      >
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-teal-400 flex items-center justify-center">
            <Mail className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-white text-center mb-2">Reset Password</h2>
        <p className="text-gray-400 text-center mb-6">Enter your email to receive a reset link.</p>

        {error && <div className="mb-4 p-3 rounded-xl bg-red-500/20 border border-red-500/50 text-red-400 text-sm text-center">{error}</div>}
        {successMsg && <div className="mb-4 p-3 rounded-xl bg-green-500/20 border border-green-500/50 text-green-400 text-sm text-center">{successMsg}</div>}

        {!successMsg && (
          <form className="space-y-4" onSubmit={handleForgot}>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            
            <button 
              type="submit"
              disabled={isPending}
              className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-violet-600 to-teal-500 text-white font-bold hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Reset Link"}
              {!isPending && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        )}

        <p className="text-center text-gray-400 mt-6 text-sm">
          Remember your password?{' '}
          <Link href="/auth/login" className="text-violet-400 font-medium hover:text-violet-300 transition-colors">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
