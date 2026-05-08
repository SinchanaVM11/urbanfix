"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "50K+", label: "Issues Resolved" },
  { value: "120+", label: "Cities Covered" },
  { value: "98%", label: "AI Accuracy" },
  { value: "200K+", label: "Active Citizens" },
];

export default function StatsSection() {
  return (
    <section className="py-24 relative z-10 bg-black">
      <div className="container mx-auto px-4 md:px-6">
        <div className="glass-card rounded-3xl p-10 md:p-16 border border-white/10 relative overflow-hidden">
          {/* Inner Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-teal-500/10 rounded-[100%] blur-[80px]" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 relative z-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="flex flex-col items-center text-center"
              >
                <h4 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 mb-2">
                  {stat.value}
                </h4>
                <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
