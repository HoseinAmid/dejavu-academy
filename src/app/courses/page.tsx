import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Users,
  Clock,
  Sparkles,
  ArrowLeft,
  GraduationCap,
  Star,
  Play,
} from "lucide-react";

interface DetailedCourse {
  id: string;
  formOption: string;
  title: string;
  category: string;
  banner: string;
  overview: string;
  whatYouLearn: string[];
  targetAudience: string[];
  benefits: string[];
  duration: string;
}

const detailedCourses: DetailedCourse[] = [
  {
    id: "speaking-general",
    formOption: "دوره اسپیکینگ و زبان عمومی دژاوو",
    title: "دوره اسپیکینگ و زبان عمومی دژاوو",
    category: "ترمیک و کاربردی",
    banner: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    overview:
      "یادگیری ساختاریافته زبان انگلیسی بر پایه سری کتاب‌های کمبریج Evolve. این دوره بر تقویت روان صحبت کردن، کاربرد لغات در موقعیت‌های طبیعی و حذف ترجمه مستقیم از ذهن تمرکز دارد.",
    whatYouLearn: [
      "مکالمه روان و پیوسته در موقعیت‌های روزمره کاری و اجتماعی",
      "کاربرد طبیعی اصطلاحات مدرن روزمره بدون حفظیات کسل‌کننده",
      "قواعد گرامری کاربردی همراه با تلفظ و لهجه صحیح نیتیو",
      "تکنیک‌های تقویت درک مطلب شنیداری (Listening Comprehension)",
    ],
    targetAudience: [
      "افرادی که گرامر را می‌دانند اما هنگام صحبت کردن دچار مکث می‌شوند",
      "علاقه‌مندانی که قصد ارتقای مکالمه عمومی از سطح پایه تا پیشرفته را دارند",
      "زبان‌آموزانی که به دنبال یادگیری کاربردی بر اساس متد روز دنیا هستند",
    ],
    benefits: [
      "کلاس‌های کم‌جمعیت با محوریت مشارکت فعال تک‌تک زبان‌آموزان",
      "جلسات هفتگی بحث آزاد (Free Discussion) مکمل کلاس",
      "تمرین‌های تعاملی صوتی منظم و بررسی توسط سوپروایزر در تلگرام",
      "سنجش منظم پیشرفت در پایان هر ترم آموزشی",
    ],
    duration: "دوره‌های ۲ ماهه به ازای هر سطح",
  },
  {
    id: "ielts-specialized",
    formOption: "دوره تخصصی آیلتس دژاوو",
    title: "دوره تخصصی آیلتس دژاوو (IELTS Band 7+)",
    category: "آزمون بین‌المللی",
    banner: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    overview:
      "طراحی‌شده برای داوطلبان مهاجرت تحصیلی و کاری که نیازمند نمرات درخشان هستند. آموزش بر مدیریت زمان، ارزیابی ریزمعیارهای نمره‌دهی و رفع خطاهای پرکرار متمرکز است.",
    whatYouLearn: [
      "تکنیک‌های تسک ۱ و ۲ رایتینگ (تحلیل نمودارها و مقاله‌نویسی آکادمیک)",
      "استراتژی‌های پاسخ به انواع سوالات ریدینگ در کمترین زمان",
      "شبیه‌سازی مصاحبه گفتاری (Speaking Parts 1, 2, 3) همراه با فیدبک ممتحن",
      "رمزگشایی از تله‌های صوتی لیسنینگ آزمون‌های رسمی سال‌های اخیر",
    ],
    targetAudience: [
      "متقاضیان اپلای دانشگاهی و مهاجرت کاری با هدف نمره ۶.۵ تا ۸",
      "افرادی که پیش‌تر آزمون داده ولی در یک مهارت خاص نمره کافی نگرفته‌اند",
      "زبان‌آموزان با سطح متوسط (B1+) که زمان محدودی تا آزمون دارند",
    ],
    benefits: [
      "برگزاری آزمون‌های ماک‌تست استاندارد با تحلیل و کارنامه تفصیلی",
      "تصحیح و آنالیز خط‌به‌خط رایتینگ‌های ارسالی با بازخورد تخصصی",
      "برنامه مطالعاتی روزانه اختصاصی هماهنگ با تقویم آزمون داوطلب",
      "دسترسی به منابع دست‌چین و معتبر انتشارات کمبریج",
    ],
    duration: "۴ الی ۶ ماه (هفته‌ای ۳ جلسه)",
  },
  {
    id: "business-english",
    formOption: "دوره تخصصی انگلیسی کسب و کار دژاوو",
    title: "دوره تخصصی انگلیسی کسب و کار دژاوو (Business English)",
    category: "تخصصی و شغلی",
    banner: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    overview:
      "ویژه مدیران، کارشناسان، فریلنسرها و متخصصانی که در تعامل کاری با کارفرمایان، مشتریان یا شرکت‌های خارجی هستند و نیاز به زبان حرفه‌ای تجاری دارند.",
    whatYouLearn: [
      "اصول نگارش ایمیل‌های رسمی، پروپوزال کاری و مکاتبات اداری استاندارد",
      "مهارت‌های پرزنتیشن (Presentation) و مدیریت جلسات کاری آنلاین",
      "اصطلاحات و لحن کلام رسمی در مذاکرات تجاری و عقد قراردادها",
      "آمادگی برای مصاحبه‌های استخدامی بین‌المللی شرکت‌های خارجی",
    ],
    targetAudience: [
      "فریلنسرها و برنامه‌نویسانی که پروژه‌های بین‌المللی دلاری می‌گیرند",
      "مدیران و تجاری که سفرهای کاری یا مذاکرات بین‌المللی دارند",
      "متخصصانی که قصد اقدام برای جاب‌آفر و مهاجرت کاری دارند",
    ],
    benefits: [
      "شبیه‌سازی سناریوهای واقعی جلسات اداری و مذاکره در کلاس",
      "قالب‌ها و تمپلیت‌های آماده ایمیل‌ها و مکاتبات تجاری",
      "بررسی و ویرایش رزومه (CV) و متن پروفایل لینکدین به زبان انگلیسی",
      "امکان تنظیم ساعات کلاس هماهنگ با تایم کاری شاغلین",
    ],
    duration: "۸ هفته فشرده",
  },
  {
    id: "private-course",
    formOption: "دوره خصوصی دژاوو",
    title: "دوره خصوصی دژاوو (VIP 1-on-1)",
    category: "اختصاصی و شخصی‌سازی‌شده",
    banner: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    overview:
      "آموزش تک‌نفره و کاملاً منعطف با منتور اختصاصی. تمامی سرفصل‌ها، سرعت تدریس و اهداف آموزشی مطابق با تایم آزاد و نیاز فوری شخص شما چیده می‌شود.",
    whatYouLearn: [
      "تمرکز صددرصدی بر نقاط ضعف اختصاصی زبان‌آموز در مهارت‌های ۴گانه",
      "آمادگی ضربتی برای مصاحبه سفارت، ارائه‌های کاری یا آزمون فوری",
      "سرعت تدریس چندبرابر متناسب با کشش یادگیری زبان‌آموز",
      "امکان انتخاب منبع آموزشی دلخواه با تایید سوپروایزر",
    ],
    targetAudience: [
      "مدیران و شاغلینی که به دلیل مشغله زیاد امکان شرکت در کلاس گروهی ندارند",
      "افرادی با فرصت محدود که باید در کوتاه‌ترین زمان به نتیجه برسند",
      "زبان‌آموزانی که می‌خواهند فقط روی یک مهارت مشخص (مثلاً فقط اسپیکینگ) کار کنند",
    ],
    benefits: [
      "انعطاف کامل در زمان‌بندی و هماهنگی روزهای برگزاری جلسات",
      "پایش روزانه تکالیف توسط مدرس اختصاصی خارج از زمان کلاس",
      "امکان برگزاری جلسات به صورت آنلاین یا حضوری با کیفیت بالا",
      "تنظیم برنامه راهبردی اختصاصی متناسب با اهداف فوری",
    ],
    duration: "متناسب با زمان و هدف داوطلب",
  },
  {
    id: "speakyar",
    formOption: "دوره اسپیک یار دژاوو",
    title: "دوره اسپیک یار دژاوو (همیار روزانه تمرین مکالمه)",
    category: "تقویت پیوسته مکالمه",
    banner: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80",
    overview:
      "تثبیت تسلط بیانی نیازمند تمرین مستمر روزمره است. اسپیک‌یار یک پلنر و پارتنر مکالمه فعال در اختیار شما می‌گذارد تا هر روز بدون وقفه به زبان انگلیسی فکر کرده و صحبت کنید.",
    whatYouLearn: [
      "تولید بداهه محتوای گفتاری پیرامون موضوعات و چالش‌های روز",
      "حفظ ریتم یادگیری و حذف ترس از اشتباه در حین مکالمه",
      "تثبیت اصطلاحات جدید در مکالمات واقعی صوتی در تلگرام",
      "پاسخ‌دهی سریع در گفتگو بدون تپق و مکث‌های طولانی",
    ],
    targetAudience: [
      "افرادی که کلاس زبان نمی‌روند اما نمی‌خواهند زبانشان افت کند",
      "زبان‌آموزانی که پارتنر هم‌سطح و جدی برای تمرین روزانه ندارند",
      "افرادی که زمان کافی برای حضور در کلاس‌های طولانی دو ساعته ندارند",
    ],
    benefits: [
      "تطابق سطح دقیق با پارتنر تمرینی اختصاصی",
      "دریافت تاپیک‌های هفتگی چالش‌برانگیز و جذاب جهت صحبت",
      "بررسی و تصحیح تلفظ توسط منتورهای دژاوو",
      "عضویت در کلاب تعاملی زبان‌آموزان کوشای آکادمی",
    ],
    duration: "اشتراک ماهانه و فصلی",
  },
  {
    id: "ttc-summer-camp",
    formOption: "کمپ تابستانه تربیت‌ مدرس دژاوو",
    title: "کمپ تابستانه تربیت‌ مدرس دژاوو (TTC)",
    category: "تربیت مدرس و استخدام",
    banner: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
    overview:
      "ورود حرفه‌ای به دنیای تدریس زبان انگلیسی بر پایه استانداردهای دانشگاه کمبریج (CELTA Framework). آموزش مهارت‌های کنترل کلاس، طرح درس‌نویسی و روش‌های تدریس نوین همراه با دموهای عملی.",
    whatYouLearn: [
      "روش تدریس تعاملی گرامر، واژگان و مهارت‌ها (Skills & Systems)",
      "اصول مدیریت کلاس (Classroom Management) و تعامل فعال با زبان‌آموزان",
      "نحوه تدوین طرح درس هدفمند (Lesson Plan) برای سنین مختلف",
      "تکنیک‌های ارائه بازخورد سازنده و اصلاح خطای دانش‌آموز بدون تخریب انگیزه",
    ],
    targetAudience: [
      "فارغ‌التحصیلان رشته‌های زبان یا علاقه‌مندانی که سودای تدریس دارند",
      "مدرسین جوانی که به دنبال ارتقای سطح کیفی کلاس‌های خود هستند",
      "متقاضیان دریافت گواهی تدریس بین‌المللی و همکاری با موسسات",
    ],
    benefits: [
      "ارائه دموهای تدریس عملی زیر نظر منتورهای ارشد آکادمی",
      "دریافت مدرک پایان دوره معتبر TTC از آکادمی دژاوو",
      "امکان استخدام و جذب فوری نفرات برتر کمپ در کادر آموزشی دژاوو",
      "ارائه پکیج کتب راهنمای تدریس و بانک بازی‌های آموزشی کمبریج",
    ],
    duration: "کمپ فشرده ۱ ماهه (کارگاهی)",
  },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" dir="rtl">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-10 pb-20 sm:px-6">
        {/* هدر صفحه */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3.5 py-1 text-xs font-bold text-brand-blue shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-brand-blue" />
              برنامه‌های آموزشی آکادمی
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
            تمامی دوره‌های آکادمی زبان دژاوو
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            مشاهده جزئیات کامل، سرفصل‌ها، مخاطبان و مزایای هر دوره به همراه امکان رزرو مشاوره
          </p>
        </div>

        {/* باکس معرفی متد آموزشی */}
        <div className="mb-14 rounded-3xl bg-gradient-to-b from-amber-50/80 via-amber-50/35 via-70% to-transparent px-6 py-10 sm:px-10 sm:py-12 border border-amber-100/60 shadow-xs">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-8">
            {/* توضیحات متد */}
            <div className="flex-1 space-y-4 text-right">
              <div className="inline-flex items-center gap-2 rounded-xl bg-brand-orange/15 px-3 py-1 text-xs font-bold text-amber-800">
                <BookOpen className="h-4 w-4 text-brand-orange" />
                متدولوژی روز دنیا و منابع رسمی
              </div>
              <h2 className="text-2xl font-extrabold text-brand-navy">
                چرا متد آموزشی آکادمی دژاوو متفاوت است؟
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-justify">
                ما در آکادمی دژاوو آموزش را بر پایه معتبرترین سری کتاب‌های بین‌المللی روز دنیا، یعنی مجموعه تخصصی{" "}
                <span className="font-bold text-brand-navy">Cambridge Evolve</span> بنا کرده‌ایم. این متد برخلاف دوره‌های
                سنتی که متمرکز بر حفظیات فرسایشی هستند، بر پایه{" "}
                <span className="font-bold text-brand-orange">Speaking-Driven Learning</span> طراحی شده تا زبان‌آموز از
                اولین جلسات توانایی مکالمه طبیعی در محیط‌های واقعی را به دست آورد.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-semibold text-brand-navy">
                <div className="flex items-center gap-2 rounded-xl bg-white/90 backdrop-blur-xs p-3 border border-amber-100/70 shadow-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>محصول انتشارات کمبریج</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/90 backdrop-blur-xs p-3 border border-amber-100/70 shadow-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>ویدیوهای مستند واقعی</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/90 backdrop-blur-xs p-3 border border-amber-100/70 shadow-xs">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>تمرکز بر لهجه نیتیو</span>
                </div>
              </div>
            </div>

            {/* قاب تصویر سمت چپ */}
            <div className="w-full lg:w-72 shrink-0">
              <div className="relative aspect-4/3 lg:aspect-square w-full rounded-2xl overflow-hidden border-2 border-white shadow-md bg-white flex items-center justify-center p-2">
                <img
                  src="/evolve.jpg"
                  alt="کتاب‌های رسمی Cambridge Evolve"
                  className="h-full w-full object-cover rounded-xl"
                />
                <div className="absolute inset-x-2 bottom-2 bg-brand-navy/90 backdrop-blur-xs py-2 px-3 rounded-lg text-center shadow-md">
                  <span className="text-xs font-bold text-white block">Cambridge Evolve Series</span>
                  <span className="text-[10px] text-amber-300 font-medium block">کتاب‌های رسمی آموزشی دژاوو</span>
                </div>
              </div>
            </div>
          </div>
        </div>

       
        <section className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-6 space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-brand-navy">
              ویدیوی معرفی رویکرد و محیط آموزشی دژاوو
            </h3>
          </div>

          {/* فریم ویدیوی شناور با هاله محو ملایم در پس‌زمینه */}
          <div className="relative mx-auto max-w-4xl">
            <div
              className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-brand-blue/10 via-amber-500/10 to-brand-orange/10 blur-xl opacity-60 -z-10"
              aria-hidden="true"
            />

            {/* خود ویدیو با گوشه‌های گرد و سایه نرم */}
            <div className="overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5 bg-slate-950">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/videos/thumbnail.jpg"
                className="w-full aspect-video object-cover"
              >
                <source src="/videos/1.mp4" type="video/mp4" />
                مرورگر شما از قابلیت پخش این ویدیو پشتیبانی نمی‌کند.
              </video>
            </div>
          </div>
        </section>

        {/* لیست عمودی دوره‌ها (هر ۶ دوره) */}
        <div className="space-y-12">
          {detailedCourses.map((course) => (
            <div
              key={course.id}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              {/* بخش بالا: تصویر شاخص و توضیحات */}
              <div className="grid lg:grid-cols-12 gap-6 p-6 sm:p-8 border-b border-slate-100 bg-slate-50/40">
                <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-blue-50 text-brand-blue font-bold px-2.5 py-1 text-xs border border-blue-100">
                      {course.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                      <Clock className="h-3.5 w-3.5 text-brand-orange" />
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-brand-navy leading-snug">
                    {course.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-justify">
                    {course.overview}
                  </p>
                </div>

                <div className="lg:col-span-5 order-first lg:order-last">
                  <div className="relative aspect-video lg:aspect-4/3 w-full rounded-2xl overflow-hidden shadow-inner bg-slate-100">
                    <img
                      src={course.banner}
                      alt={course.title}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* بخش میانی: ۳ ستون تفکیک‌شده */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 sm:p-8 bg-white">
                {/* ستون ۱: آنچه می‌آموزید */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-brand-navy border-b border-slate-100 pb-2">
                    <GraduationCap className="h-4 w-4 text-brand-blue shrink-0" />
                    <span>آنچه در این دوره می‌آموزید</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    {course.whatYouLearn.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ستون ۲: مخاطبین دوره */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-brand-navy border-b border-slate-100 pb-2">
                    <Users className="h-4 w-4 text-brand-blue shrink-0" />
                    <span>این دوره برای چه کسانی است؟</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    {course.targetAudience.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ستون ۳: مزایای این دوره با ستاره طلایی */}
                <div className="space-y-3 rounded-2xl bg-amber-50/40 p-4 border border-amber-200/60">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-brand-navy border-b border-amber-200/60 pb-2">
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500 shrink-0" />
                    <span>مزایای این دوره</span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                    {course.benefits.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* فوتر کارت: دکمه ثبت‌نام و مشاوره */}
              <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-500 font-medium text-center sm:text-right">
                  پس از ثبت درخواست، کارشناسان آموزشی جهت تعیین سطح و هماهنگی زمان کلاس با شما تماس خواهند گرفت.
                </span>
                <Link
                  href={`/register?course=${encodeURIComponent(course.formOption)}`}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-brand-orange hover:text-brand-navy hover:shadow-md shrink-0 w-full sm:w-auto"
                >
                  <span>دریافت مشاوره و ثبت‌نام در این دوره</span>
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}