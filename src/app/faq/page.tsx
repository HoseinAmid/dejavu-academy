"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqList: FAQItem[] = [
  {
    question:
      "چه چیزی باعث می‌شه هزینه‌ای که برای دژاوو پرداخت می‌کنم، ارزشمندتر از یک کلاس زبان معمولی باشه؟",
    answer: `شما در دژاوو صرفاً هزینه یک کلاس زبان معمولی را پرداخت نمی‌کنید؛ بلکه در حال سرمایه‌گذاری روی یک اکوسیستم آموزشی یکپارچه و کامل هستید.

در دژاوو علاوه بر مدرس، یک منتور شخصی دارید که به‌صورت تخصصی برای نظارت و بازخورد به شما آموزش دیده است. منتور در طول ترم در کنار شماست تا روی روند مطالعه، فعالیت‌های خارج از کلاس، میزان پیشرفت و چالش‌های یادگیری‌تان نظارت کند و گزارش مستمر به تیم آموزشی و مدرس ارائه دهد تا یادگیری شما محدود به چند ساعت کلاس در هفته نماند.

همچنین مشاوره آموزشی تخصصی و فردی به‌صورت کاملاً رایگان دریافت می‌کنید. برای هر چالشی که در یادگیری شما اختلال ایجاد کند، در جلسات اختصاصی راهکار مشخص طراحی می‌شود. علاوه بر این، در طول ترم به کارگاه‌ها و وبینارهای تخصصی مانند مهارت‌های مکالمه، رایتینگ آکادمیک و تفکر انتقادی دسترسی کامل دارید که بدون هیچ هزینه اضافی برای زبان‌آموزان برگزار می‌شوند.

تیم پشتیبانی ما ۲۴ ساعته همراه شماست؛ از پیگیری غیبت‌ها گرفته تا برطرف کردن هرگونه چالش فنی. تمام جلسات ضبط‌شده، جزوات و گزارش‌های آموزشی در پنل اختصاصی شما در دسترس قرار دارند تا هر زمان مایل بودید درس‌ها را مرور کنید. در نهایت، با محدود نگه داشتن ظرفیت کلاس‌ها و تفکیک دقیق زبان‌آموزان هم‌سطح، اطمینان حاصل می‌کنیم که فرصت مکالمه فردی به بالاترین حد ممکن برسد. در دژاوو هزینه شما صرف یک مسیر یادگیری کاملاً شخصی‌سازی‌شده می‌شود.`,
  },
  {
    question: "کیفیت تدریس مدرسین در دژاوو چگونه تضمین و ارزیابی می‌شود؟",
    answer: `ورود به کادر آموزشی آکادمی دژاوو یک فرآیند گزینشی چندمرحله‌ای و دقیق است. تمامی متقاضیان ابتدا از فیلتر بررسی دقیق رزومه، مصاحبه‌های تخصصی، ارائه تدریس آزمایشی (Demo) و ارزیابی استاندارد عبور می‌کنند و تنها افرادی که بالاترین نمرات را کسب کنند پذیرفته می‌شوند.

پس از پذیرش، مدرسین دوره‌های تخصصی تربیت مدرس آکادمی را بر اساس استانداردهای بین‌المللی می‌گذرانند؛ دوره‌هایی که بر مدیریت پویا، آموزش مکالمه‌محور، متدولوژی اختصاصی دژاوو و نحوه تصحیح علمی اشتباهات تمرکز دارند.

همچنین نظارت بر کلاس‌ها متوقف نمی‌شود؛ جلسات به‌صورت مداوم توسط مدیر آموزشی بررسی و ارزیابی (Observe) می‌شوند و مدرسان بازخوردهای تحلیلی دریافت می‌کنند تا کیفیت کلاس‌ها در تمام طول ترم در بالاترین سطح استاندارد حفظ شود.`,
  },
  {
    question: "آیا زبان انگلیسی را به‌صورت خودخوان یاد بگیرم یا در کلاس شرکت کنم؟",
    answer: `هر دو روش قابلیت بازدهی دارند، اما مسیر خودخوان چالش‌های پنهانی دارد که در صورت نداشتن راهکار مناسب، اغلب به دلسردی و رها کردن یادگیری منجر می‌شود.

اولین چالش خودخوانی، عدم تصحیح اشتباهات است. وقتی تلفظ یا گرامری را اشتباه به کار می‌برید و کسی برای اصلاح آن وجود ندارد، آن خطا در ذهن تثبیت می‌شود که در زبان‌شناسی به آن خطای ماندگار (Fossilized Error) می‌گویند و اصلاح آن پس از مدتی بسیار دشوار خواهد بود.

دومین چالش، سردرگمی در انتخاب منابع و نداشتن مسیر مشخص در میان انبوه آموزش‌های اینترنتی است. چالش سوم نیز تکیه بر انگیزه مقطعی و نبود دیسیپلین ساختاریافته است که معمولاً به چرخه فرسایشی تعویق یادگیری می‌انجامد. مهم‌تر از همه، زبان یک مهارت ارتباطی و تعاملی است، دقیقاً مثل شنا کردن که بدون پریدن در آب آموخته نمی‌شود و مهارت مکالمه بدون تعامل با افراد واقعی شکل نمی‌گیرد.

یک کلاس استاندارد در دژاوو با تعیین سطح دقیق جایگاه شما را مشخص می‌کند، دیسیپلین هفتگی منظم ایجاد می‌کند و در محیطی پویا با تعامل مستمر هم‌کلاسی‌ها و مدرس، مهارت مکالمه واقعی را در شما تقویت می‌نماید.`,
  },
  {
    question: "متد و کتاب‌های آموزشی در دژاوو چیست؟",
    answer: `دوره‌های جامع بزرگسالان بر پایه متدولوژی بین‌المللی Cambridge Evolve طراحی شده‌اند که معتبرترین و مدرن‌ترین مجموعه انتشارات دانشگاه کمبریج برای یادگیری مکالمه‌محور زبان انگلیسی است.

علاوه بر کتاب‌های اصلی، مکمل‌های اختصاصی شامل پادکست‌ها، ویدیوهای آموزشی و تسک‌های تعاملی توسط سوپروایزرهای آکادمی طراحی شده‌اند تا یادگیری به‌صورت کاربردی در سناریوهای واقعی زندگی تثبیت شود.`,
  },
  {
    question: "آیا دوره‌ها به صورت حضوری برگزار می‌شوند یا آنلاین؟",
    answer: `تمامی دوره‌های آکادمی زبان دژاوو در حال حاضر به‌صورت آنلاین و در بستری استاندارد، تعاملی و پرسرعت برگزار می‌شوند.

این رویکرد به زبان‌آموزان در سراسر ایران و جهان امکان می‌دهد بدون اتلاف وقت و انرژی در رفت‌وآمد شهری، با بالاترین کیفیت صدا و تصویر در کلاس‌های کم‌جمعیت و متمرکز شرکت کنند.`,
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-slate-50/60 text-slate-800">
      <Navbar />

      {/* Header Section */}
      <section className="bg-white border-b border-slate-200/80 pt-14 pb-12 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-xs font-bold text-brand-blue">
            <HelpCircle className="h-4 w-4" />
            مرکز راهنمایی و پاسخ به سوالات
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-brand-navy">
            سوالات متداول
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto leading-relaxed">
            پاسخ‌های شفاف و کامل درباره متد آموزشی، پشتیبانی، نحوه برگزاری کلاس‌ها و تفاوت خدمات دژاوو.
          </p>
        </div>
      </section>

      {/* Accordion Stream */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
        <div className="space-y-4">
          {faqList.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 bg-white ${
                  isOpen
                    ? "border-brand-blue/40 shadow-md shadow-blue-500/5 ring-1 ring-brand-blue/20"
                    : "border-slate-200/90 shadow-xs hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-right transition"
                >
                  <span
                    className={`text-sm sm:text-base font-extrabold leading-snug transition-colors ${
                      isOpen ? "text-brand-blue" : "text-brand-navy hover:text-brand-blue"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-blue-50 text-brand-blue"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Plain Text Content Dropdown */}
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 pt-4 pb-6 sm:px-6 sm:pb-7">
                    <div className="text-xs sm:text-sm leading-relaxed text-slate-600 font-medium text-justify whitespace-pre-line space-y-4">
                      {faq.answer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </main>
  );
}