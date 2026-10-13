import Link from "next/link";
import { Clock, CheckCircle2, ArrowLeft } from "lucide-react";

interface CourseItem {
  id: string;
  formOption: string;
  title: string;
  category: string;
  thumbnail: string;
  description: string;
  duration: string;
  features: string[];
}

const courses: CourseItem[] = [
  {
    id: "ielts-intensive",
    formOption: "دوره تخصصی آیلتس دژاوو",
    title: "دوره جامع آیلتس دژاوو (IELTS)",
    category: "آزمون بین‌المللی",
    thumbnail: "/temp thumbnail/temp.jpg",
    description: "آمادگی تخصصی برای متقاضیان مهاجرت با تمرکز بر شبیه‌سازی ماک تست و رفع اشکال عمیق رایتینگ و اسپیکینگ.",
    duration: "۴ الی ۶ ماه",
    features: ["تسک ۱ و ۲ رایتینگ", "ماک تست ادواری"],
  },
  {
    id: "general-english",
    formOption: "دوره اسپیکینگ و زبان عمومی دژاوو",
    title: "دوره اسپیکینگ و زبان عمومی دژاوو",
    category: "ترمیک و کاربردی",
    thumbnail: "/temp thumbnail/temp.jpg",
    description: "یادگیری ساختاریافته دستور زبان و مکالمه روان با متدهای نوین بدون نیاز به حفظیات فرسایشی.",
    duration: "دوره‌های ۲ ماهه",
    features: ["تقویت شنیدار و گفتار", "مکالمه تعاملی"],
  },
  {
    id: "business-english",
    formOption: "دوره تخصصی انگلیسی کسب و کار دژاوو",
    title: "دوره انگلیسی کسب و کار دژاوو",
    category: "تخصصی و شغلی",
    thumbnail: "/temp thumbnail/temp.jpg",
    description: "ویژه مدیران، کارشناسان و فریلنسرهایی که با شرکت‌ها و کارفرمایان بین‌المللی در ارتباط هستند.",
    duration: "۸ هفته فشرده",
    features: ["نگارش ایمیل تجاری", "مذاکره و پرزنتیشن"],
  },
];

export default function Courses() {
  return (
    <section id="courses" className="pt-12 pb-16 bg-slate-50/60 border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        
        {/* Balanced Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-100/80 px-3.5 py-1 text-xs font-bold text-brand-blue shadow-xs">
              برنامه‌های آموزشی
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy leading-tight">
            دوره‌های پرطرفدار آکادمی دژاوو
          </h2>

          <p className="text-slate-500 text-xs sm:text-sm font-medium">
            مسیر یادگیری شما پس از تعیین سطح دقیق مشخص می‌شود.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              {/* Thumbnail Banner */}
              <div>
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-100 shadow-inner">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  {/* Category Pill Tag */}
                  <span className="absolute top-3 right-3 rounded-lg bg-brand-navy/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                    {course.category}
                  </span>
                </div>

                {/* Content Details */}
                <div className="pt-4 pb-2 px-1 space-y-2.5">
                  <h3 className="text-base sm:text-lg font-extrabold text-brand-navy leading-snug">
                    {course.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
                    {course.description}
                  </p>

                  {/* Compact Feature Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                      <Clock className="h-3 w-3 text-brand-orange" />
                      {course.duration}
                    </span>
                    {course.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-semibold text-brand-blue"
                      >
                        <CheckCircle2 className="h-3 w-3 text-brand-blue" />
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card CTA */}
              <div className="pt-4 px-1">
                <Link
                  href={`/register?course=${encodeURIComponent(course.formOption)}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-blue/20 bg-blue-50/40 py-2.5 text-xs sm:text-sm font-bold text-brand-blue transition hover:bg-brand-blue hover:text-white active:scale-[0.98]"
                >
                  <span>ثبت‌نام و مشاوره</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button (Default Blue -> Hover Orange with Navy text) */}
        <div className="mt-12 text-center">
          <Link
            href="/courses"
            className="group inline-flex items-center gap-2 rounded-2xl bg-brand-blue px-7 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-brand-blue/20 transition-all duration-300 hover:bg-brand-orange hover:text-brand-navy hover:shadow-brand-orange/30 active:scale-95"
          >
            <span>مشاهده تمامی دوره‌ها و جزئیات</span>
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}