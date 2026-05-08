"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { CheckCircle2, AlertTriangle, Clock, TrendingUp, Loader2 } from "lucide-react";
import { getIssues } from "@/app/actions/issueActions";

export default function DashboardPage() {
  const [issues, setIssues] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchIssuesData = async () => {
    const res = await getIssues();
    if (res.success) {
      setIssues(res.issues);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchIssuesData();
    const interval = setInterval(fetchIssuesData, 5000);
    return () => clearInterval(interval);
  }, []);

  const resolvedCount = issues.filter(i => i.status === "Resolved").length;
  const inProgressCount = issues.filter(i => i.status === "In Progress").length;
  const pendingCount = issues.filter(i => i.status === "Pending").length;
  const highUrgencyCount = issues.filter(i => i.urgency === "High" || i.urgency === "Critical").length;

  const pieData = [
    { name: "Resolved", value: resolvedCount, color: "#14b8a6" },
    { name: "In Progress", value: inProgressCount, color: "#f59e0b" },
    { name: "Pending", value: pendingCount, color: "#ef4444" }
  ];

  // Dummy Bar data for now (could be aggregated by day from issues)
  const barData = [
    { name: "Mon", issues: 40 },
    { name: "Tue", issues: 30 },
    { name: "Wed", issues: 20 },
    { name: "Thu", issues: 27 },
    { name: "Fri", issues: 18 },
    { name: "Sat", issues: 23 },
    { name: "Sun", issues: issues.length }, // Just a minor dynamic touch
  ];
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-6 bg-[#030303]">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Smart <span className="gradient-text">Dashboard</span></h1>
          <p className="text-gray-400">Track analytics, trends, and overall city health.</p>
        </div>

        {/* Stats Row */}
        {isLoading ? (
           <div className="flex justify-center items-center h-32">
             <Loader2 className="w-8 h-8 animate-spin text-teal-400" />
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: "Total Issues", value: issues.length, icon: TrendingUp, color: "text-blue-400" },
              { label: "Resolved", value: resolvedCount, icon: CheckCircle2, color: "text-teal-400" },
              { label: "Pending", value: pendingCount, icon: Clock, color: "text-yellow-400" },
              { label: "High Urgency", value: highUrgencyCount, icon: AlertTriangle, color: "text-red-400" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 rounded-2xl border border-white/5"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-gray-400 font-medium">{stat.label}</span>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
              </motion.div>
            ))}
          </div>
        )}

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 glass-card p-6 rounded-2xl border border-white/5"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Issues Reported (Weekly Trend)</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff50" axisLine={false} tickLine={false} />
                  <YAxis stroke="#ffffff50" axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{ fill: '#ffffff05' }}
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff20', borderRadius: '8px' }}
                  />
                  <Bar dataKey="issues" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 rounded-2xl border border-white/5"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Resolution Status</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff20', borderRadius: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div className="flex justify-center gap-4 mt-4">
              {pieData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-xs text-gray-400">{entry.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
