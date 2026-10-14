"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Users,
  FileText,
  ExternalLink,
  LogOut,
  GraduationCap,
} from "lucide-react";

function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  // If user is on the login page, hide the sidebar
  if (pathname === "/admin/login") {
    return null;
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  };

  const navItems = [
    {
      title: "درخواست‌های تعیین سطح",
      href: "/admin/leads",
      icon: Users,
    },
    {
      title: "پیشخوان و مقالات",
      href: "/admin",
      icon: FileText,
    },
  ];

  return (
    <aside className="w-64 shrink-0 bg-brand-navy text-white flex flex-col justify-between border-l border-slate-800 min-h-screen p-4 sticky top-0 h-screen select-none">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-3 border-b border-white/10">
          <div className="h-10 w-10 rounded-2xl bg-brand-blue flex items-center justify-center text-white shadow-md">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <span className="text-sm font-black block text-white">
              پنل مدیریت دژاوو
            </span>
            <span className="text-[10px] text-slate-400 font-semibold block">
              مدیریت آموزشی
            </span>
          </div>
        </div>

        {/* Navigation Links (Leads first) */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-brand-blue text-white shadow-md shadow-brand-blue/30"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Options */}
      <div className="space-y-2 border-t border-white/10 pt-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:bg-white/5 hover:text-white transition"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="h-3.5 w-3.5" />
            <span>مشاهده وب‌سایت</span>
          </span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-red-400 hover:bg-red-500/10 transition cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>خروج از حساب</span>
        </button>
      </div>
    </aside>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex" dir="rtl">
      {/* Wrapped in Suspense to isolate usePathname during Next.js prerendering */}
      <Suspense fallback={null}>
        <AdminSidebar />
      </Suspense>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto min-h-screen">
        {children}
      </main>
    </div>
  );
}