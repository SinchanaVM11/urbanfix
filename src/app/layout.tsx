import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MessageCircle } from "lucide-react";
import { cookies } from "next/headers";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "UrbanFix AI | Smart City Management",
  description: "AI-powered platform helping citizens report and solve real-time city problems.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  const isLoggedIn = !!token;

  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar isLoggedIn={isLoggedIn} />
        <main className="flex-1 relative z-10">
          {children}
        </main>
        
        {/* Floating AI Chat Assistant */}
        <button className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-teal-500 to-violet-600 text-white shadow-[0_0_20px_rgba(20,184,166,0.4)] hover:scale-110 transition-transform group">
          <MessageCircle className="w-6 h-6" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-black/80 glass-card px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Ask AI Assistant
          </span>
        </button>
      </body>
    </html>
  );
}
