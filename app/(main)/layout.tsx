// app/(main)/layout.tsx
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar chung cho user & public */}
      <Navbar />

      {/* Nội dung chính */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}