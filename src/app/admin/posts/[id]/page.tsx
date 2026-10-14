"use client";

import { useState, useEffect, use, Suspense } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Save,
  Image as ImageIcon,
  Clock,
  User,
  Link2,
  FileText,
  AlertCircle,
  Loader2,
} from "lucide-react";

function EditPostForm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    coverImage: "",
    author: "تیم آموزشی دژاوو",
    readingTime: 5,
    published: true,
  });

  // Fetch initial post data
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/admin/posts/${id}`);
        const data = await res.json();
        if (res.ok && data.post) {
          setFormData({
            title: data.post.title || "",
            slug: data.post.slug || "",
            excerpt: data.post.excerpt || "",
            content: data.post.content || "",
            coverImage: data.post.coverImage || "",
            author: data.post.author || "تیم آموزشی دژاوو",
            readingTime: data.post.readingTime || 5,
            published: data.post.published ?? true,
          });
        } else {
          setError(data.error || "خطا در بارگذاری مقاله");
        }
      } catch (err) {
        setError("ارتباط با سرور برقرار نشد");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "خطا در به‌روزرسانی مقاله");
      }

      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center gap-2 text-slate-400" dir="rtl">
        <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
        <span className="text-sm font-bold">در حال دریافت اطلاعات مقاله...</span>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-10 space-y-8" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-brand-blue mb-2 transition"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>بازگشت به لیست مقالات</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-navy">
            ویرایش مقاله
          </h1>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-2xl bg-red-50 p-4 text-xs font-bold text-red-600 border border-red-100 max-w-4xl">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
        {/* Title & Slug */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              عنوان مقاله <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, title: e.target.value }))
              }
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm sm:text-base font-extrabold focus:border-brand-blue focus:bg-white focus:outline-none transition"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
              <Link2 className="h-3.5 w-3.5 text-slate-400" />
              <span>پیوند یکتا (Slug) <span className="text-red-500">*</span></span>
            </label>
            <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden focus-within:border-brand-blue focus-within:bg-white">
              <span className="px-3.5 text-xs font-mono text-slate-400 select-none" dir="ltr">
                /blog/
              </span>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, slug: e.target.value }))
                }
                className="w-full bg-transparent py-3 pl-3 pr-1 text-xs sm:text-sm font-mono focus:outline-none"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {/* Excerpt, Image, Meta */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              خلاصه کوتاه مقاله
            </label>
            <textarea
              rows={2}
              value={formData.excerpt}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, excerpt: e.target.value }))
              }
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs sm:text-sm focus:border-brand-blue focus:bg-white focus:outline-none transition leading-relaxed"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                <span>لینک تصویر کاور</span>
              </label>
              <input
                type="url"
                value={formData.coverImage}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, coverImage: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs focus:border-brand-blue focus:bg-white focus:outline-none font-mono"
                dir="ltr"
              />
            </div>

            <div>
              <label className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                <span>زمان مطالعه (دقیقه)</span>
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={formData.readingTime}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    readingTime: parseInt(e.target.value, 10) || 1,
                  }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs focus:border-brand-blue focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-1 text-xs font-bold text-slate-700 mb-1.5">
                <User className="h-3.5 w-3.5 text-slate-400" />
                <span>نام نویسنده</span>
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, author: e.target.value }))
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs focus:border-brand-blue focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-2">
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5">
            <FileText className="h-3.5 w-3.5 text-slate-400" />
            <span>متن کامل مقاله <span className="text-red-500">*</span></span>
          </label>
          <textarea
            required
            rows={14}
            value={formData.content}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, content: e.target.value }))
            }
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm leading-relaxed focus:border-brand-blue focus:bg-white focus:outline-none transition"
          />
        </div>

        {/* Publish Checkbox & Submit */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={formData.published}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, published: e.target.checked }))
              }
              className="h-4 w-4 rounded text-brand-blue focus:ring-brand-blue"
            />
            <span className="text-xs sm:text-sm font-bold text-slate-700">
              انتشار عمومی (در صورتی که تیک را بردارید به عنوان پیش‌نویس ذخیره می‌شود)
            </span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-blue px-7 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-md transition hover:bg-brand-navy disabled:opacity-50 active:scale-95 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex h-96 items-center justify-center gap-2 text-slate-400" dir="rtl">
          <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
          <span className="text-sm font-bold">در حال بارگذاری ویرایشگر...</span>
        </div>
      }
    >
      <EditPostForm params={params} />
    </Suspense>
  );
}