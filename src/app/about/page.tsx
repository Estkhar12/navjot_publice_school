"use client";

import React from "react";
import Link from "next/link";
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  ShieldCheck, 
  Target, 
  Eye, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  Users, 
  MapPin, 
  Building2, 
  Cpu, 
  FlaskConical, 
  Trophy, 
  Bus, 
  ChevronRight 
} from "lucide-react";
import { 
  SCHOOL_INFO, 
  PRINCIPAL_MESSAGE, 
  CHAIRMAN_MESSAGE, 
  CORE_VALUES, 
  FACULTY_MEMBERS 
} from "@/data/schoolData";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* 1. PAGE HEADER / BANNER */}
      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white py-16 md:py-20 relative overflow-hidden border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>Over 26 Years of Foundational Excellence (Nursery - 8th)</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white">
            About Navjot Public School
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Founded with a vision to empower young minds in Meharban and Rahon Road, Punjab with joyful elementary learning, discipline, and strong moral roots.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-amber-400">
            <MapPin className="w-4 h-4 text-rose-400" />
            <span>{SCHOOL_INFO.address.full}</span>
          </div>
        </div>
      </section>

      {/* 2. HISTORY & LEGACY */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Our Foundation & Journey
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-blue-950 leading-tight">
                A Beacon of Elementary Learning in Meharban Since 1998
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Navjot Public School was established in 1998 to ensure that children in Verdhaman Ghelewal, Meharban, and along Rahon Road have access to caring, modern, and high-quality elementary education from Nursery to 8th class without needing to travel long distances into crowded city hubs.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Over the past 26+ years, our campus has flourished into a vibrant home for more than 1,250 enthusiastic students, equipped with smart digital classrooms, an activity-rich science and computer lab, and safe GPS-tracked bus transportation.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-2xl font-bold text-blue-950 font-serif">1998</p>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">Year of Inception</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-2xl font-bold text-amber-600 font-serif">Nursery - 8th</p>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">Specialized Focus</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800"
                  alt="School Campus Building"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 text-white">
                  <div>
                    <h4 className="font-bold text-base font-serif">Navjot Public School Main Campus</h4>
                    <p className="text-xs text-amber-300">{SCHOOL_INFO.address.street}, Meharban, Ludhiana</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center shadow">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-900">Our Vision</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  To provide an inspiring elementary environment where every child discovers the joy of learning, develops deep linguistic and mathematical confidence, and grows into an empathetic individual.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 text-[11px] font-semibold text-blue-900 uppercase tracking-wider">
                Excellence • Care • Roots
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shadow">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-900">Our Mission</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  To offer a nurturing, safe, and technologically enriched elementary school that builds tri-lingual fluency (English, Punjabi, Hindi), creative problem-solving, and lifelong values.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 text-[11px] font-semibold text-amber-700 uppercase tracking-wider">
                Foundations • Values • Safety
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-900">Core Philosophy</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  "Vidya Dadati Vinayam" — Knowledge bestows humility. We celebrate our Punjabi cultural ethos while building modern digital aptitude, athletic agility, and curiosity.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-3 text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">
                Humility • Culture • Curiosity
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MESSAGES FROM LEADERSHIP */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="p-8 md:p-12 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 text-center lg:text-left">
                <img
                  src={CHAIRMAN_MESSAGE.image}
                  alt={CHAIRMAN_MESSAGE.name}
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover mx-auto lg:mx-0 border-4 border-amber-400 shadow-lg"
                />
                <h3 className="text-xl font-bold font-serif text-white mt-4">{CHAIRMAN_MESSAGE.name}</h3>
                <p className="text-xs text-amber-400 font-medium">{CHAIRMAN_MESSAGE.designation}</p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Chairman's Address
                </span>
                <h3 className="text-2xl font-bold font-serif text-white">
                  "Nurturing Young Minds on Rahon Road"
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {CHAIRMAN_MESSAGE.message}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12 rounded-3xl bg-blue-950 text-white border border-blue-900 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4 order-2 lg:order-1">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Principal's Desk
                </span>
                <h3 className="text-2xl font-bold font-serif text-white">
                  "Guiding Every Child from Curiosity to Mastery"
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {PRINCIPAL_MESSAGE.message}
                </p>
              </div>

              <div className="lg:col-span-4 text-center lg:text-right order-1 lg:order-2">
                <img
                  src={PRINCIPAL_MESSAGE.image}
                  alt={PRINCIPAL_MESSAGE.name}
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover mx-auto lg:ml-auto border-4 border-amber-400 shadow-lg"
                />
                <h3 className="text-xl font-bold font-serif text-white mt-4">{PRINCIPAL_MESSAGE.name}</h3>
                <p className="text-xs text-amber-400 font-medium">{PRINCIPAL_MESSAGE.designation}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DISTINGUISHED TEACHING FACULTY */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Passionate Mentors
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Our Dedicated Elementary Faculty
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Over 48+ highly qualified, caring teachers guiding students from Nursery through Grade 8.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACULTY_MEMBERS.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="h-52 overflow-hidden relative">
                  <img
                    src={fac.image}
                    alt={fac.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 bg-blue-900 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                    {fac.experience} Exp.
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-amber-600 tracking-wider">
                      {fac.department}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 mt-0.5">{fac.name}</h3>
                    <p className="text-xs text-blue-900 font-semibold">{fac.designation}</p>
                    <p className="text-[11px] text-slate-500">{fac.qualification}</p>
                    <p className="text-[11px] text-slate-600 mt-2 leading-snug">{fac.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
