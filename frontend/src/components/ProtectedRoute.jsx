"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useLayoutEffect(() => {
    if (!loading && !user) {
      sessionStorage.setItem("nami_redirect_from", pathname);
      router.replace("/login");
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) return <div className="page-loader">Loading...</div>;
  return children;
}
