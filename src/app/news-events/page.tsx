"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Bell, 
  Calendar, 
  Search, 
  Download, 
  FileText, 
  Clock, 
  MapPin, 
  ChevronRight, 
  Sparkles, 
  AlertCircle, 
  Filter, 
  CheckCircle2 
} from "lucide-react";
import { NOTICES, EVENTS, SCHOOL_INFO } from "@/data/schoolData";

export default function NewsEventsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNoticeCategory, setSelectedNoticeCategory] = useState<string>("All");
  const [downloadSuccessNotice, setDownloadSuccessNotice] = useState<string | null>(null);

  const noticeCategories = ["All", "Academic", "Admission", "Examination", "Holiday", "Event"];

  const filteredNotices = NOTICES.filter((n) => {
    const matchesCategory = selectedNoticeCategory === "All" || n.category === selectedNoticeCategory;
    const matchesSearch = n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          n.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownload = (title: string) => {
    setDownloadSuccessNotice(title);
    setTimeout(() => setDownloadSuccessNotice(null), 4000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* 1. HEADER BANNER */}
      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white py-16 md:py-20 relative overflow-hidden border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Bell className="w-3.5 h-3.5 text-amber-400" />
            <span>Official Communications Desk</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-serif text-white">
            Notices, Circulars & School Events
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Stay up to date with official school announcements, examination timetables, holiday circulars, and upcoming campus celebrations.
          </p>
        </div>
      </section>

      {/* Download Alert Toast */}
      {downloadSuccessNotice && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-700 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs animate-in slide-in-from-top duration-200">
          <CheckCircle2 className="w-5 h-5 text-amber-300 flex-shrink-0" />
          <div>
            <p className="font-bold">Official Document Downloaded</p>
            <p className="text-[11px] text-emerald-100 truncate max-w-xs">{downloadSuccessNotice}</p>
          </div>
        </div>
      )}

      {/* 2. OFFICIAL CIRCULARS & NOTICES */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                Official Circulars
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 mt-1">
                Latest Announcements & Documents
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search circulars..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-900 focus:outline-none"
              />
            </div>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 mb-8">
            {noticeCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedNoticeCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedNoticeCategory === cat
                    ? "bg-blue-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Notice Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      notice.category === "Admission" ? "bg-amber-100 text-amber-800" :
                      notice.category === "Examination" ? "bg-rose-100 text-rose-800" :
                      notice.category === "Holiday" ? "bg-purple-100 text-purple-800" :
                      "bg-blue-100 text-blue-800"
                    }`}>
                      {notice.category}
                    </span>

                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{notice.date}</span>
                    </span>
                  </div>

                  <h3 className="font-bold text-sm sm:text-base font-serif text-slate-900 leading-snug">
                    {notice.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {notice.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <button
                    onClick={() => handleDownload(notice.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 hover:text-amber-600 bg-white hover:bg-slate-100 border border-slate-300 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-500" />
                    <span>Download PDF ({notice.fileSize || "PDF"})</span>
                  </button>
                  {notice.isUrgent && (
                    <span className="text-[10px] font-bold text-rose-600 uppercase flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>Urgent</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredNotices.length === 0 && (
            <div className="text-center py-16 text-slate-500">
              <p>No notices matching your search criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* 3. UPCOMING EVENTS & CELEBRATIONS */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
              Annual Happenings
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-slate-900">
              Campus Events Calendar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Mark your calendars for key sports tournaments, cultural days, parent-teacher meetings, and exhibitions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EVENTS.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row"
              >
                <div className="sm:w-48 h-48 sm:h-auto relative flex-shrink-0">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-slate-950/80 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                    {event.category}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-amber-700 font-bold mb-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{event.date}</span>
                      </span>
                      <span className="flex items-center gap-1 text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{event.time}</span>
                      </span>
                    </div>

                    <h3 className="font-bold text-base font-serif text-slate-900 leading-snug">
                      {event.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 flex items-center gap-1 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      <span className="truncate">{event.venue}</span>
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      event.status === "Upcoming" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                    }`}>
                      {event.status}
                    </span>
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
