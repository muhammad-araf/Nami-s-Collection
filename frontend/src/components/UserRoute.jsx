"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function UserRoute({ children }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useLayoutEffect(() => {
    if (loading) return;
    if (!user) {
      sessionStorage.setItem("nami_redirect_from", pathname);
      router.replace("/login");
    } else if (user.role === "admin") {
      router.replace("/admin");
    }
  }, [loading, user, pathname, router]);

  if (loading || !user || user.role === "admin") return <div className="page-loader">Loading...</div>;
  return children;
}
