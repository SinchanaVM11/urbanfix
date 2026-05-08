"use client";

import { motion } from "framer-motion";
import { Camera, Map, TrendingUp, ThumbsUp, ShieldCheck, MessageSquare, Bell, Trophy } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "AI Image Detection",
    description: "Upload an image and let our AI automatically detect and categorize the issue.",
    color: "text-teal-400",
    bg: "bg-teal-400/10"
  },
  {
    icon: Map,
    title: "Live Heatmaps",
    description: "View real-time map of all reported issues with severity indicators.",
    color: "text-violet-400",
    bg: "bg-violet-400/10"
  },
  {
    icon: TrendingUp,
    title: "Smart Analytics",
    description: "Dashboards showing resolved vs unresolved analytics and future predictions.",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    icon: ThumbsUp,
    title: "Community Voting",
    description: "Upvote critical problems to prioritize them for immediate authority action.",
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    icon: ShieldCheck,
    title: "Admin Panel",
    description: "Authorities can update statuses to Pending, In Progress, or Resolved with proof.",
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    icon: MessageSquare,
    title: "AI Chat Assistant",
    description: "24/7 AI chatbot helping you report issues and suggest safe routes.",
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  },
  {
    icon: Bell,
    title: "Emergency Alerts",
    description: "Instant notifications for severe hazards, roadblocks, or floods nearby.",
    color: "text-red-400",
    bg: "bg-red-400/10"
  },
  {
    icon: Trophy,
    title: "Civic Gamification",
    description: "Earn reward points and climb the leaderboard by keeping your city safe.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-24 relative z-10 bg-black">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Powered by <span className="gradient-text">Advanced AI</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to improve your city, packed into one beautiful platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.bg} ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-teal-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
