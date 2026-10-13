import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Clock, User, Calendar, ArrowRight, PhoneCall, Loader2 } from "lucide-react";
import { Suspense } from "react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function PostContent({ slugPromise }: { slugPromise: Promise<{ slug: string }> }) {
  const { slug } = await slugPromise;
  const decodedSlug = decodeURIComponent(slug);

  const post = await prisma.post.findUnique({
    where: { slug: decodedSlug },
  });

  if (!post || !post.published) {
    notFound();
  }

  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
      {/* Metadata */}
      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 mb-4 pb-4 border-b border-slate-100">
        <span className="flex items-center gap-1.5 text-brand-navy">
          <User className="h-4 w-4 text-brand-blue" />
          {post.author || "تیم آموزشی دژاوو"}
        </span>
        <span>•</span>
        <span className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4 text-slate-400" />
          {new Date(post.createdAt).toLocaleDateString("fa-IR")}
        </span>
        <span>•</span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-brand-orange" />
          زمان مطالعه: {post.readingTime} دقیقه
        </span>
      </div>

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy leading-tight mb-6">
        {post.title}
      </h1>

      {/* Excerpt Lead */}
      {post.excerpt && (
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-justify">
          {post.excerpt}
        </p>
      )}

      {/* Cover Banner */}
      {post.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-inner mb-10 bg-slate-100">
          <img
            src={post.coverImage}
            alt={post.title}
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}

      {/* Body Content */}
      <div className="prose prose-slate max-w-none text-slate-800 text-sm sm:text-base leading-loose space-y-4 whitespace-pre-line text-justify">
        {post.content}
      </div>

      {/* Bottom Lead-In Banner */}
      <div className="mt-14 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-right space-y-1">
          <h3 className="text-base font-extrabold text-brand-navy">
            نیاز به تعیین سطح یا مشاوره آموزشی دارید؟
          </h3>
          <p className="text-xs text-slate-600">
            مشاوران آکادمی دژاوو به صورت رایگان سطح زبانی شما را ارزیابی می‌کنند.
          </p>
        </div>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-orange px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:opacity-90 active:scale-95 shrink-0"
        >
          <PhoneCall className="h-4 w-4" />
          <span>مشاوره و تعیین سطح رایگان</span>
        </Link>
      </div>
    </article>
  );
}

export default function BlogPostPage({ params }: PageProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" dir="rtl">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pt-10 pb-20 sm:px-6">
        {/* Breadcrumb Back Link */}
        <div className="mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-navy transition"
          >
            <ArrowRight className="h-4 w-4" />
            <span>بازگشت به مقالات</span>
          </Link>
        </div>

        {/* Suspense boundary: renders shell immediately without blocking prerender */}
        <Suspense
          fallback={
            <div className="rounded-3xl border border-slate-200 bg-white p-16 text-center shadow-sm">
              <div className="flex flex-col items-center justify-center gap-3 text-slate-400">
                <Loader2 className="h-6 w-6 animate-spin text-brand-blue" />
                <span className="text-xs font-bold">در حال بارگذاری مقاله...</span>
              </div>
            </div>
          }
        >
          <PostContent slugPromise={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}