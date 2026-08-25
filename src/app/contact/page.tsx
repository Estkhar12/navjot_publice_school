"use client";

import React, { useState } from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle, 
  MessageCircle, 
  ExternalLink, 
  Building2, 
  Navigation, 
  Bus, 
  ShieldCheck 
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Enquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* 1. HEADER BANNER */}
      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white py-16 md:py-20 relative overflow-hidden border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            <span>Campus Location & Connect</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white">
            Contact Navjot Public School
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            We are always here to assist parents, students, and visitors. Reach out or visit our vibrant campus on Rahon Road, Meharban.
          </p>
        </div>
      </section>

      {/* 2. PRIMARY ADDRESS & DIRECT CONTACT CARDS */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Campus Address Card */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center shadow">
                <MapPin className="w-6 h-6 text-rose-400" />
              </div>
              <h3 className="font-bold text-base text-slate-900 font-serif">Campus Address</h3>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {SCHOOL_INFO.address.full}
              </p>
              <p className="text-[11px] text-slate-500">
                Landmarks: {SCHOOL_INFO.address.landmarks}
              </p>
            </div>

            {/* Helpline Phone */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 font-serif">Telephone & Helpline</h3>
              <div className="space-y-1 text-xs">
                <p>
                  <strong className="text-slate-800">Primary:</strong>{" "}
                  <a href={`tel:${SCHOOL_INFO.contact.phonePrimary}`} className="text-blue-900 hover:underline">
                    {SCHOOL_INFO.contact.phonePrimary}
                  </a>
                </p>
                <p>
                  <strong className="text-slate-800">Secondary:</strong>{" "}
                  <a href={`tel:${SCHOOL_INFO.contact.phoneSecondary}`} className="text-blue-900 hover:underline">
                    {SCHOOL_INFO.contact.phoneSecondary}
                  </a>
                </p>
              </div>
              <p className="text-[11px] text-emerald-700 font-semibold">Lines active 8:00 AM - 3:30 PM</p>
            </div>

            {/* Email Address */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shadow">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 font-serif">Email Correspondence</h3>
              <div className="space-y-1 text-xs">
                <p>
                  <strong className="text-slate-800">General:</strong>{" "}
                  <a href={`mailto:${SCHOOL_INFO.contact.emailGeneral}`} className="text-blue-900 hover:underline block truncate">
                    {SCHOOL_INFO.contact.emailGeneral}
                  </a>
                </p>
                <p>
                  <strong className="text-slate-800">Admissions:</strong>{" "}
                  <a href={`mailto:${SCHOOL_INFO.contact.emailAdmissions}`} className="text-blue-900 hover:underline block truncate">
                    {SCHOOL_INFO.contact.emailAdmissions}
                  </a>
                </p>
              </div>
            </div>

            {/* Visiting Hours */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all space-y-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-900 text-amber-300 flex items-center justify-center shadow">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 font-serif">Office & Visiting Hours</h3>
              <div className="space-y-1 text-xs text-slate-600">
                <p><strong className="text-slate-800">Office:</strong> {SCHOOL_INFO.timings.office}</p>
                <p><strong className="text-slate-800">Principal Meet:</strong> {SCHOOL_INFO.timings.visitingHours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE MAP & CONTACT FORM */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Interactive Map & Travel Guide */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  Find Our Campus
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 mt-2">
                  Campus Location on Rahon Road
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Conveniently situated on Rahon Road, Gali no 5, Verdhaman Ghelewal, Meharban, Punjab.
                </p>
              </div>

              {/* Map Container */}
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-300 bg-white">
                <iframe
                  title="Navjot Public School Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13686.302194602515!2d75.89422055!3d30.95420165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a82f3ef2956cf%3A0x6b5a34d852fb5a4!2sMeharban%2C%20Ludhiana%2C%20Punjab%20141007!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="340"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                ></iframe>

                <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Navigation className="w-4 h-4 text-blue-900" />
                    <span>Meharban, Punjab 141007</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Rahon+Rd+Meharban+Punjab+141007"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-900 font-bold hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Directions Guide */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 font-serif flex items-center gap-1.5">
                  <Bus className="w-4 h-4 text-amber-500" />
                  <span>How to Reach:</span>
                </h4>
                <ul className="space-y-1.5 text-slate-600">
                  <li>• <strong>From Ludhiana Clock Tower / Railway Station:</strong> Take Basti Jodhewal Chowk onto Rahon Road (approx. 20 mins drive).</li>
                  <li>• <strong>From Samrala Bypass:</strong> Merge onto Rahon Road arterial highway leading into Meharban.</li>
                  <li>• <strong>School Bus Stops:</strong> Regular morning & afternoon bus pickups at every major junction along Rahon Road.</li>
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Contact & Feedback Form */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md">
                <div className="mb-6 space-y-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    Get in Touch
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-slate-900 mt-2">
                    Send Us a Message
                  </h3>
                  <p className="text-xs text-slate-600">
                    Our team will reply via phone or email within 24 hours.
                  </p>
                </div>

                {submitted ? (
                  <div className="text-center py-10 space-y-4 bg-emerald-50 rounded-2xl border border-emerald-200 p-6">
                    <div className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 font-serif">Message Received!</h4>
                    <p className="text-xs text-slate-600 max-w-sm mx-auto">
                      Thank you for contacting Navjot Public School. Our administration officer will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", phone: "", subject: "General Enquiry", message: "" });
                      }}
                      className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-5 py-2 rounded-lg transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Gurpreet Singh"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Mobile Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                        <input
                          type="email"
                          placeholder="you@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Inquiry Category *</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900 bg-white"
                      >
                        <option>General Enquiry</option>
                        <option>Admissions 2026-27</option>
                        <option>School Bus Transport</option>
                        <option>Fee Structure & Scholarships</option>
                        <option>Principal Appointment Request</option>
                        <option>Careers & Job Applications</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Your Message / Query *</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="How can we help you regarding your child's schooling?"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900 resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
                    >
                      <Send className="w-4 h-4 text-amber-300" />
                      <span>Submit Inquiry Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEPARTMENT DIRECTORY */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Direct Desks
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900">
              Department Contact Directory
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            {[
              { desk: "Admission Cell", contact: "+91 98765 43210", email: "admissions@navjotpublicschool.edu.in" },
              { desk: "Accounts & Fee Counter", contact: "+91 98765 43211", email: "accounts@navjotpublicschool.edu.in" },
              { desk: "Transport Incharge", contact: "+91 98765 43212", email: "transport@navjotpublicschool.edu.in" },
              { desk: "Principal Secretariat", contact: "+91 98765 43213", email: "principal@navjotpublicschool.edu.in" },
            ].map((d, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="font-bold text-sm text-blue-950 font-serif">{d.desk}</h4>
                <p className="text-slate-600">
                  <strong>Phone:</strong> <a href={`tel:${d.contact}`} className="text-blue-900 hover:underline">{d.contact}</a>
                </p>
                <p className="text-slate-600 truncate">
                  <strong>Email:</strong> <a href={`mailto:${d.email}`} className="text-blue-900 hover:underline">{d.email}</a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
