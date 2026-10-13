"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "تعیین سطح به چه صورت انجام می‌شود و آیا رایگان است؟",
    answer:
      "بله، پس از ثبت درخواست مشاوره، کارشناسان ما با شما هماهنگ کرده و جلسه تعیین سطح به صورت آنلاین یا تلفنی (شامل ارزیابی مهارت گفتاری و شنیداری) کاملاً رایگان انجام می‌شود.",
  },
  {
    question: "کلاس‌ها به صورت حضوری برگزار می‌شوند یا آنلاین؟",
    answer:
      " کلاس‌ها آنلاین در بستر BigBlueButton برگزار می‌شن. یعنی از هر جای دنیا می‌تونی تو کلاس شرکت کنی!",
  },
  {
    question: "تمرکز کلاس‌ها بیشتر روی کدوم مهارته؟",
    answer:
      " کلاس‌ها روی مهارت Speaking تمرکز دارن و فرصت زیادی داری تا مهارتت توی مکالمه رشد کنه.",
  },
  {
    question: "تا چه سطحی در آکادمی تدریس میشه؟ آیا برنامه‌های اضافی جدا از کلاس هم دارین؟",
    answer:
      " دوره‌ها از سطح مبتدی تا پیشرفته (A1 تا C1) برگزار می‌شن. و خبر خوب اینکه بله، کارگاه‌های جانبی برای زبان‌آموزان آکادمی رایگان هستن و زبان‌آموزها می‌تونن در اون‌ها شرکت کنن! (کارگاه‌های فیلم، سریال، بازی و...).",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue border border-blue-100">
            <HelpCircle className="h-4 w-4" />
            <span>پاسخ به ابهامات شما</span>
          </div>
          <h2 className="text-3xl font-extrabold text-brand-navy">
            سوالات متداول
          </h2>
          <p className="text-slate-600 text-sm">
            اگر سوال دیگری دارید، با ثبت فرم مشاوره پاسخگوی شما خواهیم بود.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-5 text-right font-bold text-brand-navy hover:text-brand-blue transition focus:outline-none"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-brand-blue" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}