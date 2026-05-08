"use client";

import { motion } from "framer-motion";
import { UploadCloud, Zap, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: UploadCloud,
    title: "1. Snap & Upload",
    description: "Take a picture or video of the civic issue and upload it to UrbanFix AI."
  },
  {
    icon: Zap,
    title: "2. AI Processing",
    description: "Our AI auto-detects the problem type, urgency, and exact GPS location."
  },
  {
    icon: CheckCircle2,
    title: "3. Fast Resolution",
    description: "Authorities are notified, issues are prioritized, and you get updates until resolved."
  }
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-teal-900/20 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            How <span className="gradient-text">It Works</span>
          </h2>
          <p className="text-gray-400 text-lg">
            A seamless experience from reporting an issue to seeing it fixed.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-center justify-center relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-teal-500/0 via-violet-500/50 to-teal-500/0 -z-10" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="flex flex-col items-center text-center max-w-sm"
            >
              <div className="w-24 h-24 rounded-full glass-card border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(20,184,166,0.1)] relative group">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-teal-500/20 to-violet-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <step.icon className="w-10 h-10 text-white group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
