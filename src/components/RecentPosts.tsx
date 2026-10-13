import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, BookOpen, Clock, Calendar, Sparkles } from "lucide-react";
import { connection } from "next/server";

export default async function RecentPosts() {
  // Signals Next.js cacheComponents that this component accesses dynamic runtime data
  await connection();

  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });

  if (posts.length === 0) return null;

  return (
    <section id="blog" className="py-20 bg-slate-50/70 border-y border-slate-200/80" dir="rtl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Section Header Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div className="space-y-2 text-right">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-bold text-brand-blue shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" />
              مجله آموزشی و نکات یادگیری
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-navy">
              جدیدترین مقالات آکادمی دژاوو
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              راهنماهای کاربردی، اشتباهات متداول اسپیکینگ و استراتژی‌های آزمون آیلتس
            </p>
          </div>

          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-2xl bg-white border border-slate-200/90 px-5 py-2.5 text-xs sm:text-sm font-bold text-brand-navy shadow-2xs transition-all duration-300 hover:border-brand-blue hover:text-brand-blue hover:shadow-xs active:scale-95 shrink-0"
          >
            <span>مشاهده آرشیو مقالات</span>
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* Magazine-Grade 3-Column Grid */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1.5 hover:border-slate-300"
            >
              {/* Image Container with Floating Meta Badge */}
              <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 block">
                <img
                  src={post.coverImage || "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80"}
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

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 text-right space-y-4">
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
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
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

      </div>
    </section>
  );
}