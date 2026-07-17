"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isSuperAdmin, loading, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const isLoginPage = pathname === "/superadmin/login";

  useEffect(() => {
    if (loading) return;
    if (isLoginPage) return;
    if (!user || !isSuperAdmin) {
      router.replace("/superadmin/login");
    }
  }, [isSuperAdmin, loading, user, isLoginPage, router]);

  // Always render login page without any guard
  if (isLoginPage) return <>{children}</>;

  // For dashboard pages — wait for auth
  if (loading || !isSuperAdmin) return null;

  return (
    <div className="w-full h-full">
      {children}
    </div>
  );
}