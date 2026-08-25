"use client";

import React from "react";
import Link from "next/link";
import { Bell, ChevronRight, Sparkles } from "lucide-react";
import { NOTICES } from "@/data/schoolData";

export default function NoticeTicker() {
  const urgentNotices = NOTICES.filter((n) => n.isUrgent);
  const displayNotice = urgentNotices[0] || NOTICES[0];

  return (
    <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-slate-950 font-medium text-xs sm:text-sm py-2 px-4 shadow-sm border-b border-amber-400">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="inline-flex items-center gap-1 bg-slate-950 text-amber-300 font-bold px-2 py-0.5 rounded text-[11px] uppercase tracking-wider animate-pulse">
            <Bell className="w-3 h-3" />
            <span>Notice</span>
          </span>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-2 truncate">
            <span className="font-semibold text-slate-900 truncate">
              {displayNotice.title}
            </span>
            <span className="hidden md:inline-block text-xs bg-black/10 px-2 py-0.5 rounded-full font-medium text-slate-800">
              {displayNotice.date}
            </span>
          </div>
        </div>

        <Link
          href="/news-events"
          className="flex items-center gap-1 text-slate-950 font-bold hover:underline flex-shrink-0 text-xs bg-white/40 hover:bg-white/70 px-2.5 py-1 rounded transition-colors"
        >
          <span>View All Notices</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
