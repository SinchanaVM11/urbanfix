"use client";

import { useState, useTransition } from "react";
import { motion } from "framer-motion";
import { Upload, MapPin, Camera, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { createIssue } from "@/app/actions/issueActions";
import { useRouter } from "next/navigation";

export default function ReportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const analyzeImage = () => {
    if (!file) return;
    setIsAnalyzing(true);
    // Dummy AI analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisResult({
        title: "Large Pothole Hazard",
        category: "Pothole",
        confidence: "98%",
        urgency: "High",
        location: "Koramangala, Bangalore",
        latitude: 12.9352,
        longitude: 77.6245,
        description: "Large deep pothole occupying central lane, hazardous for two-wheelers."
      });
    }, 2500);
  };

  const handleSubmit = () => {
    if (!analysisResult) return;
    
    startTransition(async () => {
      const res = await createIssue({
        title: analysisResult.title,
        category: analysisResult.category,
        description: analysisResult.description,
        urgency: analysisResult.urgency,
        location: analysisResult.location,
        latitude: analysisResult.latitude,
        longitude: analysisResult.longitude,
        imageUrl: "/dummy-image-url.jpg" // in real life, upload to s3/supabase storage
      });

      if (res.success) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/map");
        }, 2000);
      } else {
        alert("Failed to submit report: " + res.error);
      }
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Report an <span className="gradient-text">Issue</span>
          </h1>
          <p className="text-gray-400">Let our AI analyze the problem and notify the authorities instantly.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6 border border-white/10"
          >
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <Camera className="text-teal-400" />
              Upload Photo/Video
            </h2>
            
            <div className="border-2 border-dashed border-white/20 rounded-xl h-64 flex flex-col items-center justify-center relative overflow-hidden group hover:border-teal-400/50 transition-colors">
              <input 
                type="file" 
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              {file ? (
                <div className="text-center z-0">
                  <CheckCircle className="w-12 h-12 text-teal-400 mx-auto mb-2" />
                  <p className="text-white font-medium">{file.name}</p>
                  <p className="text-gray-400 text-sm mt-1">Click to change</p>
                </div>
              ) : (
                <div className="text-center z-0 px-4">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4 group-hover:text-teal-400 transition-colors" />
                  <p className="text-white font-medium">Drag & Drop or Click to Upload</p>
                  <p className="text-gray-500 text-sm mt-2">Supports JPG, PNG, MP4</p>
                </div>
              )}
            </div>

            <button
              onClick={analyzeImage}
              disabled={!file || isAnalyzing}
              className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-violet-600 text-white font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                "Scan with AI"
              )}
            </button>
          </motion.div>

          {/* AI Analysis Result Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6 border border-white/10 relative overflow-hidden"
          >
            {isAnalyzing && (
               <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10 flex items-center justify-center flex-col">
                 <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mb-4" />
                 <p className="text-teal-400 font-mono animate-pulse">Running Neural Network...</p>
               </div>
            )}

            <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <AlertCircle className="text-violet-400" />
              AI Analysis Results
            </h2>

            {analysisResult ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-gray-400">Category Detected</span>
                  <span className="text-white font-bold flex items-center gap-2">
                    {analysisResult.category}
                    <span className="text-xs px-2 py-1 bg-teal-500/20 text-teal-300 rounded-md">
                      {analysisResult.confidence} Match
                    </span>
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-gray-400">Urgency Score</span>
                  <span className="text-red-400 font-bold px-3 py-1 bg-red-500/10 rounded-full">
                    {analysisResult.urgency}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-gray-400 block mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Location
                  </span>
                  <span className="text-white font-mono text-sm">{analysisResult.location}</span>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-gray-400 block mb-2">Auto-generated Description</span>
                  <p className="text-gray-300 text-sm leading-relaxed">{analysisResult.description}</p>
                </div>

                {success ? (
                  <div className="w-full py-4 rounded-xl bg-green-500/20 text-green-400 font-bold border border-green-500/50 flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" /> Report Submitted Successfully!
                  </div>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    disabled={isPending}
                    className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
                    {isPending ? "Submitting..." : "Submit Final Report"}
                  </button>
                )}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 py-12">
                <AlertCircle className="w-16 h-16 mb-4 opacity-20" />
                <p>Upload an image to see AI results here.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
