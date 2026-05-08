"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-black z-0" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[150px] mix-blend-screen" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] z-0" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-teal-500/30 mb-8"
        >
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span className="text-sm text-teal-100">AI-Powered City Management</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white max-w-5xl leading-tight"
        >
          Fixing Our Cities, <br />
          <span className="gradient-text">One Snap at a Time.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl"
        >
          Report potholes, garbage overflows, and traffic hazards using AI. 
          Real-time tracking, community voting, and instant authority alerts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="/report"
            className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-teal-400 to-violet-400 opacity-0 group-hover:opacity-20 transition-opacity" />
            Report an Issue
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/map"
            className="px-8 py-4 glass text-white font-semibold rounded-full hover:bg-white/10 transition-colors border border-white/20"
          >
            View Live Map
          </Link>
        </motion.div>

        {/* Floating Mockups / UI Elements */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 relative w-full max-w-4xl"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-violet-600 rounded-2xl blur opacity-30" />
          <div className="relative rounded-2xl glass border border-white/10 p-2 overflow-hidden shadow-2xl">
            <div className="w-full h-8 flex items-center px-4 gap-2 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            {/* Map Mockup visual */}
            <div className="w-full h-64 md:h-96 bg-[#0a0a0a] rounded-b-xl relative overflow-hidden flex items-center justify-center">
               <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/-122.4194,37.7749,12,0/800x600?access_token=pk.dummy')] opacity-30 bg-cover bg-center" />
               <motion.div 
                 className="absolute top-1/3 left-1/4 w-4 h-4 bg-red-500 rounded-full shadow-[0_0_20px_#ef4444]"
                 animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                 transition={{ duration: 2, repeat: Infinity }}
               />
               <motion.div 
                 className="absolute top-1/2 right-1/3 w-4 h-4 bg-teal-500 rounded-full shadow-[0_0_20px_#14b8a6]"
                 animate={{ scale: [1, 1.2, 1], opacity: [1, 0.8, 1] }}
                 transition={{ duration: 3, repeat: Infinity, delay: 1 }}
               />
               <motion.div 
                 className="absolute bottom-1/4 left-1/2 w-4 h-4 bg-violet-500 rounded-full shadow-[0_0_20px_#8b5cf6]"
                 animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                 transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
               />
               
               <div className="z-10 text-white/50 font-mono text-sm">Real-time Data Stream Active</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
