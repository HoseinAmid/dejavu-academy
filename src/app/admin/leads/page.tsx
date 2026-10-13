"use client";

import { useState, useEffect } from "react";
import {
  Clock,
  Trash2,
  Send,
  Phone,
  Tag,
  BookOpen,
  Search,
  UserCheck,
  Users,
  MessageSquareQuote,
  Download,
} from "lucide-react";

type LeadStatus = "NEW" | "CONTACTED" | "ENROLLED";

interface Lead {
  id: string;
  fullName: string;
  phoneNumber: string;
  telegramId: string;
  course: string;
  notes: string | null;
  discountCode: string | null;
  status: LeadStatus;
  createdAt: string;
}

const STATUS_CONFIG: Record<
  LeadStatus,
  { label: string; bg: string; text: string }
> = {
  NEW: {
    label: "در انتظار تماس",
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-800",
  },
  CONTACTED: {
    label: "تماس گرفته شد",
    bg: "bg-blue-50 border-blue-200",
    text: "text-brand-blue",
  },
  ENROLLED: {
    label: "ثبت‌نام نهایی",
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-800",
  },
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"ALL" | LeadStatus>("ALL");

  const loadLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/leads");
      if (res.ok) {
        const data = await res.json();
        setLeads(data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleStatusChange = async (id: string, newStatus: LeadStatus) => {
    const res = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    });

    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("آیا از حذف این متقاضی اطمینان دارید؟")) return;
    const res = await fetch(`/api/admin/leads?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
    }
  };

  // Metrics calculation
  const totalCount = leads.length;
  const newCount = leads.filter((l) => l.status === "NEW").length;
  const contactedCount = leads.filter((l) => l.status === "CONTACTED").length;
  const enrolledCount = leads.filter((l) => l.status === "ENROLLED").length;
  const conversionRate = totalCount
    ? Math.round((enrolledCount / totalCount) * 100)
    : 0;

  // Search & Status filtering
  const filtered = leads.filter((l) => {
    const matchesFilter = filter === "ALL" || l.status === filter;
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      l.fullName.toLowerCase().includes(q) ||
      l.phoneNumber.includes(q) ||
      l.telegramId.toLowerCase().includes(q) ||
      (l.discountCode && l.discountCode.toLowerCase().includes(q)) ||
      (l.notes && l.notes.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  // Export to Excel-compatible UTF-8 CSV
  const exportToCSV = () => {
    if (filtered.length === 0) {
      alert("هیچ داده‌ای برای خروجی گرفتن وجود ندارد.");
      return;
    }

    const headers = [
      "نام و نام خانوادگی",
      "شماره موبایل",
      "آیدی تلگرام",
      "دوره انتخابی",
      "وضعیت",
      "کد تخفیف",
      "توضیحات زبان‌آموز",
      "تاریخ ثبت",
    ];

    const rows = filtered.map((l) => [
      `"${l.fullName.replace(/"/g, '""')}"`,
      `"${l.phoneNumber}"`,
      `"${l.telegramId}"`,
      `"${l.course.replace(/"/g, '""')}"`,
      `"${STATUS_CONFIG[l.status]?.label || l.status}"`,
      `"${l.discountCode || ""}"`,
      `"${(l.notes || "").replace(/"/g, '""').replace(/\n/g, " ")}"`,
      `"${new Date(l.createdAt).toLocaleDateString("fa-IR")}"`,
    ]);

    // Prepend UTF-8 BOM (\uFEFF) to guarantee correct Persian rendering in Excel
    const csvContent =
      "\uFEFF" +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `dejavu-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 sm:p-10 space-y-8" dir="rtl">
      {/* 1. Header & CSV Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-navy">
            درخواست‌های تعیین سطح و جذب (Leads)
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            پیگیری مرحله به مرحله متقاضیان: بررسی اطلاعات تماس و پیام ثبت‌شده توسط زبان‌آموز
          </p>
        </div>

        {/* CSV Export Button */}
        <button
          onClick={exportToCSV}
          className="inline-flex items-center gap-2 rounded-2xl bg-white border border-slate-200 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-300 transition active:scale-95 cursor-pointer self-start sm:self-auto"
          title="دانلود فایل خروجی مناسب نرم‌افزار اکسل"
        >
          <Download className="h-4 w-4 text-brand-blue" />
          <span>خروجی اکسل (CSV)</span>
        </button>
      </div>

      {/* 2. Top Summary Stat Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold">کل متقاضیان</span>
            <Users className="h-4 w-4" />
          </div>
          <span className="text-2xl font-black text-brand-navy">{totalCount}</span>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between text-amber-800 mb-2">
            <span className="text-xs font-bold">در انتظار تماس</span>
            <Clock className="h-4 w-4 text-brand-orange" />
          </div>
          <span className="text-2xl font-black text-amber-900">{newCount}</span>
        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between text-blue-800 mb-2">
            <span className="text-xs font-bold">تماس گرفته شد</span>
            <Phone className="h-4 w-4 text-brand-blue" />
          </div>
          <span className="text-2xl font-black text-brand-blue">{contactedCount}</span>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <div className="flex items-center justify-between text-emerald-800 mb-2">
            <span className="text-xs font-bold">ثبت‌نام قطعی ({conversionRate}٪)</span>
            <UserCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-emerald-700">{enrolledCount}</span>
        </div>
      </div>

      {/* 3. Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute right-3.5 top-3.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="جستجو در نام، شماره، پیام یا تلگرام..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pr-10 pl-4 text-xs sm:text-sm focus:border-brand-blue focus:outline-none shadow-xs"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl self-start sm:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setFilter("ALL")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              filter === "ALL" ? "bg-white text-brand-navy shadow-xs" : "text-slate-500"
            }`}
          >
            همه ({totalCount})
          </button>
          <button
            onClick={() => setFilter("NEW")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              filter === "NEW" ? "bg-amber-100 text-amber-900 shadow-xs" : "text-slate-500"
            }`}
          >
            در انتظار تماس ({newCount})
          </button>
          <button
            onClick={() => setFilter("CONTACTED")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              filter === "CONTACTED" ? "bg-blue-100 text-blue-900 shadow-xs" : "text-slate-500"
            }`}
          >
            تماس گرفته شد ({contactedCount})
          </button>
          <button
            onClick={() => setFilter("ENROLLED")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
              filter === "ENROLLED" ? "bg-emerald-100 text-emerald-900 shadow-xs" : "text-slate-500"
            }`}
          >
            ثبت‌نام شده ({enrolledCount})
          </button>
        </div>
      </div>

      {/* 4. Leads Table */}
      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold">
              <tr>
                <th className="p-4">زبان‌آموز</th>
                <th className="p-4">شماره موبایل</th>
                <th className="p-4">آیدی تلگرام</th>
                <th className="p-4">دوره درخواستی</th>
                <th className="p-4 min-w-[150px]">وضعیت پرونده</th>
                <th className="p-4 min-w-[260px]">توضیحات زبان‌آموز</th>
                <th className="p-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((lead) => {
                const cleanTelegram = lead.telegramId
                  ? lead.telegramId.replace("@", "")
                  : null;
                const statusInfo =
                  STATUS_CONFIG[lead.status] || STATUS_CONFIG.NEW;

                return (
                  <tr key={lead.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <span className="font-extrabold text-brand-navy block">
                        {lead.fullName}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">
                        {new Date(lead.createdAt).toLocaleDateString("fa-IR")}
                      </span>
                      {lead.discountCode && (
                        <span className="inline-flex items-center gap-1 mt-1 rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 border border-amber-200">
                          <Tag className="h-2.5 w-2.5" />
                          کد: {lead.discountCode}
                        </span>
                      )}
                    </td>

                    <td className="p-4">
                      <a
                        href={`tel:${lead.phoneNumber}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-700 hover:text-brand-blue"
                        dir="ltr"
                      >
                        <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span>{lead.phoneNumber}</span>
                      </a>
                    </td>

                    <td className="p-4">
                      {cleanTelegram ? (
                        <a
                          href={`https://t.me/${cleanTelegram}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#229ED9] hover:underline"
                          dir="ltr"
                        >
                          <Send className="h-3.5 w-3.5 shrink-0" />
                          <span>@{cleanTelegram}</span>
                        </a>
                      ) : (
                        <span className="text-slate-400 text-xs">—</span>
                      )}
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                        <BookOpen className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                        <span>{lead.course}</span>
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="relative inline-block">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            handleStatusChange(lead.id, e.target.value as LeadStatus)
                          }
                          className={`rounded-xl border px-3 py-1.5 text-xs font-extrabold cursor-pointer focus:outline-none transition ${statusInfo.bg} ${statusInfo.text}`}
                        >
                          <option value="NEW">⏳ در انتظار تماس</option>
                          <option value="CONTACTED">📞 تماس گرفته شد</option>
                          <option value="ENROLLED">✅ ثبت‌نام نهایی</option>
                        </select>
                      </div>
                    </td>

                    <td className="p-4">
                      {lead.notes ? (
                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-xs text-slate-700 leading-relaxed max-w-sm">
                          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 mb-1">
                            <MessageSquareQuote className="h-3 w-3 text-brand-blue" />
                            <span>پیام متقاضی هنگام ثبت‌نام:</span>
                          </div>
                          <p className="font-medium text-justify">{lead.notes}</p>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs italic">
                          توضیحاتی ثبت نشده است
                        </span>
                      )}
                    </td>

                    <td className="p-4 text-center">
                      <button
                        onClick={() => handleDelete(lead.id)}
                        className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                        title="حذف متقاضی"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-slate-400">
                    هیچ درخواستی با این مشخصات یافت نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}