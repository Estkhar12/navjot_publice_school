"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  GraduationCap, 
  Award, 
  Sparkles, 
  UserCheck, 
  LogOut 
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, role, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "Admissions", href: "/admissions" },
    { name: "Student Life", href: "/student-life" },
    { name: "Gallery", href: "/gallery" },
    { name: "News & Events", href: "/news-events" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="w-full z-50 sticky top-0 transition-all duration-300 shadow-md">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1.5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a 
              href={`tel:${SCHOOL_INFO.contact.phonePrimary.replace(/\s+/g, '')}`} 
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{SCHOOL_INFO.contact.phonePrimary}</span>
            </a>
            <a 
              href={`mailto:${SCHOOL_INFO.contact.emailGeneral}`} 
              className="hidden sm:flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{SCHOOL_INFO.contact.emailGeneral}</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span className="truncate max-w-xs">{SCHOOL_INFO.address.street}, {SCHOOL_INFO.address.area}, Punjab 141007</span>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto sm:ml-0">
            <span className="hidden lg:inline-flex items-center gap-1 text-emerald-400 font-medium">
              <Award className="w-3.5 h-3.5" />
              <span>Estd. {SCHOOL_INFO.establishedYear} • Nursery to 8th Class</span>
            </span>

            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/portal"
                  className="inline-flex items-center gap-1.5 bg-blue-800 hover:bg-blue-700 text-white font-bold px-2.5 py-1 rounded text-xs transition-colors"
                >
                  <img src={user.avatar} alt={user.name} className="w-4 h-4 rounded-full object-cover" />
                  <span>{user.name.split(" ")[0]} ({role})</span>
                </Link>
                <button
                  onClick={logout}
                  className="text-rose-400 hover:text-rose-300 p-1"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link 
                href="/portal" 
                className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-2.5 py-1 rounded transition-colors"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Portal Login (Parent / Teacher / Admin / Student)</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`bg-white transition-all duration-200 border-b border-slate-100 ${isScrolled ? "py-2.5 shadow-lg" : "py-3.5"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* School Logo & Title */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-900 via-indigo-900 to-amber-600 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <GraduationCap className="w-7 h-7 text-amber-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-blue-950 group-hover:text-blue-800 transition-colors uppercase leading-tight font-serif">
                  {SCHOOL_INFO.name}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium flex items-center gap-1">
                  <span>Rahon Road, Meharban, Punjab</span>
                  <span className="w-1 h-1 rounded-full bg-amber-500 inline-block"></span>
                  <span className="text-amber-700 font-semibold">Nursery to 8th Class</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-2 text-sm font-semibold rounded-lg transition-all ${
                      isActive 
                        ? "text-blue-900 bg-blue-50 font-bold border-b-2 border-blue-800" 
                        : "text-slate-700 hover:text-blue-900 hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Right CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/admissions"
                className="relative inline-flex items-center gap-2 bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-white text-sm font-bold px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all group overflow-hidden"
              >
                <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
                <span>Admissions 2026-27</span>
                <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:text-blue-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-1.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-between ${
                      isActive 
                        ? "bg-blue-900 text-white font-bold" 
                        : "text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}

              <div className="pt-3 flex flex-col gap-2 border-t border-slate-100">
                <Link
                  href="/admissions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-blue-900 text-white font-bold py-2.5 px-4 rounded-lg shadow flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Admissions Open (Nursery - 8th)</span>
                </Link>
                <Link
                  href="/portal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2 px-4 rounded-lg"
                >
                  {isAuthenticated ? `Go to ${role?.toUpperCase()} Dashboard` : "Role Login Portal"}
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
