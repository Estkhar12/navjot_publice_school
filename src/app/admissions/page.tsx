"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Sparkles, 
  CheckCircle2, 
  HelpCircle, 
  Calculator, 
  FileText, 
  Download, 
  CreditCard, 
  Calendar, 
  MapPin, 
  Phone, 
  Send, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  Award, 
  Bus 
} from "lucide-react";
import { 
  FEE_STRUCTURE, 
  TRANSPORT_SLABS, 
  FAQS, 
  SCHOOL_INFO 
} from "@/data/schoolData";

export default function AdmissionsPage() {
  // Fee Calculator State
  const [selectedGradeIndex, setSelectedGradeIndex] = useState(2); // Grade 1-3 default
  const [selectedTransportIndex, setSelectedTransportIndex] = useState(0); // Local default
  const [needTransport, setNeedTransport] = useState(true);
  const [scholarshipType, setScholarshipType] = useState<"none" | "merit" | "sibling" | "girlChild">("none");

  // Application Form State
  const [formData, setFormData] = useState({
    studentName: "",
    dob: "",
    gender: "Male",
    gradeApplied: "Grade 1 (Primary)",
    previousSchool: "",
    fatherName: "",
    motherName: "",
    primaryPhone: "",
    email: "",
    streetAddress: "Rahon Road, Meharban",
    city: "Ludhiana",
    pincode: "141007",
    transportRequired: true,
    remarks: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Dynamic Fee Calculation
  const currentGradeFee = FEE_STRUCTURE[selectedGradeIndex] || FEE_STRUCTURE[0];
  let baseMonthlyTuition = currentGradeFee.tuitionFeeMonthly;

  // Apply discount
  let discountPercentage = 0;
  if (scholarshipType === "merit") discountPercentage = 100;
  else if (scholarshipType === "sibling") discountPercentage = 25;
  else if (scholarshipType === "girlChild") discountPercentage = 15;

  const effectiveMonthlyTuition = baseMonthlyTuition * (1 - discountPercentage / 100);
  const monthlyTransport = needTransport ? TRANSPORT_SLABS[selectedTransportIndex].feeMonthly : 0;
  const totalMonthlyPayable = effectiveMonthlyTuition + monthlyTransport;
  const totalQuarterlyPayable = (totalMonthlyPayable * 3);
  const totalAnnualEstimate = (totalMonthlyPayable * 12) + currentGradeFee.annualCharges + currentGradeFee.developmentFee;

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `NPS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setApplicationId(generatedId);
    setFormSubmitted(true);
  };

  const ageEligibility = [
    { grade: "Pre-Nursery / Playgroup", minAge: "2.5 to 3 Years as of 31st March 2026" },
    { grade: "Nursery", minAge: "3 to 4 Years as of 31st March 2026" },
    { grade: "Kindergarten (LKG / UKG)", minAge: "4 to 5 Years as of 31st March 2026" },
    { grade: "Grade 1 (Primary)", minAge: "5.5 to 6.5 Years as of 31st March 2026" },
    { grade: "Grade 2 to Grade 8", minAge: "Based on previous recognized class passing certificate" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* 1. HEADER BANNER */}
      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white py-16 md:py-20 relative overflow-hidden border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-2 bg-amber-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow">
            <Sparkles className="w-4 h-4" />
            <span>Nursery to 8th Class • Session 2026-2027</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white">
            Admissions & Fee Guidelines
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Welcome prospective parents to Navjot Public School, Meharban. Transparent fee policies, sibling concessions, and a caring enrollment process.
          </p>
        </div>
      </section>

      {/* 2. STEP-BY-STEP ADMISSION PROCESS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Simple 4-Step Admission Journey
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Stress-free enrollment for Nursery to 8th Class.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Online / Offline Enquiry",
                desc: "Fill the quick registration form on this portal or visit our Rahon Road campus desk.",
              },
              {
                step: "02",
                title: "Child Interaction",
                desc: "Play-way informal interaction for Nursery/KG; baseline foundational assessment for Grades 1 to 8.",
              },
              {
                step: "03",
                title: "Document Verification",
                desc: "Submission of birth certificate, previous school report card/TC (if applicable), and Aadhaar copies.",
              },
              {
                step: "04",
                title: "Fee Payment & Kit",
                desc: "Confirmation of admission with electronic receipt, student roll number, uniform & book set allocation.",
              },
            ].map((s, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all relative flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="text-3xl font-black font-serif text-amber-500">{s.step}</span>
                  <h3 className="font-bold text-base text-slate-900 font-serif">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRANSPARENT FEE STRUCTURE TABLE */}
      <section id="fee-structure" className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Affordable Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Official Fee Schedule (Nursery to 8th)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Transparent monthly tuition fees with no hidden charges.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-blue-950 text-white font-semibold text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Grade / Stage</th>
                    <th className="p-4">Admission Fee (One-Time)</th>
                    <th className="p-4">Monthly Tuition</th>
                    <th className="p-4">Annual Charges</th>
                    <th className="p-4">Development Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {FEE_STRUCTURE.map((item, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/50 transition-colors">
                      <td className="p-4 font-bold text-slate-900 font-serif">{item.grade}</td>
                      <td className="p-4 text-slate-600">{item.admissionFee}</td>
                      <td className="p-4 font-bold text-emerald-700">₹ {item.tuitionFeeMonthly} / mo</td>
                      <td className="p-4 text-slate-600">₹ {item.annualCharges}</td>
                      <td className="p-4 text-slate-600">₹ {item.developmentFee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <span>* Tuition fee is payable monthly by the 10th of every calendar month.</span>
              <span className="font-semibold text-blue-900">Sibling Concession: 25% OFF on 2nd Child's Tuition</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE FEE CALCULATOR */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-800">
            <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
              <span className="inline-flex items-center gap-1.5 bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5" />
                <span>Nursery to 8th Fee Calculator</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                Instant Fee Estimation Tool
              </h2>
              <p className="text-xs text-slate-300">
                Customize your child's grade and bus route for instant monthly and annual calculations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Controls Column */}
              <div className="lg:col-span-7 space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-200 mb-1.5">Select Grade / Class</label>
                  <select
                    value={selectedGradeIndex}
                    onChange={(e) => setSelectedGradeIndex(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 text-white px-3 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    {FEE_STRUCTURE.map((item, idx) => (
                      <option key={idx} value={idx}>
                        {item.grade} (Base: ₹{item.tuitionFeeMonthly}/mo)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Bus className="w-4 h-4 text-amber-400" />
                      <span>School Bus Transport</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setNeedTransport(!needTransport)}
                      className={`px-3 py-1 rounded-lg font-bold text-xs transition-colors ${
                        needTransport ? "bg-emerald-600 text-white" : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      {needTransport ? "Transport Included" : "Self Commute"}
                    </button>
                  </div>

                  {needTransport && (
                    <div>
                      <label className="block text-[11px] text-slate-300 mb-1">Select Bus Route Zone</label>
                      <select
                        value={selectedTransportIndex}
                        onChange={(e) => setSelectedTransportIndex(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 text-xs"
                      >
                        {TRANSPORT_SLABS.map((slab, idx) => (
                          <option key={idx} value={idx}>
                            {slab.route} (+ ₹{slab.feeMonthly}/mo)
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-bold text-slate-200 mb-1.5 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>Applicable Concession / Scholarship</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { type: "none", label: "Standard Fee" },
                      { type: "merit", label: "Top Academic Merit (100% Tuition Off)" },
                      { type: "sibling", label: "Sibling Discount (25% Tuition Off)" },
                      { type: "girlChild", label: "Girl Child Concession (15% Tuition Off)" },
                    ].map((sch) => (
                      <button
                        key={sch.type}
                        type="button"
                        onClick={() => setScholarshipType(sch.type as any)}
                        className={`p-2.5 rounded-xl border text-left font-medium text-[11px] transition-all ${
                          scholarshipType === sch.type
                            ? "border-amber-400 bg-amber-500/20 text-amber-300 font-bold"
                            : "border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600"
                        }`}
                      >
                        {sch.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Fee Breakdown Summary Card */}
              <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-700 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 pb-2 border-b border-slate-800">
                    Fee Breakdown Summary
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Base Tuition Fee:</span>
                      <span className="font-semibold text-white">₹ {baseMonthlyTuition} / mo</span>
                    </div>

                    {discountPercentage > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Scholarship Savings ({discountPercentage}%):</span>
                        <span className="font-semibold">- ₹ {baseMonthlyTuition * (discountPercentage / 100)} / mo</span>
                      </div>
                    )}

                    <div className="flex justify-between text-slate-300">
                      <span>Transport Charges:</span>
                      <span className="font-semibold text-white">₹ {monthlyTransport} / mo</span>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex justify-between items-baseline">
                      <span className="font-bold text-white text-sm">Monthly Total:</span>
                      <span className="text-xl font-bold text-amber-400 font-serif">₹ {totalMonthlyPayable.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between text-slate-400 text-[11px]">
                      <span>Quarterly Payable (3 Mos):</span>
                      <span className="font-semibold text-slate-200">₹ {totalQuarterlyPayable.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between text-slate-400 text-[11px]">
                      <span>Estimated Annual Total:</span>
                      <span className="font-semibold text-slate-200">₹ {totalAnnualEstimate.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 text-center">
                  <a
                    href="#admission-form"
                    className="w-full inline-block bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors shadow"
                  >
                    Proceed to Application Form
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ONLINE ADMISSION APPLICATION FORM */}
      <section id="admission-form" className="py-16 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md">
            <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
                Online Pre-Registration
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
                Official Admission Form (Nursery - 8th)
              </h2>
              <p className="text-xs text-slate-600">
                Submit student details. Once submitted, our admission desk will approve and issue an interaction schedule.
              </p>
            </div>

            {formSubmitted ? (
              <div className="text-center py-12 space-y-4 bg-emerald-50 rounded-2xl border border-emerald-200 p-8">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-serif">Application Submitted Successfully!</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-900">{formData.fatherName || formData.studentName}</strong>. Your registration for <strong className="text-slate-900">{formData.studentName}</strong> into <strong className="text-blue-900">{formData.gradeApplied}</strong> has been received.
                </p>
                <div className="inline-block bg-white p-4 rounded-xl border border-emerald-300 shadow-xs">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Your Registration Reference ID:</p>
                  <p className="text-xl font-mono font-extrabold text-blue-950 mt-1">{applicationId}</p>
                </div>
                <p className="text-xs text-slate-500">
                  Please bring this Reference ID with original documents to the School Office on Rahon Road, Meharban.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-6 py-2 rounded-lg transition-colors mt-2"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="space-y-6 text-xs">
                {/* Student Particulars */}
                <div className="space-y-4 pb-4 border-b border-slate-100">
                  <h4 className="font-bold text-sm text-blue-950 font-serif flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span>1. Student Particulars</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Student Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Gurmanpreet Singh"
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Date of Birth *</label>
                      <input
                        type="date"
                        required
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Gender *</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900 bg-white"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Grade Seeking (Nur - 8th) *</label>
                      <select
                        value={formData.gradeApplied}
                        onChange={(e) => setFormData({ ...formData, gradeApplied: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900 bg-white"
                      >
                        <option>Pre-Nursery / Playgroup</option>
                        <option>Nursery</option>
                        <option>LKG / UKG</option>
                        <option>Grade 1 (Primary)</option>
                        <option>Grade 2</option>
                        <option>Grade 3</option>
                        <option>Grade 4</option>
                        <option>Grade 5</option>
                        <option>Grade 6 (Middle)</option>
                        <option>Grade 7</option>
                        <option>Grade 8</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Previous School Attended</label>
                      <input
                        type="text"
                        placeholder="Previous school / play-way"
                        value={formData.previousSchool}
                        onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                {/* Parent & Guardian Details */}
                <div className="space-y-4 pb-4 border-b border-slate-100">
                  <h4 className="font-bold text-sm text-blue-950 font-serif flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span>2. Parent & Contact Details</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Father's / Guardian's Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Baldev Singh"
                        value={formData.fatherName}
                        onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Mother's Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Manjeet Kaur"
                        value={formData.motherName}
                        onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Primary Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.primaryPhone}
                        onChange={(e) => setFormData({ ...formData, primaryPhone: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="parent@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">Residential Address *</label>
                      <input
                        type="text"
                        required
                        placeholder="House no., Gali, Village/Colony"
                        value={formData.streetAddress}
                        onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Pincode</label>
                      <input
                        type="text"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="transportCheck"
                    checked={formData.transportRequired}
                    onChange={(e) => setFormData({ ...formData, transportRequired: e.target.checked })}
                    className="w-4 h-4 text-blue-900 rounded border-slate-300 focus:ring-blue-900"
                  />
                  <label htmlFor="transportCheck" className="text-slate-800 font-semibold cursor-pointer">
                    We require School Bus Transport facility from our area.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Submit Admission Application (Nursery - 8th)</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. AGE CRITERIA & DOCUMENTS CHECKLIST */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Age Criteria */}
            <div className="space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Eligibility
              </span>
              <h3 className="text-2xl font-bold font-serif text-slate-900">
                Age Criteria Matrix
              </h3>
              <p className="text-xs text-slate-600">
                Calculated as of 31st March 2026.
              </p>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                {ageEligibility.map((item, idx) => (
                  <div key={idx} className="p-3.5 bg-white flex items-center justify-between text-xs hover:bg-slate-50">
                    <span className="font-bold text-slate-900">{item.grade}</span>
                    <span className="text-slate-600 text-right">{item.minAge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents Required */}
            <div className="space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Checklist
              </span>
              <h3 className="text-2xl font-bold font-serif text-slate-900">
                Documents for Verification
              </h3>
              <p className="text-xs text-slate-600">
                Please bring self-attested photocopies along with original certificates.
              </p>

              <ul className="space-y-3 text-xs">
                {[
                  "Child's Original Municipal Birth Certificate (Nursery & Grade 1)",
                  "Official Transfer Certificate (TC) from previous recognized school (Grade 2 onwards)",
                  "Previous Year's Progress Report Card",
                  "Photocopy of Child's Aadhaar Card",
                  "Photocopy of Parents' Aadhaar Cards",
                  "4 Recent Passport-sized Photographs of the Child",
                ].map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Clear Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Admissions FAQ (Nursery to 8th)
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-slate-900 hover:text-blue-900 transition-colors"
                >
                  <span>{faq.q}</span>
                  {expandedFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
