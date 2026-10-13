"use client";

import { useEffect, useRef, useState } from "react";

interface Teacher {
  id: string;
  name: string;
  title: string;
  image: string;
}

const teachers: Teacher[] = [
  {
    id: "1",
    name: "آی‌سودا آق",
    title: "مؤسس | مدیر | مدرس",
    image: "/teachers/teacher-1.jpg",
  },
  {
    id: "2",
    name: "علی کیادربندسری",
    title: "مدیر آموزشی و اجرایی | مدرس",
    image: "/teachers/teacher-2.jpg",
  },
  {
    id: "3",
    name: "مریم احمدی",
    title: "مدرس",
    image: "/teachers/teacher-3.jpg",
  },
  {
    id: "4",
    name: "پیام جاوید",
    title: "مدرس",
    image: "/teachers/teacher-4.jpg",
  },
  {
    id: "5",
    name: "ملیکا گوهری",
    title: "مدرس",
    image: "/teachers/teacher-5.jpg",
  },
  {
    id: "6",
    name: "مهسا فرامرزی",
    title: "کارشناس پشتیبانی",
    image: "/teachers/teacher-6.jpg",
  },
  {
    id: "7",
    name: "شایلان خرمالی",
    title: "پشتیبان تکالیف",
    image: "/teachers/teacher-7.jpg",
  },
  {
    id: "8",
    name: "مهسا سلطانی",
    title: "پشتیبان تکالیف",
    image: "/teachers/teacher-8.jpg",
  },
];

export default function Teachers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(teachers.length - 1);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  // Card width (270px) + gap (24px) = 294px per step
  const STEP = 294;

  // Dynamically calculate the maximum index so the carousel stops exactly when the last card reaches the edge
  useEffect(() => {
    const updateMaxIndex = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.clientWidth - 56; // subtract padding (28px each side)
      const visibleCount = Math.max(1, Math.floor(containerWidth / STEP));
      const calculatedMax = Math.max(0, teachers.length - visibleCount);
      setMaxIndex(calculatedMax);
    };

    updateMaxIndex();
    window.addEventListener("resize", updateMaxIndex);
    return () => window.removeEventListener("resize", updateMaxIndex);
  }, []);

  // Timer loop
  useEffect(() => {
    if (isPaused || isDragging || maxIndex === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(timer);
  }, [isPaused, isDragging, maxIndex]);

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setDragOffset(e.clientX - dragStartX);
  };

  const onMouseUp = () => {
    if (!isDragging) return;
    if (dragOffset > 50) {
      // Swiped right in RTL -> advance to next card
      setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
    } else if (dragOffset < -50) {
      // Swiped left in RTL -> return to previous card
      setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }
    setIsDragging(false);
    setDragOffset(0);
  };

  const currentTranslateX = currentIndex * STEP + (isDragging ? dragOffset : 0);

  return (
    <section className="py-20 bg-slate-50/60 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12 space-y-3">
          <h2 className="text-3xl font-extrabold text-brand-navy">
            کادر آکادمی دژاوو
          </h2>
          <span className="text-xs font-bold text-brand-blue tracking-wide uppercase">
          مدرسان و کادر پشتیبانی دژاوو با تخصص بالا و سابقه مرتبط، یادگیری زبان را دقیق، مؤثر و لذت‌بخش می‌کنند.
          </span>
        </div>

        <div
          ref={containerRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            if (isDragging) onMouseUp();
          }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          className={`relative overflow-hidden rounded-3xl bg-white p-7 shadow-sm border border-slate-200/80 select-none cursor-grab ${
            isDragging ? "cursor-grabbing" : ""
          }`}
        >
          {/* Subtle edge masks */}
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-white to-transparent" />
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-white to-transparent" />

          {/* Smooth transform track */}
          <div
            style={{
              transform: `translateX(${currentTranslateX}px)`,
              transition: isDragging
                ? "none"
                : "transform 700ms cubic-bezier(0.25, 1, 0.5, 1)",
            }}
            className="flex gap-6 w-max"
          >
            {teachers.map((t) => (
              <div
                key={t.id}
                className="relative h-[400px] w-[270px] shrink-0 overflow-hidden rounded-2xl shadow-sm transition-transform duration-300 hover:scale-[1.01]"
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-full w-full object-cover object-center pointer-events-none"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-[#F59E0B] via-[#F59E0B]/90 to-transparent flex flex-col justify-end p-5 text-center">
                  <h3 className="text-base font-extrabold text-[#0F2F57] leading-tight">
                    {t.name}
                  </h3>
                  <p className="text-xs font-bold text-[#0F2F57]/85 mt-1.5 truncate">
                    {t.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}