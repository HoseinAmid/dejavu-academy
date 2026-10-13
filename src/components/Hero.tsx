"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Award,
  BookOpen,
} from "lucide-react";

const heroSlides = [
  {
    image: "/hero slideshow/1.jpg",
    caption: "متد مکالمه‌محور Cambridge Evolve",
    subcaption: "یادگیری تعاملی و پرانرژی در کلاس",
  },
  {
    image: "/hero slideshow/2.jpg",
    caption: "تمرکز بر مکالمه و اسپیکینگ آزاد",
    subcaption: "حذف ترس از اشتباه و صحبت روان",
  },
  {
    image: "/hero slideshow/3.jpg",
    caption: "آمادگی آزمون‌های بین‌المللی و آیلتس",
    subcaption: "تکنیک‌های تست‌زنی و نمره‌آوری تضمینی",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger the entrance fade-in animation upon initial mount
    setIsLoaded(true);

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat pt-10 pb-16 lg:pt-16 lg:pb-20"
      style={{ backgroundImage: "url('/hero-bg.png')" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          
          {/* Right Column (RTL): Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Top Pill / Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/90 bg-white/90 px-4 py-1.5 text-xs font-bold text-amber-900 shadow-xs backdrop-blur-xs">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="h-2 w-2 rounded-full bg-emerald-500 -mr-3" />
              <span>پذیرش ترم جدید آغاز شد</span>
              <span className="text-amber-400">•</span>
              <span className="text-amber-800">تعیین سطح آنلاین و رایگان</span>
            </div>

            {/* Headline with Fade-in Animation */}
            <h1
              className={`text-2xl sm:text-4xl lg:text-5xl font-black text-brand-navy leading-tight sm:leading-tight transition-all duration-1000 ease-out transform ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              یادگیری طبیعی و روان زبان انگلیسی،
              <br />
              <span className="text-brand-orange">بدون حفظ کردن خسته‌کننده</span>
            </h1>

            {/* Subtitle with Staggered Fade-in Animation */}
            <p
              className={`text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl text-justify font-medium transition-all duration-1000 delay-200 ease-out transform ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              در آکادمی زبان دژاوو با جدیدترین متدولوژی بین‌المللی کمبریج (Evolve) آموزش می‌بینید. تمرکز ما از اولین جلسه بر گفت‌وگوی روان و کاربرد زبان در سناریوهای واقعی زندگی است.
            </p>

            {/* Action Buttons */}
            <div
              className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 transition-all duration-1000 delay-300 ease-out transform ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <Link
                className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-blue px-7 py-3.5 text-sm sm:text-base font-extrabold text-white shadow-lg shadow-brand-blue/20 transition-all duration-300 hover:bg-brand-orange hover:text-brand-navy hover:shadow-brand-orange/30 active:scale-95"
                href="/register"
              >
                <span>شروع یادگیری و تعیین سطح</span>
                <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>

              <Link
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm sm:text-base font-bold text-brand-navy shadow-xs backdrop-blur-xs transition hover:bg-slate-50 hover:border-slate-400 active:scale-95"
                href="/courses"
              >
                <BookOpen className="h-4 w-4 text-brand-blue" />
                <span>مشاهده دوره‌ها</span>
              </Link>
            </div>

          </div>

          {/* Left Column (RTL): 5-Second Image Slideshow */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Photography Card */}
            <div className="relative w-full max-w-sm sm:max-w-md aspect-4/5 rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-slate-300/70 bg-slate-100 select-none">
              {heroSlides.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      isActive ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.caption}
                      className={`h-full w-full object-cover object-center transition-transform duration-7000 ease-out ${
                        isActive ? "scale-105" : "scale-100"
                      }`}
                      loading={index === 0 ? "eager" : "lazy"}
                    />

                    {/* Gradient Overlay & Text */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/35 to-transparent p-5 text-right">
                      <span className="text-xs font-bold text-amber-300 block mb-0.5">
                        {slide.subcaption}
                      </span>
                      <span className="text-sm font-extrabold text-white block">
                        {slide.caption}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Indicator Dots */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-md">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`اسلاید ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentSlide ? "w-5 bg-amber-400" : "w-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Floating Glass Badge 1: Top Right */}
            <div className="absolute -top-4 -right-4 sm:-right-6 z-30 rounded-2xl bg-white/95 p-3 sm:p-3.5 shadow-lg shadow-slate-200/80 backdrop-blur-md border border-white flex items-center gap-3 animate-bounce [animation-duration:6s]">
              <div className="rounded-xl bg-blue-50 p-2 text-brand-blue">
                <Users className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="block text-xs font-black text-brand-navy">کلاس‌های کم‌جمعیت</span>
                <span className="block text-[10px] font-semibold text-slate-500">حداکثر تعامل و اسپیکینگ</span>
              </div>
            </div>

            {/* Floating Glass Badge 2: Bottom Left */}
            <div className="absolute -bottom-5 -left-4 sm:-left-6 z-30 rounded-2xl bg-white/95 p-3 sm:p-3.5 shadow-lg shadow-slate-200/80 backdrop-blur-md border border-white flex items-center gap-3 animate-bounce [animation-duration:8s]">
              <div className="rounded-xl bg-amber-50 p-2 text-brand-orange">
                <Award className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="block text-xs font-black text-brand-navy">پشتیبانی و منتورینگ</span>
                <span className="block text-[10px] font-semibold text-slate-500">پایش روزانه تکالیف در تلگرام</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}