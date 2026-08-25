"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  UserCheck, 
  CreditCard, 
  Calendar, 
  BookOpen, 
  Download, 
  CheckCircle2, 
  Clock, 
  GraduationCap, 
  Award, 
  FileText, 
  ArrowRight, 
  AlertCircle, 
  Users, 
  ShieldCheck, 
  LogOut, 
  Lock, 
  Sparkles, 
  Check, 
  Plus, 
  Send, 
  Trash2, 
  Search, 
  Edit3, 
  Bus 
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { SCHOOL_INFO, DEMO_USERS, NOTICES, HOUSES } from "@/data/schoolData";

export default function PortalPage() {
  const { user, role, isAuthenticated, login, quickDemoLogin, logout } = useAuth();

  // Login Form State
  const [selectedRoleTab, setSelectedRoleTab] = useState<"parent" | "teacher" | "admin" | "student">("parent");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  // Teacher State: Attendance Roster
  const [attendanceList, setAttendanceList] = useState([
    { id: 1, name: "Gurmanpreet Singh", roll: 14, status: "Present" },
    { id: 2, name: "Amanpreet Kaur", roll: 1, status: "Present" },
    { id: 3, name: "Bikramjit Singh", roll: 2, status: "Absent" },
    { id: 4, name: "Harleen Kaur", roll: 3, status: "Present" },
    { id: 5, name: "Jaswinder Singh", roll: 4, status: "Late" },
    { id: 6, name: "Manjot Singh", roll: 5, status: "Present" },
  ]);
  const [attendanceSaved, setAttendanceSaved] = useState(false);

  // Teacher State: Homework Assigner
  const [teacherHomeworkList, setTeacherHomeworkList] = useState([
    { id: 1, subject: "Science", title: "Chapter 4: Heat & Temperature - Activity 4.2 inferences", due: "Tomorrow" },
    { id: 2, subject: "Mathematics", title: "Exercise 3.2 (Fractions & Decimals) Q 1 to 8", due: "Friday" },
  ]);
  const [newHwSubject, setNewHwSubject] = useState("Science");
  const [newHwTitle, setNewHwTitle] = useState("");
  const [newHwDue, setNewHwDue] = useState("Tomorrow");

  // Admin State: Admission Applications
  const [admissionApplications, setAdmissionApplications] = useState([
    { id: "APP-801", student: "Navneet Kaur", grade: "Nursery", parent: "Gursharan Singh", phone: "+91 98765 33441", status: "Pending" },
    { id: "APP-802", student: "Arshdeep Singh", grade: "Grade 1", parent: "Kulwant Singh", phone: "+91 98765 33442", status: "Pending" },
    { id: "APP-803", student: "Simranjit Kaur", grade: "Grade 6", parent: "Harpreet Singh", phone: "+91 98765 33443", status: "Approved" },
    { id: "APP-804", student: "Manpreet Singh", grade: "Grade 4", parent: "Jaswinder Kaur", phone: "+91 98765 33444", status: "Interview Scheduled" },
  ]);

  // Admin State: Live Notice Creator
  const [adminNotices, setAdminNotices] = useState(NOTICES);
  const [newNoticeTitle, setNewNoticeTitle] = useState("");
  const [newNoticeCategory, setNewNoticeCategory] = useState<"Academic" | "Event" | "Holiday" | "Examination" | "Admission">("Academic");

  // Student State: Homework Checkbox
  const [studentTasks, setStudentTasks] = useState([
    { id: 1, subject: "Mathematics", task: "Complete Exercise 3.2 (Fractions) Q 1 to 8", done: true },
    { id: 2, subject: "Science", task: "Draw diagram of human digestive system in science journal", done: false },
    { id: 3, subject: "Punjabi", task: "Read lesson 5 'Punjab Di Dharti' and write meanings", done: false },
    { id: 4, subject: "English", task: "Grammar worksheet on Adjectives & Prepositions", done: true },
  ]);

  // Download Receipt Toast
  const [receiptToast, setReceiptToast] = useState(false);

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRoleTab, emailInput || undefined, passwordInput || undefined);
  };

  const toggleAttendanceStatus = (id: number) => {
    setAttendanceList(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === "Present" ? "Absent" : item.status === "Absent" ? "Late" : "Present";
        return { ...item, status: nextStatus };
      }
      return item;
    }));
    setAttendanceSaved(false);
  };

  const handleSaveAttendance = () => {
    setAttendanceSaved(true);
    setTimeout(() => setAttendanceSaved(false), 3000);
  };

  const handleAddHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHwTitle.trim()) return;
    setTeacherHomeworkList([
      ...teacherHomeworkList,
      { id: Date.now(), subject: newHwSubject, title: newHwTitle, due: newHwDue },
    ]);
    setNewHwTitle("");
  };

  const handleApproveApplication = (id: string) => {
    setAdmissionApplications(prev => prev.map(app => app.id === id ? { ...app, status: "Approved" } : app));
  };

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim()) return;
    const newNotice = {
      id: `not-${Date.now()}`,
      title: newNoticeTitle,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      category: newNoticeCategory,
      description: "Published via Administrator ERP Portal for Nursery to 8th Class.",
      isUrgent: false,
    };
    setAdminNotices([newNotice, ...adminNotices]);
    setNewNoticeTitle("");
  };

  const toggleStudentTask = (id: number) => {
    setStudentTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // IF NOT AUTHENTICATED: DISPLAY ROLE AUTHENTICATION SCREEN
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl w-full mx-auto space-y-6">
          {/* Header Identity */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-950 via-indigo-900 to-amber-500 text-white flex items-center justify-center mx-auto shadow-lg">
              <GraduationCap className="w-8 h-8 text-amber-300" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-blue-950">
              Navjot Public School ERP Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Nursery to 8th Class • Unified Authentication for Parents, Teachers, Admin & Students
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
            {/* Role Switcher Tabs */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select Your Role / Portal:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "parent", label: "Parent", icon: "👨‍👩‍👧" },
                  { id: "teacher", label: "Teacher", icon: "👩‍🏫" },
                  { id: "admin", label: "Admin", icon: "🏫" },
                  { id: "student", label: "Student", icon: "🎒" },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setSelectedRoleTab(r.id as any);
                      setEmailInput(DEMO_USERS[r.id].email);
                    }}
                    className={`py-3 px-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 border ${
                      selectedRoleTab === r.id
                        ? "bg-blue-900 text-white border-blue-900 shadow-md scale-105"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-lg">{r.icon}</span>
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 1-Click Demo Login Highlight Box */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="space-y-0.5 text-center sm:text-left">
                <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wide flex items-center justify-center sm:justify-start gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Instant Demo Access</span>
                </span>
                <p className="text-xs text-slate-700">
                  Log in immediately as <strong>{selectedRoleTab.toUpperCase()}</strong> with sample school data.
                </p>
              </div>

              <button
                type="button"
                onClick={() => quickDemoLogin(selectedRoleTab)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow transition-all whitespace-nowrap"
              >
                1-Click {selectedRoleTab.toUpperCase()} Login
              </button>
            </div>

            {/* Standard Login Form */}
            <form onSubmit={handleFormLogin} className="space-y-4 text-xs">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-2 text-slate-400 font-medium">Or enter credentials</span>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {selectedRoleTab === "parent" ? "Registered Mobile or Email" :
                   selectedRoleTab === "student" ? "Student ID / Admission No." :
                   "Official Email Address"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={DEMO_USERS[selectedRoleTab].email}
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-slate-900"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                </div>
              </div>

              <div className="flex items-center justify-between text-slate-600">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-900" />
                  <span>Remember my session</span>
                </label>
                <a href="#help" onClick={() => alert("Helpline: Call +91 98765 43210 for password assistance.")} className="text-blue-900 hover:underline">
                  Forgot PIN / Password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
              >
                <UserCheck className="w-4 h-4 text-amber-300" />
                <span>Log In as {selectedRoleTab.charAt(0).toUpperCase() + selectedRoleTab.slice(1)}</span>
              </button>
            </form>
          </div>

          <div className="text-center text-xs text-slate-500">
            Need admission into Nursery to 8th class?{" "}
            <Link href="/admissions" className="text-blue-900 font-bold hover:underline">
              Apply for Admission 2026-27 →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // IF AUTHENTICATED: DISPLAY ROLE-BASED DASHBOARD
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Toast Notification */}
      {receiptToast && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-800 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs animate-in slide-in-from-top duration-200">
          <CheckCircle2 className="w-5 h-5 text-amber-300 flex-shrink-0" />
          <div>
            <p className="font-bold">Electronic Fee Receipt Downloaded</p>
            <p className="text-[11px] text-emerald-100">Official receipt for Gurmanpreet Singh (Grade 7-A)</p>
          </div>
        </div>
      )}

      {/* DASHBOARD TOP BAR */}
      <section className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white py-6 px-4 sm:px-6 lg:px-8 border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                  role === "parent" ? "bg-emerald-500 text-slate-950" :
                  role === "teacher" ? "bg-purple-500 text-white" :
                  role === "admin" ? "bg-rose-500 text-white" :
                  "bg-amber-500 text-slate-950"
                }`}>
                  {role} Portal
                </span>
                <span className="text-xs text-slate-400">Nursery to 8th Class ERP</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold font-serif text-white mt-0.5">
                {user.name}
              </h1>
              <p className="text-xs text-slate-300">
                {user.designation || user.grade || user.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Role Switcher for user convenience */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
              <span className="text-[10px] text-slate-400 px-2 font-medium">Switch Role:</span>
              {(["parent", "teacher", "admin", "student"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => quickDemoLogin(r)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] uppercase transition-colors ${
                    role === r ? "bg-amber-500 text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs transition-colors shadow"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </section>

      {/* DASHBOARD CONTENT AREA ACCORDING TO ROLE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        
        {/* ========================================================================= */}
        {/* 1. PARENT DASHBOARD VIEW */}
        {/* ========================================================================= */}
        {role === "parent" && (
          <div className="space-y-6">
            {/* Student Linked Card & Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Enrolled Ward</span>
                <p className="text-xl font-bold font-serif text-slate-900">{user.studentLinked?.name}</p>
                <p className="text-xs text-blue-900 font-semibold">{user.studentLinked?.grade} • Roll {user.studentLinked?.rollNo}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Attendance Rate</span>
                <p className="text-2xl font-bold font-serif text-emerald-600">{user.studentLinked?.attendance}</p>
                <p className="text-[10px] text-slate-400">104 Present / 5 Leave</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">House Assignment</span>
                <p className="text-lg font-bold font-serif text-amber-600">{user.studentLinked?.house}</p>
                <p className="text-[10px] text-slate-400">Active in Science & Sports</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Fee Status</span>
                <p className="text-lg font-bold font-serif text-emerald-600">All Cleared (Paid)</p>
                <p className="text-[10px] text-slate-400">Next due: 10th September</p>
              </div>
            </div>

            {/* Fee Invoices & Downloadable Receipt */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-base text-slate-900 font-serif">Fee Payments & Receipts</h3>
                  <p className="text-xs text-slate-500">Official Nursery to 8th Fee Invoices & Electronic Receipts</p>
                </div>
                <button
                  onClick={() => {
                    setReceiptToast(true);
                    setTimeout(() => setReceiptToast(false), 4000);
                  }}
                  className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>Download Latest Fee Receipt (PDF)</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="p-4">Month</th>
                      <th className="p-4">Tuition Fee</th>
                      <th className="p-4">Bus Transport</th>
                      <th className="p-4">Total Amount</th>
                      <th className="p-4">Receipt ID</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-900">August 2026</td>
                      <td className="p-4">₹ 2,800</td>
                      <td className="p-4">₹ 1,100</td>
                      <td className="p-4 font-bold text-slate-900">₹ 3,900</td>
                      <td className="p-4 font-mono">REC-2026-0814</td>
                      <td className="p-4"><span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">Paid</span></td>
                      <td className="p-4 text-right">
                        <button onClick={() => { setReceiptToast(true); setTimeout(() => setReceiptToast(false), 4000); }} className="text-blue-900 hover:underline font-bold">Print Receipt</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-4 font-bold text-slate-900">July 2026</td>
                      <td className="p-4">₹ 2,800</td>
                      <td className="p-4">₹ 1,100</td>
                      <td className="p-4 font-bold text-slate-900">₹ 3,900</td>
                      <td className="p-4 font-mono">REC-2026-0711</td>
                      <td className="p-4"><span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">Paid</span></td>
                      <td className="p-4 text-right">
                        <button onClick={() => { setReceiptToast(true); setTimeout(() => setReceiptToast(false), 4000); }} className="text-blue-900 hover:underline font-bold">Print Receipt</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Today's Homework & Mid-Term Marksheet */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Homework Assigned */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h3 className="font-bold text-base text-slate-900 font-serif">Today's Homework (Grade 7-A)</h3>
                  <span className="text-xs text-amber-700 font-bold bg-amber-50 px-2.5 py-1 rounded-lg">Active</span>
                </div>
                <div className="space-y-3 text-xs">
                  {teacherHomeworkList.map(hw => (
                    <div key={hw.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                      <div>
                        <span className="font-bold text-blue-900">{hw.subject}</span>
                        <p className="text-slate-700 mt-0.5">{hw.title}</p>
                      </div>
                      <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded whitespace-nowrap">
                        Due: {hw.due}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mid-Term Examination Scores */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h3 className="font-bold text-base text-slate-900 font-serif">Mid-Term Assessment Report</h3>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">Rank: 3rd</span>
                </div>
                <div className="divide-y divide-slate-100 text-xs">
                  {[
                    { sub: "Mathematics", marks: "48 / 50", grade: "A1" },
                    { sub: "Science", marks: "46 / 50", grade: "A1" },
                    { sub: "Punjabi", marks: "49 / 50", grade: "A1" },
                    { sub: "English", marks: "45 / 50", grade: "A2" },
                    { sub: "Social Studies", marks: "44 / 50", grade: "A2" },
                  ].map((s, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{s.sub}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-blue-950 font-mono">{s.marks}</span>
                        <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">{s.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. TEACHER DASHBOARD VIEW */}
        {/* ========================================================================= */}
        {role === "teacher" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Assigned Class</span>
                <p className="text-2xl font-bold font-serif text-blue-900">{user.assignedClass}</p>
                <p className="text-xs text-slate-600">Middle Wing • Science & Math</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Today's Class Attendance</span>
                <p className="text-2xl font-bold font-serif text-emerald-600">94.7%</p>
                <p className="text-xs text-slate-600">36 Present / 2 Absent</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Next Period</span>
                <p className="text-xl font-bold font-serif text-amber-600">Period 4 (Science Lab)</p>
                <p className="text-xs text-slate-600">Class 8-B • 10:45 AM</p>
              </div>
            </div>

            {/* Attendance Register & Mark Entry */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Daily Attendance Marker */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 font-serif">Daily Attendance Register (Class 7-A)</h3>
                    <p className="text-xs text-slate-500">Click on status pill to toggle Present / Absent / Late</p>
                  </div>
                  <button
                    onClick={handleSaveAttendance}
                    className="bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Save Register</span>
                  </button>
                </div>

                {attendanceSaved && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Class 7-A attendance synchronized successfully to Parent ERP!</span>
                  </div>
                )}

                <div className="divide-y divide-slate-100 text-xs">
                  {attendanceList.map((st) => (
                    <div key={st.id} className="py-3 flex items-center justify-between hover:bg-slate-50 px-2 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-slate-400 font-bold">#{st.roll}</span>
                        <span className="font-bold text-slate-900">{st.name}</span>
                      </div>
                      <button
                        onClick={() => toggleAttendanceStatus(st.id)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition-transform active:scale-95 ${
                          st.status === "Present" ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" :
                          st.status === "Absent" ? "bg-rose-100 text-rose-800 hover:bg-rose-200" :
                          "bg-amber-100 text-amber-800 hover:bg-amber-200"
                        }`}
                      >
                        {st.status} (Toggle)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Homework Assigner Tool */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-base text-slate-900 font-serif pb-2 border-b border-slate-100">
                  Assign Daily Homework (Class 7-A)
                </h3>

                <form onSubmit={handleAddHomework} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Subject *</label>
                    <select
                      value={newHwSubject}
                      onChange={(e) => setNewHwSubject(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                    >
                      <option>Science</option>
                      <option>Mathematics</option>
                      <option>Punjabi</option>
                      <option>English</option>
                      <option>Social Studies</option>
                      <option>Computer & AI</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Assignment Details *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="e.g. Read lesson 4 and solve exercise questions..."
                      value={newHwTitle}
                      onChange={(e) => setNewHwTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Submission Deadline</label>
                    <select
                      value={newHwDue}
                      onChange={(e) => setNewHwDue(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                    >
                      <option>Tomorrow</option>
                      <option>Friday</option>
                      <option>Monday</option>
                      <option>Next Week</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4 text-amber-300" />
                    <span>Publish Homework to Students</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. ADMIN / PRINCIPAL DASHBOARD VIEW */}
        {/* ========================================================================= */}
        {role === "admin" && (
          <div className="space-y-6">
            {/* School Overview Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Total Students (Nur - 8th)</span>
                <p className="text-2xl font-bold font-serif text-blue-950">1,250</p>
                <p className="text-[10px] text-emerald-600 font-semibold">Across 18 Sections</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Teaching & Staff</span>
                <p className="text-2xl font-bold font-serif text-purple-900">48</p>
                <p className="text-[10px] text-slate-500">100% Certified Faculty</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Monthly Fee Collections</span>
                <p className="text-2xl font-bold font-serif text-emerald-600">₹ 28.9L</p>
                <p className="text-[10px] text-slate-500">89% Target Met for August</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Active Bus Routes</span>
                <p className="text-2xl font-bold font-serif text-amber-600">8 Routes</p>
                <p className="text-[10px] text-slate-500">Rahon Rd & Meharban</p>
              </div>
            </div>

            {/* Admission Approvals & Notice Publisher */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Admission Applications Review */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 font-serif">Admission Registrations (2026-27)</h3>
                    <p className="text-xs text-slate-500">Nursery to 8th Class Pre-Registration Applications</p>
                  </div>
                  <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-lg">
                    {admissionApplications.filter(a => a.status === "Pending").length} Pending
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  {admissionApplications.map(app => (
                    <div key={app.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-400 font-bold">{app.id}</span>
                          <span className="font-bold text-slate-900">{app.student}</span>
                          <span className="bg-blue-100 text-blue-900 font-bold px-2 py-0.5 rounded text-[10px]">{app.grade}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1">Parent: {app.parent} • Phone: {app.phone}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        {app.status === "Approved" ? (
                          <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded text-[11px] flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approved</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => handleApproveApplication(app.id)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition-colors"
                          >
                            Approve Admission
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Publish Urgent Notice */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-base text-slate-900 font-serif pb-2 border-b border-slate-100">
                  Publish Official Circular / Alert
                </h3>

                <form onSubmit={handleCreateNotice} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Notice Category *</label>
                    <select
                      value={newNoticeCategory}
                      onChange={(e) => setNewNoticeCategory(e.target.value as any)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                    >
                      <option value="Academic">Academic</option>
                      <option value="Admission">Admission</option>
                      <option value="Holiday">Holiday</option>
                      <option value="Examination">Examination</option>
                      <option value="Event">Event</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Announcement Headline *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Schedule for Grade 1-8 Annual Day Rehearsals"
                      value={newNoticeTitle}
                      onChange={(e) => setNewNoticeTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Broadcast Notice to All Portals</span>
                  </button>
                </form>

                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                  Notices appear immediately in NoticeTicker and News & Events page.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. STUDENT DASHBOARD VIEW */}
        {/* ========================================================================= */}
        {role === "student" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">My Class & Section</span>
                <p className="text-xl font-bold font-serif text-slate-900">{user.grade}</p>
                <p className="text-xs text-blue-900 font-semibold">Roll Number: {user.rollNo}</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">House Points Leader</span>
                <p className="text-xl font-bold font-serif text-amber-600">Tagore House</p>
                <p className="text-[10px] text-slate-500">1280 Total Points</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Today's Attendance</span>
                <p className="text-xl font-bold font-serif text-emerald-600">Present (On Time)</p>
                <p className="text-[10px] text-slate-500">96.2% Aggregate</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
                <span className="text-[11px] text-slate-500 font-semibold">Next Assessment</span>
                <p className="text-lg font-bold font-serif text-blue-900">Mid-Term Exams</p>
                <p className="text-[10px] text-slate-500">Starts Sept 15, 2026</p>
              </div>
            </div>

            {/* Daily Class Timetable & Homework Checklist */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Daily Class Timetable */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-base text-slate-900 font-serif pb-2 border-b border-slate-100">
                  Today's Class Timetable (Grade 7-A)
                </h3>

                <div className="divide-y divide-slate-100 text-xs">
                  {[
                    { period: "Period 1", time: "8:00 - 8:45 AM", sub: "Mathematics", teacher: "Mr. Rajesh Sharma", room: "Room 14" },
                    { period: "Period 2", time: "8:45 - 9:30 AM", sub: "English Lit", teacher: "Mrs. Simran Chawla", room: "Room 14" },
                    { period: "Period 3", time: "9:30 - 10:15 AM", sub: "Punjabi", teacher: "Mrs. Gurmeet Kaur", room: "Room 14" },
                    { period: "Recess", time: "10:15 - 10:45 AM", sub: "Snack & Play Break", teacher: "Assembly Courtyard", room: "Grounds" },
                    { period: "Period 4", time: "10:45 - 11:30 AM", sub: "Science Lab", teacher: "Mrs. Jaspreet Kaur", room: "Science Lab 1" },
                    { period: "Period 5", time: "11:30 - 12:15 PM", sub: "Computer & Coding", teacher: "Mr. Kuldeep Singh", room: "IT Lab" },
                    { period: "Period 6", time: "12:15 - 1:00 PM", sub: "Sports / Physical Ed", teacher: "Sardar Balwinder Singh", room: "Cricket Nets" },
                  ].map((p, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between hover:bg-slate-50 px-2 rounded-lg">
                      <div className="space-y-0.5">
                        <span className="font-bold text-blue-900">{p.period} ({p.time})</span>
                        <p className="font-semibold text-slate-800">{p.sub}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] text-slate-600 block">{p.teacher}</span>
                        <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded font-medium">{p.room}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Homework To-Do Checklist */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-base text-slate-900 font-serif pb-2 border-b border-slate-100">
                  My Homework Checklist
                </h3>

                <div className="space-y-3 text-xs">
                  {studentTasks.map(t => (
                    <div
                      key={t.id}
                      onClick={() => toggleStudentTask(t.id)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                        t.done ? "bg-slate-50 border-slate-200 text-slate-400 line-through" : "bg-white border-blue-200 text-slate-800 shadow-xs"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={t.done}
                        onChange={() => {}}
                        className="w-4 h-4 rounded text-blue-900 mt-0.5 cursor-pointer"
                      />
                      <div>
                        <span className={`font-bold text-[11px] ${t.done ? "text-slate-400" : "text-blue-900"}`}>{t.subject}</span>
                        <p className="text-xs mt-0.5">{t.task}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 text-center">
                  <span className="text-[11px] text-slate-500">
                    {studentTasks.filter(t => t.done).length} of {studentTasks.length} tasks completed today.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
