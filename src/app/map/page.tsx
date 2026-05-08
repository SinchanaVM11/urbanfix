"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, AlertTriangle } from "lucide-react";
import { getIssues } from "@/app/actions/issueActions";

export default function MapPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [issues, setIssues] = useState<any[]>([]);

  const filters = ["All", "Pothole", "Garbage", "Streetlight", "Traffic"];

  useEffect(() => {
    const fetchIssues = async () => {
      const res = await getIssues();
      if (res.success) {
        setIssues(res.issues);
      }
    };
    fetchIssues();
    const interval = setInterval(fetchIssues, 5000); // Simple real-time polling every 5s
    return () => clearInterval(interval);
  }, []);

  const filteredIssues = activeFilter === "All" 
    ? issues 
    : issues.filter(issue => issue.category.toLowerCase().includes(activeFilter.toLowerCase()) || activeFilter.toLowerCase().includes(issue.category.toLowerCase()));

  return (
    <div className="flex flex-col h-screen pt-20 bg-black">
      {/* Top Bar */}
      <div className="p-4 border-b border-white/10 glass z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by location or issue ID..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-white focus:outline-none focus:border-teal-400 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
          <Filter className="w-5 h-5 text-gray-400 mr-2" />
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeFilter === filter 
                  ? "bg-teal-500 text-white" 
                  : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container */}
      <div className="flex-1 relative w-full overflow-hidden bg-[#0a0a0a]">
        {/* Placeholder Map Background - in a real app this is react-map-gl */}
        <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/-122.4194,37.7749,14,0/1200x800?access_token=pk.dummy')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
        
        {/* Dynamic Map Markers */}
        {filteredIssues.map((issue, idx) => {
          // Note: In a real Mapbox implementation, we would use <Marker longitude={...} latitude={...}>
          // Here we are mapping them to random screen coordinates just for visualization since it's a CSS map.
          // For a real demo, we place them semi-randomly if latitude/longitude are hardcoded/dummy
          const topPos = `${20 + (idx * 15) % 60}%`;
          const leftPos = `${20 + (idx * 25) % 60}%`;
          
          let markerColor = "bg-green-500";
          let shadowColor = "#22c55e";
          if (issue.urgency === "High" || issue.urgency === "Critical") {
            markerColor = "bg-red-500";
            shadowColor = "#ef4444";
          } else if (issue.urgency === "Medium") {
            markerColor = "bg-yellow-500";
            shadowColor = "#eab308";
          }

          if (issue.status === "Resolved") {
            markerColor = "bg-green-500";
            shadowColor = "#22c55e";
          }

          return (
            <motion.div 
              key={issue._id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="absolute w-8 h-8 -ml-4 -mt-4 cursor-pointer group z-10"
              style={{ top: topPos, left: leftPos }}
            >
              {issue.urgency === "High" && issue.status !== "Resolved" && (
                <div className={`absolute inset-0 ${markerColor} rounded-full animate-ping opacity-30`} />
              )}
              <div className={`w-8 h-8 ${markerColor} border-2 border-white rounded-full flex items-center justify-center shadow-[0_0_15px_${shadowColor}]`}>
                {issue.status !== "Resolved" && issue.urgency === "High" && <AlertTriangle className="w-4 h-4 text-white" />}
              </div>
              {/* Tooltip */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 glass-card p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                <p className="text-white font-bold text-sm">{issue.title || issue.category}</p>
                <p className={`text-xs ${markerColor.replace("bg-", "text-")}`}>{issue.urgency} Urgency - {issue.status}</p>
                <p className="text-gray-400 text-xs mt-1">{issue.location}</p>
              </div>
            </motion.div>
          );
        })}

        {/* Floating Legend */}
        <div className="absolute bottom-6 right-6 glass-card p-4 rounded-xl border border-white/10 shadow-2xl">
          <h4 className="text-white font-semibold text-sm mb-3">Severity Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
              <span className="text-gray-300 text-sm">High Priority</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_8px_#eab308]" />
              <span className="text-gray-300 text-sm">Medium Priority</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
              <span className="text-gray-300 text-sm">Resolved</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
