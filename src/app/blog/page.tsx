import { Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { prisma } from "@/lib/prisma";
import { Clock, Calendar, ArrowLeft, BookOpen, Loader2 } from "lucide-react";

async function BlogList() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  if (posts.length === 0) {
    return (
      <div className="py-20 text-center text-sm font-medium text-slate-400">
        هنوز مقاله‌ای منتشر نشده است.
      </div>
    );
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <article
          key={post.id}
          className="group flex flex-col h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1.5 hover:border-slate-300"
        >
          <Link
            href={`/blog/${post.slug}`}
            className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 block"
          >
            <img
              src={
                post.coverImage ||
                "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80"
              }
              alt={post.title}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            {post.readingTime && (
              <div className="absolute top-3 left-3 flex items-center gap-1 rounded-xl bg-brand-navy/80 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-md">
                <Clock className="h-3 w-3 text-amber-400" />
                <span>{post.readingTime} دقیقه مطالعه</span>
              </div>
            )}
          </Link>

          <div className="flex flex-1 flex-col justify-between p-6 text-right space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="h-3 w-3" />
                  {new Date(post.createdAt).toLocaleDateString("fa-IR")}
                </span>
                <span>•</span>
                <span className="text-brand-blue font-bold">آموزش زبان</span>
              </div>

              <h3 className="text-base sm:text-lg font-black text-brand-navy leading-snug line-clamp-2 transition-colors duration-200 group-hover:text-brand-blue">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>

              <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed line-clamp-3 text-justify">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
              <span className="text-[11px] font-bold text-slate-400 truncate max-w-[150px]">
                {post.author || "تیم آموزشی دژاوو"}
              </span>

              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1 text-xs font-black text-brand-blue transition-colors group-hover:text-brand-orange"
              >
                <span>مطالعه مقاله</span>
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-slate-50/70" dir="rtl">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-xs font-bold text-brand-blue">
            <BookOpen className="h-3.5 w-3.5" />
            مجله آموزشی دژاوو
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
            وبلاگ و مقالات آموزشی
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            راهنماهای جامع یادگیری زبان، تکنیک‌های آزمون آیلتس و اصطلاحات روزمره
          </p>
        </div>

        {/* Suspense boundary enables instant page delivery */}
        <Suspense
          fallback={
            <div className="flex justify-center items-center py-24 gap-2 text-slate-400">
              <Loader2 className="h-5 w-5 animate-spin text-brand-blue" />
              <span className="text-xs font-bold">در حال بارگذاری مقالات...</span>
            </div>
          }
        >
          <BlogList />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}