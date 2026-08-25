"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  BookOpen, 
  GraduationCap, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  Cpu, 
  FlaskConical, 
  Languages, 
  Activity, 
  Download 
} from "lucide-react";
import { ACADEMIC_WINGS, SCHOOL_INFO } from "@/data/schoolData";

export default function AcademicsPage() {
  const [selectedWing, setSelectedWing] = useState("kindergarten");

  const academicCalendarTerms = [
    {
      term: "Term 1 (April - September)",
      months: "April to September 2026",
      events: [
        "Session Commencement & Kindergarten Orientation",
        "Unit Test 1 for Primary & Middle Wing (July)",
        "Inter-House Science & English Recitation (August)",
        "Independence Day & Janmashtami Festivities (August)",
        "Mid-Term Summative Assessments for Grades 1 to 8 (September)",
        "Report Card Distribution & Parent-Teacher Meeting (Late September)",
      ],
    },
    {
      term: "Term 2 (October - March)",
      months: "October 2026 to March 2027",
      events: [
        "Term 2 Classes & Diwali Arts Exhibition (October)",
        "Annual Junior Sports Meet & Athletic Championship (November)",
        "Grand Annual Function 'Nanhe Sitaare' (December)",
        "Unit Test 2 for Grades 1 to 8 (January)",
        "Final Summative Annual Examinations (February - March)",
        "Annual Results & Kindergarten Graduation (Late March)",
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* 1. HEADER BANNER */}
      <section className="bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-950 text-white py-16 md:py-20 relative overflow-hidden border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Nursery to 8th Class Pedagogy</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white">
            Academic Excellence & Curriculum
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Fostering phonetics, joyful numeracy, experiential science, and tri-lingual mastery (English, Punjabi, Hindi) from early childhood foundation to Grade 8.
          </p>
        </div>
      </section>

      {/* 2. ACADEMIC WINGS INTERACTIVE TABS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Structured Wings
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Our Academic Stages (Nursery to 8th)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore the curriculum design for Kindergarten, Primary, and Middle School at Navjot Public School.
            </p>
          </div>

          {/* Wing Selector Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {ACADEMIC_WINGS.map((wing) => (
              <button
                key={wing.id}
                onClick={() => setSelectedWing(wing.id)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  selectedWing === wing.id
                    ? "bg-blue-900 text-white shadow-lg scale-105"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{wing.name.split("(")[0].trim()}</span>
              </button>
            ))}
          </div>

          {/* Selected Wing Details */}
          {ACADEMIC_WINGS.filter((w) => w.id === selectedWing).map((wing) => (
            <div
              key={wing.id}
              className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm animate-in fade-in duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold bg-amber-500 text-slate-950 px-3 py-1 rounded-full">
                      {wing.grades}
                    </span>
                    <span className="text-xs font-semibold bg-blue-100 text-blue-900 px-3 py-1 rounded-full">
                      Age Group: {wing.ageGroup}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
                    {wing.name}
                  </h3>

                  <p className="text-xs sm:text-sm font-bold text-amber-700">
                    "{wing.tagline}"
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {wing.description}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      Key Highlights & Methodology:
                    </h4>
                    <ul className="space-y-2">
                      {wing.highlights.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 flex items-center gap-4">
                    <Link
                      href="/admissions"
                      className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-5 py-2.5 rounded-lg shadow transition-colors"
                    >
                      Enquire for {wing.grades}
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                    <img
                      src={wing.image}
                      alt={wing.name}
                      className="w-full h-80 sm:h-96 object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FOUR INSTRUCTIONAL PILLARS */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Teaching Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Our 4 Pillars of Foundational Instruction
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Moving beyond rote learning to conceptual clarity, joy of discovery, and linguistic confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Cpu,
                title: "Smart Digitized Classrooms",
                desc: "Interactive touchscreens, audio-visual phonics, and digital story sessions.",
              },
              {
                icon: FlaskConical,
                title: "Hands-on Science & Math Lab",
                desc: "Activity kits, fractions models, magnetics, and nature exploration for primary/middle classes.",
              },
              {
                icon: Languages,
                title: "Tri-Lingual Fluency",
                desc: "Equal emphasis on Spoken English, rich Punjabi reading/writing, and national Hindi language.",
              },
              {
                icon: Activity,
                title: "Continuous Evaluation & Care",
                desc: "Diagnostic assessments, remedial clinics, and regular parent-teacher collaboration.",
              },
            ].map((pillar, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center shadow">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base font-serif text-slate-900">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ACADEMIC CALENDAR & TERM STRUCTURE */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
              Annual Schedule
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Academic Calendar 2026 - 2027
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Structured across two terms for Nursery to 8th Class.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academicCalendarTerms.map((term, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div>
                    <h3 className="font-bold text-lg font-serif text-blue-950">{term.term}</h3>
                    <p className="text-xs text-slate-500 font-medium">{term.months}</p>
                  </div>
                  <Calendar className="w-6 h-6 text-amber-500" />
                </div>

                <ul className="space-y-3">
                  {term.events.map((ev, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></div>
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/news-events"
              className="inline-flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow transition-colors"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>Download Examination Datesheet (PDF)</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
