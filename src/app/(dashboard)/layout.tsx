"use client";

import React from "react";
import { WorkspaceProvider } from "@/context/WorkspaceContext";
import WorkspaceShell from "@/components/workspace/WorkspaceShell";
import ProtectedRoute from "@/components/ProtectedRoute";

import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // The superadmin console is a global platform dashboard, not a company workspace.
  if (pathname?.startsWith("/superadmin/login")) {
    return <>{children}</>;
  }

  if (pathname?.startsWith("/superadmin")) {
    return (
      <ProtectedRoute>
        {children}
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <WorkspaceProvider>
        <WorkspaceShell>
          {children}
        </WorkspaceShell>
      </WorkspaceProvider>
    </ProtectedRoute>
  );
}
