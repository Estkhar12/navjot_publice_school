"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Trophy, 
  Flame, 
  Cpu, 
  Music, 
  Palette, 
  ShieldCheck, 
  Bus, 
  Heart, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  Medal, 
  Flag, 
  Tv, 
  Activity 
} from "lucide-react";
import { HOUSES, SCHOOL_INFO } from "@/data/schoolData";

export default function StudentLifePage() {
  const [selectedHouse, setSelectedHouse] = useState(HOUSES[0].name);

  const sportsList = [
    { name: "Cricket Practice Academy & Nets", coach: "Coach Sardar Balwinder Singh", timing: "Daily 3:30 PM - 5:30 PM" },
    { name: "Football Pitch & Inter-School Squad", coach: "NIS Certified Trainer", timing: "Mon, Wed, Fri" },
    { name: "Martial Arts & Taekwondo Club", coach: "Black Belt 3rd Dan Master", timing: "Tue & Thu" },
    { name: "Badminton & Table Tennis Arena", coach: "Indoor Sports Mentor", timing: "Daily Physical Hour" },
    { name: "Athletics & Track Sprinting", coach: "State Level Athletics Coach", timing: "Morning Conditioning" },
    { name: "Yoga, Mindfulness & Calisthenics", coach: "Certified Yoga Instructor", timing: "Assembly & Weekly Sessions" },
  ];

  const clubsList = [
    {
      title: "STEM & Robotics Innovation Club",
      desc: "Hands-on micro-controller coding, Arduino kits, drone mechanics, and solar car simulations.",
      icon: Cpu,
      lead: "Mr. Kuldeep Singh",
    },
    {
      title: "Punjab Cultural Heritage & Folk Arts",
      desc: "Giddha, Bhangra, Dholak, Harmonium, Punjabi poetry recitations, and street theatre.",
      icon: Music,
      lead: "Mrs. Simran Chawla",
    },
    {
      title: "Eco-Warriors & Green Campus Club",
      desc: "Tree plantation drives along Rahon Road, solar energy monitoring, and organic gardening.",
      icon: Heart,
      lead: "Mrs. Jaspreet Kaur",
    },
    {
      title: "Oratory, Debate & Model UN",
      desc: "Bilingual debate competitions, extempore speaking, creative journalism, and quiz bowls.",
      icon: Trophy,
      lead: "Mr. Rajesh Sharma",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* 1. HEADER BANNER */}
      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white py-16 md:py-20 relative overflow-hidden border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Beyond the Textbook</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white">
            Student Life & Campus Facilities
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Where passions ignite, physical strength blossoms, leadership is forged, and lifelong friendships take root in the heart of Punjab.
          </p>
        </div>
      </section>

      {/* 2. THE FOUR HOUSES SYSTEM & LEADERBOARD */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Camaraderie & Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              The NPS House Championship
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Every student belongs to one of four legendary houses, building healthy competition and teamwork.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOUSES.map((house) => (
              <div
                key={house.name}
                className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className={`p-5 bg-gradient-to-r ${house.bgGradient} text-white`}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded">
                      {house.mascot}
                    </span>
                    <Flame className="w-5 h-5 text-amber-300" />
                  </div>
                  <h3 className="text-xl font-bold font-serif mt-2">{house.name}</h3>
                  <p className="text-xs text-white/90 italic">{house.motto}</p>
                </div>

                <div className="p-5 bg-slate-50 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs text-slate-500 font-semibold">Trophy Points:</span>
                      <span className="text-2xl font-black text-slate-900 font-serif">{house.points}</span>
                    </div>

                    <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-900 h-full rounded-full"
                        style={{ width: `${(house.points / 1500) * 100}%` }}
                      ></div>
                    </div>

                    <div className="pt-2 text-xs space-y-1 text-slate-700">
                      <p><strong className="text-slate-900">House Captain:</strong> {house.captain}</p>
                      <p><strong className="text-slate-900">Vice Captain:</strong> {house.viceCaptain}</p>
                      <p><strong className="text-slate-900">House Color:</strong> {house.color}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500 flex items-center gap-1">
                    <Medal className="w-3.5 h-3.5 text-amber-500" />
                    <span>Competing in 18 Inter-House Events</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPORTS, ATHLETICS & PHYSICAL EDUCATION */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Champions on the Field
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900 leading-tight">
                World-Class Sports Arena & Professional Coaching
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                At Navjot Public School, sports are not an afterthought—they are integral to building mental grit, stamina, leadership, and emotional regulation. Our extensive facilities on Rahon Road host district and state level competitions regularly.
              </p>

              <div className="space-y-3 pt-2">
                {sportsList.map((sp, idx) => (
                  <div key={idx} className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{sp.name}</p>
                      <p className="text-[11px] text-slate-500">{sp.coach}</p>
                    </div>
                    <span className="text-[11px] font-semibold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-lg">
                      {sp.timing}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800"
                  alt="Sports Day Athletics at NPS"
                  className="w-full h-72 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800"
                  alt="Martial Arts and Taekwondo"
                  className="w-full h-56 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLUBS, PERFORMING ARTS & STEM INNOVATION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Co-Curricular Clubs
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Nurturing Passions & Creativity
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Weekly hobby periods and specialized after-school clubs provide every student a platform to shine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clubsList.map((club, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center shadow group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <club.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-base font-serif text-slate-900">{club.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{club.desc}</p>
                </div>

                <div className="pt-3 border-t border-slate-200 text-[11px] text-blue-900 font-semibold">
                  Mentor: {club.lead}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SAFE TRANSPORT & STUDENT WELFARE */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Safety & Peace of Mind
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-white leading-tight">
                Safe GPS-Enabled Fleet & Medical Care
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                We maintain zero tolerance when it comes to student safety. Our dedicated transport fleet covers Meharban, Rahon Road, Basti Jodhewal, and surrounding residential sectors with real-time location access for parents.
              </p>

              <div className="space-y-3 pt-2 text-xs">
                {[
                  "Real-time GPS Tracking with mobile alerts on student boarding & drop-off",
                  "Trained female conductors and attendants on every school bus",
                  "Electronic speed governors (strictly capped at 40 km/h) & CCTV cameras",
                  "Full-time qualified nurse on campus with a fully equipped infirmary",
                  "100% CCTV surveillance across all corridors, playgrounds, and gates",
                  "Purified RO drinking water stations and sanitized hygienic washrooms",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-700 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                    <Bus className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white font-serif">Transport Route Helpline</h3>
                    <p className="text-xs text-amber-300">Dedicated Fleet Management Office</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <p><strong className="text-white">Transport Incharge:</strong> Sardar Sukhwinder Singh</p>
                  <p><strong className="text-white">Emergency Hotline:</strong> +91 98765 43212</p>
                  <p><strong className="text-white">Coverage Zones:</strong> Rahon Road (Gali 1 to 20), Verdhaman Ghelewal, Meharban Village, Kakowal Road, Basti Jodhewal, Rahon Periphery.</p>
                </div>

                <Link
                  href="/contact"
                  className="w-full inline-block text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors"
                >
                  Request Route Confirmation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
