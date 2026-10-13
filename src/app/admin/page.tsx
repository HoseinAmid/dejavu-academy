"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Eye,
  Pencil,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  author: string;
  published: boolean;
  readingTime: number;
  createdAt: string;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/posts");
      const data = await res.json();
      console.log("Posts API Response:", data); // Check what this prints in your browser console (F12)

      if (res.ok) {
        // Handles both [post1, post2] and { posts: [post1, post2] }
        const postList = Array.isArray(data)
          ? data
          : data.posts || data.data || [];
        setPosts(postList);
      } else {
        console.error("API error:", data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleDeletePost = async (id: string) => {
    if (!confirm("آیا از حذف این مقاله اطمینان دارید؟")) return;

    try {
      const res = await fetch(`/api/admin/posts/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== id));
      } else {
        alert("خطا در حذف مقاله");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 sm:p-10 space-y-8" dir="rtl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-brand-navy">
            مدیریت مقالات و وبلاگ
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            مشاهده، ویرایش، انتشار و حذف مقالات آموزشی آکادمی دژاوو
          </p>
        </div>

        <Link
          href="/admin/posts/new"
          className="inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md transition hover:bg-brand-navy active:scale-95 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>نوشتن مقاله جدید</span>
        </Link>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400 block mb-1">
            کل مقالات
          </span>
          <span className="text-2xl font-black text-brand-navy">
            {posts.length}
          </span>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-xs">
          <span className="text-xs font-bold text-emerald-800 block mb-1">
            منتشر شده
          </span>
          <span className="text-2xl font-black text-emerald-700">
            {posts.filter((p) => p.published).length}
          </span>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 shadow-xs">
          <span className="text-xs font-bold text-amber-800 block mb-1">
            پیش‌نویس
          </span>
          <span className="text-2xl font-black text-amber-900">
            {posts.filter((p) => !p.published).length}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs sm:text-sm">
            <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold">
              <tr>
                <th className="p-4">عنوان مقاله</th>
                <th className="p-4">نویسنده</th>
                <th className="p-4">زمان مطالعه</th>
                <th className="p-4">وضعیت انتشار</th>
                <th className="p-4">تاریخ ثبت</th>
                <th className="p-4 text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50/50 transition">
                  <td className="p-4">
                    <span className="font-extrabold text-brand-navy block">
                      {post.title}
                    </span>
                    <span
                      className="text-[10px] text-slate-400 font-mono block mt-0.5"
                      dir="ltr"
                    >
                      /{post.slug}
                    </span>
                  </td>

                  <td className="p-4 text-slate-600 font-medium">
                    {post.author || "تیم آموزشی دژاوو"}
                  </td>

                  <td className="p-4 text-slate-600 font-medium">
                    {post.readingTime} دقیقه
                  </td>

                  <td className="p-4">
                    {post.published ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                        <CheckCircle className="h-3 w-3" />
                        <span>منتشر شده</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 border border-amber-200">
                        <XCircle className="h-3 w-3" />
                        <span>پیش‌نویس</span>
                      </span>
                    )}
                  </td>

                  <td className="p-4 text-slate-400 text-xs font-sans">
                    {new Date(post.createdAt).toLocaleDateString("fa-IR")}
                  </td>

                  {/* Actions: View, Edit, Delete */}
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      {/* View on site */}
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-brand-blue transition cursor-pointer"
                        title="مشاهده مقاله در سایت"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>

                      {/* Edit post */}
                      <Link
                        href={`/admin/posts/${post.id}`}
                        className="rounded-xl p-2 text-slate-400 hover:bg-blue-50 hover:text-brand-blue transition cursor-pointer"
                        title="ویرایش مقاله"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>

                      {/* Delete post */}
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="rounded-xl p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                        title="حذف مقاله"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {posts.length === 0 && !loading && (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-slate-400">
                    هنوز مقاله‌ای ثبت نشده است. روی «نوشتن مقاله جدید» کلیک کنید.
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