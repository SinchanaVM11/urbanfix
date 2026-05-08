"use client";

import { useState, useEffect, useTransition } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, MapPin, CheckCircle2, Clock, Image as ImageIcon, Loader2, ArrowUp } from "lucide-react";
import { getIssues, updateIssueStatus, upvoteIssue } from "@/app/actions/issueActions";

export default function AdminPanel() {
  const [issues, setIssues] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  const fetchIssuesData = async () => {
    const res = await getIssues();
    if (res.success) {
      setIssues(res.issues);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchIssuesData();
    const interval = setInterval(fetchIssuesData, 5000); // refresh every 5s
    return () => clearInterval(interval);
  }, []);

  const updateStatus = (id: string, newStatus: string) => {
    startTransition(async () => {
      await updateIssueStatus(id, newStatus);
      await fetchIssuesData();
    });
  };

  const handleUpvote = (id: string) => {
    startTransition(async () => {
      await upvoteIssue(id);
      await fetchIssuesData();
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-6 bg-black">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-3 bg-teal-500/20 rounded-xl">
            <ShieldCheck className="w-8 h-8 text-teal-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Authority <span className="gradient-text">Portal</span></h1>
            <p className="text-gray-400">Manage, prioritize, and resolve citizen issues.</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-4 text-gray-400 font-medium">Issue ID / Type</th>
                  <th className="p-4 text-gray-400 font-medium">Location</th>
                  <th className="p-4 text-gray-400 font-medium">Votes</th>
                  <th className="p-4 text-gray-400 font-medium">Status</th>
                  <th className="p-4 text-gray-400 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {isLoading && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-400">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" /> Loading issues from Database...
                    </td>
                  </tr>
                )}
                {!isLoading && issues.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-400">
                      No issues reported yet.
                    </td>
                  </tr>
                )}
                {!isLoading && issues.map((issue, i) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={issue._id} 
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="p-4">
                      <div className="text-white font-semibold text-sm max-w-[200px] truncate" title={issue.title}>{issue.title}</div>
                      <div className="text-xs text-gray-400">{issue.category} • {issue.urgency}</div>
                    </td>
                    <td className="p-4 text-gray-300 flex items-center gap-2 text-sm max-w-[200px] truncate" title={issue.location}>
                      <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0" />
                      {issue.location}
                    </td>
                    <td className="p-4">
                       <button onClick={() => handleUpvote(issue._id)} className="flex items-center gap-1 text-teal-300 font-bold hover:text-teal-400">
                         <ArrowUp className="w-4 h-4" /> {issue.votes}
                       </button>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        issue.status === 'Resolved' ? 'bg-green-500/20 text-green-400' :
                        issue.status === 'In Progress' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {issue.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {issue.status !== "Resolved" && (
                          <>
                            <button 
                              onClick={() => updateStatus(issue._id, "In Progress")}
                              disabled={isPending}
                              className="p-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30 transition-colors disabled:opacity-50"
                              title="Mark In Progress"
                            >
                              <Clock className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => updateStatus(issue._id, "Resolved")}
                              disabled={isPending}
                              className="p-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors disabled:opacity-50"
                              title="Mark Resolved"
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <button 
                          className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                          title="View Proof / Upload Proof"
                        >
                          <ImageIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
