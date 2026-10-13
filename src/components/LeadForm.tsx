"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Sparkles, Loader2 } from "lucide-react";

export const COURSE_OPTIONS = [
  "دوره اسپیکینگ و زبان عمومی دژاوو",
  "دوره تخصصی آیلتس دژاوو",
  "دوره تخصصی انگلیسی کسب و کار دژاوو",
  "دوره خصوصی دژاوو",
  "دوره اسپیک یار دژاوو",
  "کمپ تابستانه تربیت‌ مدرس دژاوو",
] as const;

// Maps incoming URL query parameters (e.g. /register?course=ielts) to the exact Persian label
const COURSE_SLUG_MAP: Record<string, string> = {
  ielts: "دوره تخصصی آیلتس دژاوو",
  general: "دوره اسپیکینگ و زبان عمومی دژاوو",
  speaking: "دوره اسپیکینگ و زبان عمومی دژاوو",
  business: "دوره تخصصی انگلیسی کسب و کار دژاوو",
  private: "دوره خصوصی دژاوو",
  speakyar: "دوره اسپیک یار دژاوو",
  ttc: "کمپ تابستانه تربیت‌ مدرس دژاوو",
};

interface LeadFormProps {
  initialCourse?: string;
}

export default function LeadForm({ initialCourse = "" }: LeadFormProps) {
  // Resolve either the mapped slug or the initial course string
  const resolvedInitialCourse =
    COURSE_SLUG_MAP[initialCourse.toLowerCase()] ||
    (COURSE_OPTIONS.includes(initialCourse as any) ? initialCourse : COURSE_OPTIONS[0]);

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    telegramId: "",
    course: resolvedInitialCourse,
    notes: "",
    discountCode: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const cleanPhone = formData.phoneNumber.trim();
    if (!/^09\d{9}$/.test(cleanPhone)) {
      setStatus("error");
      setErrorMsg("شماره موبایل باید ۱۱ رقم بوده و با ۰۹ آغاز شود (مثال: 09123456789)");
      return;
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phoneNumber: cleanPhone,
          telegramId: formData.telegramId.trim(),
          course: formData.course,
          notes: formData.notes.trim() || null,
          discountCode: formData.discountCode.trim() || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.errors?.[0]?.message ||
            data.message ||
            data.error ||
            "خطایی در ثبت اطلاعات رخ داد. لطفاً مجدداً بررسی کنید."
        );
      }

      setStatus("success");
      setFormData({
        fullName: "",
        phoneNumber: "",
        telegramId: "",
        course: resolvedInitialCourse,
        notes: "",
        discountCode: "",
      });
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message || "خطایی در برقراری ارتباط با سرور رخ داد");
    }
  };

  return (
    <div id="register" className="mx-auto max-w-xl px-4 sm:px-6" dir="rtl">
      {/* Header section */}
      <div className="text-center mb-8 space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-brand-orange border border-amber-200">
          <Sparkles className="h-3.5 w-3.5" />
          مشاوره و تعیین سطح تخصصی
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-brand-navy">
          مشاوره ثبت نام آکادمی دژاوو
        </h2>
        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
          برای مشاوره‌ی رایگان و شروع یادگیری فقط کافیه اسم و شمارت رو توی این فرم بنویسی تا تیم مشاوره‌مون باهات تماس بگیره! 📞
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        {status === "success" && (
          <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-800 border border-emerald-200 animate-in fade-in">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
            <p className="text-xs sm:text-sm font-semibold">
              درخواست شما با موفقیت ثبت شد! کارشناسان آموزشی به زودی با شما تماس خواهند گرفت.
            </p>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-red-800 border border-red-200 animate-in fade-in">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
            <p className="text-xs sm:text-sm font-semibold">{errorMsg}</p>
          </div>
        )}

        {/* 1. Full Name */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
            نام و نام خانوادگی خود را وارد نمایید. <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="مثال: علی رضایی"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        {/* 2. Phone Number */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
            شماره موبایل خود را وارد نمایید. <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            dir="ltr"
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="09123456789"
            className="w-full text-right rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 font-mono"
          />
        </div>

        {/* 3. Telegram ID */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
            لطفاً آی دی تلگرام خود را وارد نمایید. <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            dir="ltr"
            value={formData.telegramId}
            onChange={(e) => setFormData({ ...formData, telegramId: e.target.value })}
            placeholder="@username"
            className="w-full text-left rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 font-mono"
          />
        </div>

        {/* 4. Course Dropdown */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
            متقاضی دریافت مشاوره برای کدام دوره هستید؟ <span className="text-red-500">*</span>
          </label>
          <select
            required
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 cursor-pointer"
          >
            <option value="">انتخاب کنید</option>
            {COURSE_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* 5. Notes (Read-only on Admin) */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
            اگر نکته‌ای هست که مشاور مجموعه نیاز هست پیش از تماس با شما از آن مطلع باشند، آن را در این بخش بنویسید.
          </label>
          <textarea
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="سطح تخمینی، ساعات مناسب جهت تماس یا هر توضیح دیگر..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        {/* 6. Discount Code */}
        <div>
          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
            در صورتی که کد تخفیف دارید، آن را وارد نمائید.
          </label>
          <input
            type="text"
            dir="ltr"
            value={formData.discountCode}
            onChange={(e) => setFormData({ ...formData, discountCode: e.target.value })}
            placeholder="کد تخفیف (اختیاری)"
            className="w-full text-right rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange py-3.5 text-sm font-bold text-white shadow-sm hover:opacity-90 active:scale-95 disabled:opacity-50 transition cursor-pointer"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>در حال ارسال اطلاعات...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>تایید و ثبت نهایی</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}