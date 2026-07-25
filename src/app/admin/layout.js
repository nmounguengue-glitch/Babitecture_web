"use client";

import { AdminAuthProvider, useAdminAuth } from "@/components/AdminAuthContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

function Guard({ children }) {
  const { user, logout } = useAdminAuth();
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (user === null && !isLoginPage) {
      router.replace("/admin/login");
    }
  }, [user, isLoginPage, router]);

  if (user === undefined && !isLoginPage) {
    return <div className="px-5 py-6 text-sm text-ink-soft">Chargement…</div>;
  }

  if (!user && !isLoginPage) {
    return null;
  }

  return (
    <div className="flex-1 flex flex-col">
      {user && !isLoginPage && (
        <div className="flex items-center justify-between px-5 py-3 bg-indigo">
          <span className="text-cream text-sm font-medium">Espace admin</span>
          <button onClick={logout} className="text-xs text-gold underline">
            Se déconnecter
          </button>
        </div>
      )}
      {children}
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <AdminAuthProvider>
      <Guard>{children}</Guard>
    </AdminAuthProvider>
  );
}
