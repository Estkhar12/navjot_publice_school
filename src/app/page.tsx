"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  Users, 
  BookOpen, 
  TrendingUp, 
  Monitor, 
  ShieldCheck, 
  MapPin, 
  Calendar, 
  Clock, 
  Bell, 
  ChevronRight, 
  Star, 
  FileText, 
  Download, 
  Flame, 
  Quote, 
  HeartHandshake, 
  Cpu, 
  Trophy, 
  UserCheck 
} from "lucide-react";
import { 
  SCHOOL_INFO, 
  PRINCIPAL_MESSAGE, 
  ACADEMIC_WINGS, 
  NOTICES, 
  EVENTS, 
  TESTIMONIALS, 
  HOUSES, 
  GALLERY_ITEMS,
  CORE_VALUES 
} from "@/data/schoolData";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"notices" | "events">("notices");

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Col: Hero Pitch */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-inner">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Admissions Open (Nursery to 8th Class) • Session 2026-27</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold font-serif tracking-tight leading-tight">
                Nurturing Strong Roots, <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200">
                  Inspiring Bright Minds.
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Welcome to <strong className="text-white">{SCHOOL_INFO.name}</strong>, Meharban. An institution dedicated for 26+ years to providing exemplary foundational education from <strong>Nursery to 8th Class</strong> with smart digital classrooms, hands-on science, mathematics labs, and values-rich Punjabi culture.
              </p>

              {/* Location Badge */}
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-amber-300/90 font-medium">
                <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>{SCHOOL_INFO.address.street}, {SCHOOL_INFO.address.area}, Ludhiana</span>
              </div>

              {/* Hero Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  href="/admissions"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/25 hover:scale-105 transition-all text-sm flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Apply for Admission (Nur - 8th)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portal"
                  className="bg-blue-900/80 hover:bg-blue-800 text-white font-semibold border border-blue-400/30 px-5 py-3.5 rounded-xl backdrop-blur-sm transition-all text-sm flex items-center gap-2"
                >
                  <UserCheck className="w-4 h-4 text-amber-300" />
                  <span>ERP Portals (Parent/Teacher/Admin)</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-amber-400 font-serif">Nursery - 8th</p>
                  <p className="text-[11px] sm:text-xs text-slate-300">Focused Grade Scope</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-emerald-400 font-serif">20:1</p>
                  <p className="text-[11px] sm:text-xs text-slate-300">Student-Teacher Ratio</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-sky-400 font-serif">1,250+</p>
                  <p className="text-[11px] sm:text-xs text-slate-300">Enrolled Students</p>
                </div>
              </div>
            </div>

            {/* Right Col: Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-amber-500 to-blue-600 opacity-40 blur-lg"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800"
                    alt="Navjot Public School Students"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                  
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-4 text-slate-900 shadow-xl border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-900 text-amber-400 flex items-center justify-center font-bold flex-shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs sm:text-sm text-blue-950">Top Foundational & Middle School</h4>
                        <p className="text-[11px] text-slate-600">Rahon Road, Meharban • Estd. 1998</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK STATS BANNER */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 text-white py-8 border-y-4 border-amber-500 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {SCHOOL_INFO.stats.map((stat, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-serif">{stat.value}</p>
                <p className="text-xs text-slate-300 font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRINCIPAL'S WELCOME */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-400/30">
                  <img
                    src={PRINCIPAL_MESSAGE.image}
                    alt={PRINCIPAL_MESSAGE.name}
                    className="w-full h-96 sm:h-[450px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 right-4 sm:right-8 bg-blue-950 text-white p-4 rounded-xl shadow-xl border border-amber-400/40 max-w-xs">
                  <p className="font-bold text-sm text-amber-400">{PRINCIPAL_MESSAGE.name}</p>
                  <p className="text-[11px] text-slate-300">{PRINCIPAL_MESSAGE.qualifications}</p>
                  <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">{PRINCIPAL_MESSAGE.experience}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 pt-6 lg:pt-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                <GraduationCap className="w-4 h-4" />
                <span>Principal's Welcome</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-blue-950 leading-tight">
                Building an Unshakeable Foundation for Your Child
              </h2>

              <blockquote className="border-l-4 border-amber-500 pl-4 py-1 text-slate-700 italic text-sm sm:text-base font-serif bg-slate-50 rounded-r-lg">
                {PRINCIPAL_MESSAGE.quote}
              </blockquote>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                By focusing purely from Nursery to 8th class, Navjot Public School gives children the dedicated care, emotional warmth, phonetic clarity, and mathematical thinking needed before high school. Located at Verdhaman Ghelewal on Rahon Road, we nurture every child into a confident, ethical learner.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 text-xs">
                <div className="flex items-center gap-2 text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Activity-Based Phonics & Nursery Play-Way</span>
                </div>
                <div className="flex items-center gap-2 text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Safe GPS-Enabled Bus Fleet across Rahon Rd</span>
                </div>
                <div className="flex items-center gap-2 text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Smart Touch Interactive Classrooms</span>
                </div>
                <div className="flex items-center gap-2 text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Multi-Sport Grounds & Martial Arts Coaching</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="bg-blue-900 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-lg shadow transition-colors inline-flex items-center gap-2"
                >
                  <span>Learn About School</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portal"
                  className="text-xs sm:text-sm font-bold text-blue-900 hover:text-amber-600 underline"
                >
                  Login to Parent / Teacher Portal →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACADEMIC WINGS (NURSERY TO 8TH) */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
              Structured Growth
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Nursery to 8th Class Wings
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Three carefully structured wings designed to foster curiosity, strong fundamentals, and independent thinking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACADEMIC_WINGS.map((wing) => (
              <div
                key={wing.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group border border-slate-200"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={wing.image}
                    alt={wing.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded">
                      {wing.grades}
                    </span>
                    <h3 className="font-bold text-base font-serif mt-1 text-white">{wing.name}</h3>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold text-blue-900">{wing.tagline}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{wing.description}</p>
                    
                    <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                      {wing.highlights.slice(0, 2).map((item, i) => (
                        <li key={i} className="text-[11px] text-slate-700 flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/academics#${wing.id}`}
                    className="inline-flex items-center justify-between text-xs font-bold text-blue-900 group-hover:text-amber-600 pt-3 border-t border-slate-100"
                  >
                    <span>View Curriculum Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MULTI-ROLE PORTAL BANNER */}
      <section className="py-16 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 bg-white/10 px-3 py-1 rounded-full">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Smart School ERP</span>
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-white">
              Authenticated Portals for Every Member
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Access real-time attendance, fee receipts, marks, homework, and administrative operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                role: "Parent Portal",
                icon: "👨‍👩‍👧",
                desc: "Track child's daily attendance, view & download official fee receipts, check homework & report cards.",
              },
              {
                role: "Teacher Portal",
                icon: "👩‍🏫",
                desc: "Mark class register, assign daily homework, enter marks, and communicate updates to parents.",
              },
              {
                role: "Admin Portal",
                icon: "🏫",
                desc: "Approve admission registrations, monitor fee collections, post notices, and manage bus routes.",
              },
              {
                role: "Student Portal",
                icon: "🎒",
                desc: "Check daily period timetable, complete homework checklist, view house points and study notes.",
              },
            ].map((p, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700 hover:border-amber-400 transition-all flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-3xl">{p.icon}</span>
                  <h3 className="font-bold text-base text-white font-serif">{p.role}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
                </div>
                <Link
                  href="/portal"
                  className="text-xs font-bold text-amber-400 hover:underline inline-flex items-center gap-1 pt-2 border-t border-slate-700"
                >
                  <span>Launch {p.role.split(" ")[0]} Login</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOUR HOUSES LEADERSHIP */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
              House Spirit
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Inter-House Championship 2026
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Tagore, Raman, Teresa, and Kalam houses competing in sports, oratory, poetry, and arts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOUSES.map((house) => (
              <div
                key={house.name}
                className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className={`p-4 bg-gradient-to-r ${house.bgGradient} text-white`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-white/90">{house.mascot}</span>
                    <Flame className="w-5 h-5 text-amber-300 animate-bounce" />
                  </div>
                  <h3 className="text-xl font-extrabold font-serif mt-1">{house.name}</h3>
                  <p className="text-[11px] text-white/80 italic mt-0.5">{house.motto}</p>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4 bg-slate-50/50">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-slate-500 font-semibold">Trophy Score</span>
                      <span className="text-2xl font-black text-slate-900 font-serif">{house.points} pts</span>
                    </div>

                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-900 h-full rounded-full"
                        style={{ width: `${(house.points / 1500) * 100}%` }}
                      ></div>
                    </div>

                    <div className="pt-2 text-xs space-y-1 text-slate-600">
                      <p><strong className="text-slate-800">Captain:</strong> {house.captain}</p>
                      <p><strong className="text-slate-800">Vice Captain:</strong> {house.viceCaptain}</p>
                    </div>
                  </div>

                  <Link
                    href="/student-life"
                    className="text-xs font-bold text-blue-900 hover:text-amber-600 inline-flex items-center gap-1"
                  >
                    <span>House Activities</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ADMISSIONS CALL TO ACTION */}
      <section className="py-16 bg-blue-950 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-2 bg-amber-500 text-slate-950 font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow">
            <Sparkles className="w-4 h-4" />
            <span>Nursery to 8th Class Admissions 2026-27</span>
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white leading-tight">
            Give Your Child the Perfect Foundational Start.
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Enroll today at Navjot Public School, Rahon Road, Meharban. Transparent fee structure, GPS bus transport, caring educators, and child-first pedagogy.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/admissions"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-xl hover:scale-105 transition-all text-sm flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Apply Online for Nursery to 8th</span>
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 px-8 py-3.5 rounded-xl backdrop-blur-sm transition-all text-sm"
            >
              Campus Location & Helpline
            </Link>
          </div>

          <p className="text-xs text-slate-400 pt-2">
            Campus Helpline: <strong className="text-amber-400">{SCHOOL_INFO.contact.phonePrimary}</strong> | Address: <strong className="text-amber-400">{SCHOOL_INFO.address.street}, Meharban</strong>
          </p>
        </div>
      </section>
    </div>
  );
}
