"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Chrome({ children }) {
  const pathname = usePathname();
  const isDashboard = pathname === "/admin" || pathname === "/dashboard" || pathname === "/profile";

  return (
    <>
      {!isDashboard && <Navbar />}
      {children}
      {!isDashboard && <Footer />}
    </>
  );
}
