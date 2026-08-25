"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone, Sparkles, X, Send, CheckCircle } from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";

export default function QuickContactBar() {
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    parentName: "",
    phone: "",
    childName: "",
    grade: "Grade I",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
      setFormData({
        parentName: "",
        phone: "",
        childName: "",
        grade: "Grade I",
        message: "",
      });
    }, 2500);
  };

  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
        {/* WhatsApp Direct */}
        <a
          href={`https://wa.me/${SCHOOL_INFO.contact.whatsapp.replace('+', '')}?text=Hello%20Navjot%20Public%20School%20Meharban,%20I%20would%20like%20to%20enquire%20about%20admissions.`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform group"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute right-14 bg-slate-900 text-white text-xs px-2.5 py-1 rounded shadow whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            WhatsApp Inquiry
          </span>
        </a>

        {/* Call Hotline */}
        <a
          href={`tel:${SCHOOL_INFO.contact.phonePrimary.replace(/\s+/g, '')}`}
          className="w-12 h-12 bg-blue-900 hover:bg-blue-800 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform group"
          title="Call School Helpline"
          aria-label="Call School Helpline"
        >
          <Phone className="w-5 h-5 text-amber-300" />
          <span className="absolute right-14 bg-slate-900 text-white text-xs px-2.5 py-1 rounded shadow whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Call Helpline
          </span>
        </a>

        {/* Quick Admission Trigger */}
        <button
          onClick={() => setModalOpen(true)}
          className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold px-4 py-2.5 rounded-full shadow-xl hover:scale-105 transition-all flex items-center gap-2 text-xs uppercase tracking-wider"
        >
          <Sparkles className="w-4 h-4 text-slate-950" />
          <span>Quick Enquiry</span>
        </button>
      </div>

      {/* Quick Enquiry Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-950 to-indigo-900 text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg font-serif">Quick Admission Enquiry</h3>
                <p className="text-xs text-amber-300">Session 2026-27 | Rahon Rd, Meharban</p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {submitted ? (
                <div className="text-center py-8 space-y-3">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">Enquiry Received!</h4>
                  <p className="text-xs text-slate-600 max-w-xs mx-auto">
                    Thank you for your interest in Navjot Public School. Our admissions counselor will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Parent / Guardian Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jaswinder Singh"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Contact Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765..."
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Grade Seeking *</label>
                      <select
                        value={formData.grade}
                        onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-800 bg-white"
                      >
                        <option>Pre-Nursery / Nursery</option>
                        <option>Kindergarten (LKG / UKG)</option>
                        <option>Grade I - V (Primary)</option>
                        <option>Grade VI - VIII (Middle)</option>
                        <option>Grade IX - X (Secondary)</option>
                        <option>Grade XI - XII (Medical)</option>
                        <option>Grade XI - XII (Non-Medical)</option>
                        <option>Grade XI - XII (Commerce)</option>
                        <option>Grade XI - XII (Humanities)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Student Name (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Amanpreet Singh"
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Any Specific Queries / Address</label>
                    <textarea
                      rows={2}
                      placeholder="Need transport from Meharban / Basti Jodhewal etc."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-800 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-2"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Submit Admission Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
