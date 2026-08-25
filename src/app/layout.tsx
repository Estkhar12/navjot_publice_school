import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import NoticeTicker from "@/components/NoticeTicker";
import Footer from "@/components/Footer";
import QuickContactBar from "@/components/QuickContactBar";
import { AuthProvider } from "@/context/AuthContext";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: `${SCHOOL_INFO.name} (Nursery to 8th Class) | Meharban, Rahon Road, Punjab`,
  description: `Welcome to ${SCHOOL_INFO.name}, a premier co-educational elementary school located at ${SCHOOL_INFO.address.full}. Offering comprehensive academics from Nursery to 8th Class with smart classrooms, science/computer labs, and sports facilities.`,
  keywords: [
    "Navjot Public School",
    "Navjot Public School Meharban",
    "Nursery to 8th class school Rahon Road",
    "Best elementary school in Meharban Punjab",
    "Verdhaman Ghelewal school",
    "Middle school admissions 2026-27 Meharban",
  ],
  authors: [{ name: "Navjot Public School Administration" }],
  openGraph: {
    title: `${SCHOOL_INFO.name} | Nursery to 8th Class`,
    description: `Nurturing Excellence & Character at Rahon Road, Meharban, Punjab 141007.`,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-400 selection:text-slate-950 font-sans antialiased">
        <AuthProvider>
          <NoticeTicker />
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <QuickContactBar />
        </AuthProvider>
      </body>
    </html>
  );
}
