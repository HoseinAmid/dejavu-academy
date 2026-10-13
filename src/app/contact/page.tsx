import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Phone,
  Mail,
  Send,
  Briefcase,
  CheckCircle2,
  Clock,
  Sparkles,
  Award,
  BookOpen,
  ArrowLeft,
  AlertCircle,
  Users2,
  MessageCircle,
} from "lucide-react";

export const metadata = {
  title: "تماس با ما و همکاری با اساتید | آکادمی زبان دژاوو",
  description:
    "راه‌های ارتباطی با پشتیبانی آکادمی دژاوو و شرایط استخدام و همکاری با مدرسین زبان انگلیسی.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50/60 text-slate-800">
      <Navbar />

      {/* 1. Support Hero Section */}
      <section className="bg-white border-b border-slate-200/80 pt-12 pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 md:grid-cols-12">
            
            {/* Visual Column with Conversational Chat Bubble */}
            <div className="md:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-sm aspect-4/3 sm:aspect-square overflow-hidden rounded-3xl border-4 border-slate-100 shadow-xl shadow-slate-200/60 bg-gradient-to-tr from-amber-100/60 via-slate-100 to-blue-50">
                <img
                  src="/contact.jpg"
                  alt="پشتیبانی آکادمی دژاوو"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Speech Bubble Overlay */}
              <div className="absolute top-4 -right-2 sm:-right-4 rounded-2xl bg-white px-4 py-2.5 shadow-lg border border-slate-100 flex items-center gap-2 animate-bounce [animation-duration:5s]">
                <div className="text-right">
                  <span className="block text-xs font-bold text-slate-400">سلام!</span>
                  <span className="block text-xs sm:text-sm font-extrabold text-brand-navy">
                    چطور می‌تونم کمکتون کنم؟
                  </span>
                </div>
              </div>
            </div>

            {/* Support Information & Action Buttons */}
            <div className="md:col-span-7 space-y-6 text-right">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-bold text-brand-blue">
                  <MessageCircle className="h-3.5 w-3.5" />
                  پشتیبانی و ارتباط مستقیم
                </span>
                <h1 className="text-2xl sm:text-4xl font-black text-brand-navy">
                  ارتباط با آکادمی دژاوو
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify max-w-xl">
                  در دژاوو همیشه مشتاق شنیدن صدای شما هستیم! هر سوال، نظر یا پیشنهادی دارید، خوشحال می‌شویم از طریق راه‌های زیر با ما در میان بگذارید. همکاران ما در بخش پشتیبانی همواره پاسخگوی شما خواهند بود.
                </p>
              </div>

              {/* Working Hours & Info */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 space-y-2.5 max-w-lg">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500 font-medium">ساعات پاسخگویی:</span>
                  <span className="font-extrabold text-brand-navy">شنبه تا پنجشنبه: ۹:۰۰ الی ۲۱:۰۰</span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-500 font-medium">پشتیبانی تلگرام:</span>
                  <span className="font-mono font-bold text-brand-blue" dir="ltr">@Academy_Admiin</span>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://t.me/Academy_Admiin"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-[#229ED9] px-6 py-3.5 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-sky-400/25 transition-all duration-300 hover:bg-[#1b86b9] active:scale-95"
                >
                  <Send className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  <span>پشتیبانی تلگرام</span>
                </a>

                <a
                  href="tel:02188000000"
                  className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 text-xs sm:text-sm font-extrabold text-brand-navy shadow-md shadow-amber-300/30 transition-all duration-300 hover:bg-amber-500 active:scale-95"
                >
                  <Phone className="h-4 w-4" />
                  <span>تماس تلفنی</span>
                </a>
              </div>
            </div>

          </div>

          {/* Social Media Bars */}
          <div className="mt-14 pt-10 border-t border-slate-100">
            <div className="text-center mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-brand-navy">
                شبکه‌های اجتماعی دژاوو
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                برای دریافت نکات روزانه آموزش زبان و اخبار دوره‌ها، ما را دنبال کنید
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Telegram Channel Card */}
              <a
                href="https://t.me/dejavulanguageacademy"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-5 rounded-2xl bg-blue-50/80 border border-blue-200/80 transition-all duration-300 hover:bg-blue-100/70 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-[#229ED9] text-white flex items-center justify-center shadow-sm">
                    <Send className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-brand-navy">
                      کانال تلگرام آکادمی دژاوو
                    </h3>
                    <span className="font-mono text-xs text-brand-blue" dir="ltr">
                      @dejavulanguageacademy
                    </span>
                  </div>
                </div>
                <ArrowLeft className="h-5 w-5 text-brand-blue transition-transform group-hover:-translate-x-1" />
              </a>

              {/* Instagram Card */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 transition-all duration-300 hover:bg-amber-100/70 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-500 text-white flex items-center justify-center shadow-sm">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-brand-navy">
                      صفحه اینستاگرام آکادمی دژاوو
                    </h3>
                    <span className="font-mono text-xs text-amber-700" dir="ltr">
                      @dejavu_academy
                    </span>
                  </div>
                </div>
                <ArrowLeft className="h-5 w-5 text-brand-orange transition-transform group-hover:-translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Teacher Recruitment & Partnership Section */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl bg-slate-100/60 p-6 sm:p-10 text-right space-y-7">
            
            {/* Header & Quote */}
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200/70 px-3.5 py-1 text-xs font-bold text-amber-900">
                <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
                فرصت شغلی و پیوستن به تیم مدرسین
              </span>

              <h2 className="text-xl sm:text-2xl font-black text-brand-navy">
                همکاری با مدرس زبان انگلیسی در آکادمی دژاوو
              </h2>

              <p className="text-[14.5px] sm:text-[15.5px] text-slate-600 leading-relaxed text-justify">
                ما در دژاوو باور داریم تدریس یعنی الهام‌بخشیدن؛ یعنی لمس زندگی دیگران از راه آموزش. به همین دلیل، دنبال مدرسینی هستیم که آموزش را فقط یک شغل نمی‌دانند، بلکه فرصتی برای تأثیر، رشد و معنا بخشیدن می‌دانند و به تدریس به‌عنوان یک مسیر بلندمدت نگاه می‌کنند.
              </p>
            </div>

            {/* Seamless 2-Column Specs Grid */}
            <div className="grid gap-8 md:grid-cols-2 pt-2 border-t border-slate-200/60">
              
              {/* Column 1: Conditions & Perks */}
              <div className="space-y-5">
                {/* شرایط کار */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[15.5px] sm:text-[16.5px] font-extrabold text-brand-navy">
                    <Clock className="h-4.5 w-4.5 text-brand-orange shrink-0" />
                    <span>شرایط کار</span>
                  </div>
                  <div className="space-y-1.5 text-[14px] sm:text-[14.5px] text-slate-600 pr-5">
                    <p><span className="font-bold text-slate-700">نوع همکاری:</span> پاره‌وقت</p>
                    <p><span className="font-bold text-slate-700">محل کار:</span> کاملاً آنلاین (از هر کجای جهان)</p>
                    <p className="leading-relaxed"><span className="font-bold text-slate-700">ساعت کاری:</span> انعطاف‌پذیر (حداقل ۳ ساعت تدریس در هفته، با امکان افزایش در صورت تمایل مدرس)</p>
                  </div>
                </div>

                {/* حقوق و مزایا */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[15.5px] sm:text-[16.5px] font-extrabold text-brand-navy">
                    <Award className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                    <span>حقوق و مزایا</span>
                  </div>
                  <ul className="space-y-1.5 text-[14px] sm:text-[14.5px] text-slate-600 pr-5">
                    {[
                      "شرکت کاملاً رایگان در دوره‌ی TTC آکادمی",
                      "حضور در کارگاه‌های پیشرفت حرفه‌ای مدرسین",
                      "دریافت بازخورد مداوم و ارزیابی دقیق عملکرد",
                      "حقوق بالاتر از میانگین مؤسسات تهران",
                      "امکان ارتقای شغلی و دریافت پاداش عملکرد",
                    ].map((perk, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column 2: Responsibilities & Requirements */}
              <div className="space-y-5">
                {/* وظایف و انتظارات */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[15.5px] sm:text-[16.5px] font-extrabold text-brand-navy">
                    <Briefcase className="h-4.5 w-4.5 text-brand-blue shrink-0" />
                    <span>وظایف و انتظارات</span>
                  </div>
                  <ul className="space-y-1.5 text-[14px] sm:text-[14.5px] text-slate-600 pr-5">
                    {[
                      "تدریس زبان انگلیسی به بزرگسالان در سطوح مختلف",
                      "طراحی و اجرای فعالیت‌های آموزشی تعاملی",
                      "ارسال گزارش‌های منظم پیشرفت زبان‌آموزان به سرپرست آموزش",
                      "شرکت منظم در جلسات توجیهی و کارگاه‌ها",
                      "هماهنگی با بخش‌های مختلف آکادمی (روابط عمومی، پشتیبان تکالیف و...)",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-xs font-bold text-brand-blue mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* شرایط لازم */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[15.5px] sm:text-[16.5px] font-extrabold text-brand-navy">
                    <BookOpen className="h-4.5 w-4.5 text-indigo-600 shrink-0" />
                    <span>شرایط لازم</span>
                  </div>
                  <ul className="space-y-1.5 text-[14px] sm:text-[14.5px] text-slate-600 pr-5">
                    {[
                      "سطح زبان انگلیسی حداقل B2",
                      "حداقل یک سال سابقه تدریس",
                      "آشنایی با متدهای روز تدریس زبان انگلیسی",
                      "توانایی کار با نرم‌افزارهایی مثل PowerPoint یا Canva",
                      "علاقه‌مند به یادگیری و رشد حرفه‌ای",
                      "نظم، مسئولیت‌پذیری بالا و مهارت‌های ارتباطی قوی",
                    ].map((req, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Email Contact Action */}
            <div className="pt-5 border-t border-slate-200/60 space-y-3.5">
              <div className="space-y-1">
                <h3 className="text-[14.5px] sm:text-[15.5px] font-extrabold text-brand-navy">
                  نحوه ارسال رزومه و درخواست همکاری
                </h3>
                <p className="text-[13.5px] sm:text-[14px] text-slate-600 leading-relaxed">
                  رزومه و کاور لتر خود را (به زبان انگلیسی یا فارسی) به آدرس ایمیل زیر ارسال نمایید:
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl bg-white p-3.5 shadow-xs">
                <span className="font-mono text-[14px] sm:text-[15px] font-extrabold text-brand-navy select-all" dir="ltr">
                  DejaVu.Language.Academy@gmail.com
                </span>
                <a
                  href="mailto:DejaVu.Language.Academy@gmail.com?subject=Teacher%20Application%20-%20DejaVu%20Academy"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl bg-brand-blue px-5 py-2.5 text-[13px] sm:text-[14px] font-bold text-white transition hover:bg-brand-orange hover:text-brand-navy active:scale-95"
                >
                  <span>ارسال مستقیم ایمیل</span>
                  <Send className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Caveats */}
              <div className="space-y-1.5 pt-1 text-[12.5px] sm:text-[13px] text-amber-950 font-medium">
                <p className="flex items-start gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>تنها درخواست‌هایی که از طریق ایمیل ارسال می‌شوند بررسی خواهند شد و پیام‌ها در شبکه‌های اجتماعی بررسی نمی‌شوند.</span>
                </p>
                <p className="flex items-start gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                  <span>اگر پیش‌تر برای همکاری ایمیل ارسال کرده‌اید، لطفاً همان ایمیل را دوباره ارسال کنید تا مطمئن شویم درخواست شما همچنان برقرار است.</span>
                </p>
              </div>

              {/* Closing note */}
              <p className="text-[13.5px] sm:text-[14.5px] font-extrabold text-brand-navy pt-1 text-center sm:text-right">
                مشتاقیم شما را در خانواده‌ی دژاوو ببینیم! برای ارسال رزومه تردید نکنید؛ شاید اینجا آغازِ مسیری تازه باشد. 🌱
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}