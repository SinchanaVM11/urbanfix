"use client";

import { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X, MapPin, AlertTriangle, PieChart, Shield, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutUser } from "@/app/actions/authActions";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Report Issue", href: "/report", icon: AlertTriangle },
  { name: "Live Map", href: "/map", icon: MapPin },
  { name: "Dashboard", href: "/dashboard", icon: PieChart },
  { name: "Admin", href: "/admin", icon: Shield },
];

export default function Navbar({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLogout = () => {
    startTransition(async () => {
      await logoutUser();
      router.refresh();
      router.push("/");
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-4" : "py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className={cn(
          "flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500",
          scrolled ? "glass-card border-white/10 shadow-lg shadow-black/20 bg-black/40" : "bg-transparent"
        )}>
          
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-violet-600 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-teal-300 transition-colors">
              UrbanFix <span className="text-teal-400">AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 rounded-full text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <button 
                onClick={handleLogout}
                disabled={isPending}
                className="px-5 py-2 text-sm font-medium text-white hover:text-red-400 transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            ) : (
              <>
                <Link href="/auth/login" className="px-5 py-2 text-sm font-medium text-white hover:text-teal-300 transition-colors">
                  Sign In
                </Link>
                <Link href="/auth/register" className="px-5 py-2 text-sm font-medium text-black bg-white hover:bg-gray-200 rounded-full transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 p-4 rounded-2xl glass-card bg-black/80 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="w-5 h-5 text-teal-400" />
                  {link.name}
                </Link>
              );
            })}
            <div className="h-px w-full bg-white/10 my-2" />
            {isLoggedIn ? (
              <button 
                onClick={() => { setIsOpen(false); handleLogout(); }}
                className="flex items-center gap-3 p-3 rounded-xl text-red-400 hover:bg-white/10 w-full text-left"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            ) : (
              <Link 
                href="/auth/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl text-gray-300 hover:bg-white/10 hover:text-white"
              >
                <User className="w-5 h-5 text-violet-400" />
                Sign In
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
