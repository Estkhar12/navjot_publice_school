"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ChevronRight, 
  Heart, 
  ShieldCheck, 
  Send, 
  CheckCircle,
  ExternalLink,
  BookOpen
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t-4 border-amber-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-700 via-indigo-700 to-amber-500 flex items-center justify-center text-white shadow-lg">
                <GraduationCap className="w-7 h-7 text-amber-300" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white uppercase font-serif tracking-wider">
                  {SCHOOL_INFO.name}
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  {SCHOOL_INFO.motto}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Dedicated to academic brilliance, moral fortitude, and holistic innovation since {SCHOOL_INFO.establishedYear}. Shaping responsible global citizens rooted in the rich soil of Punjab.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{SCHOOL_INFO.affiliation}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-amber-500 pl-2.5">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: "About School & Legacy", href: "/about" },
                { name: "Academic Wings & Streams", href: "/academics" },
                { name: "Admission Guidelines 2026-27", href: "/admissions" },
                { name: "Fee Structure & Calculator", href: "/admissions#fee-structure" },
                { name: "Campus Life & Sports Hub", href: "/student-life" },
                { name: "Photo & Video Gallery", href: "/gallery" },
                { name: "Circulars & Examination Dates", href: "/news-events" },
                { name: "Contact & Route Map", href: "/contact" },
                { name: "Parent & Student Portal Demo", href: "/portal" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="hover:text-amber-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-amber-500 group-hover:translate-x-1 transition-transform" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Address Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-amber-500 pl-2.5">
              Campus Location
            </h4>
            <div className="space-y-3.5 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Navjot Public School</p>
                  <p className="text-slate-300 leading-snug">{SCHOOL_INFO.address.full}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{SCHOOL_INFO.address.landmarks}</p>
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:underline mt-1"
                  >
                    <span>View Interactive Map & Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <div>
                  <a href={`tel:${SCHOOL_INFO.contact.phonePrimary}`} className="hover:text-amber-400 font-medium">
                    {SCHOOL_INFO.contact.phonePrimary}
                  </a>
                  <span className="text-slate-500 mx-1.5">|</span>
                  <a href={`tel:${SCHOOL_INFO.contact.phoneSecondary}`} className="hover:text-amber-400">
                    {SCHOOL_INFO.contact.phoneSecondary}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href={`mailto:${SCHOOL_INFO.contact.emailGeneral}`} className="hover:text-amber-400">
                  {SCHOOL_INFO.contact.emailGeneral}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">School Office Hours</p>
                  <p className="text-slate-400 text-[11px]">{SCHOOL_INFO.timings.office}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter & Admission Hotline */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-amber-500 pl-2.5">
              Stay Connected
            </h4>
            <p className="text-xs text-slate-400">
              Subscribe to receive weekly event circulars, examination schedules, and scholarship alerts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex rounded-lg overflow-hidden border border-slate-700 focus-within:border-amber-500">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter parent email address"
                  required
                  className="bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 w-full focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3 py-2 text-xs transition-colors flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  <span>Thank you! Subscribed to NPS updates.</span>
                </p>
              )}
            </form>

            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5">
              <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold">Admission Helpdesk</span>
              <p className="text-xs font-semibold text-white">Admissions Open 2026-27</p>
              <p className="text-[11px] text-slate-400">Pre-Nursery to Grade XI (Science/Commerce/Arts)</p>
              <Link 
                href="/admissions" 
                className="inline-block mt-1 text-xs text-amber-400 hover:text-amber-300 font-bold underline"
              >
                Apply Online Now →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.name}, Rahon Road, Meharban, Punjab. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-slate-400">Recognized Co-Ed English Medium School</span>
            <Link href="/contact" className="hover:text-amber-400">Privacy & Terms</Link>
            <Link href="/news-events" className="hover:text-amber-400">Mandatory Disclosure</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
