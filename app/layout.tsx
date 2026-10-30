/*
 * File: app/layout.tsx
 * Author: Jon Ibarlin
 * Date: October 29, 2026
 * Description: This is the root layout that wraps every page in the app.
 * Its input is the children prop, which is whatever page is currently being shown.
 * It loads the global Tailwind styles and sets the page title for the browser tab.
 * It places the Navbar above and the Footer below the page content.
 * The output is the full HTML document: Navbar, then the page, then Footer.
 */

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "New Generation High School - Student Portal",
  description: "CPRG 306 Assignment 1 Student Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-100 min-h-screen flex flex-col font-sans text-slate-900">
        <Navbar />
        <div className="flex-grow">{children}</div>
        <Footer />
      </body>
    </html>
  );
}