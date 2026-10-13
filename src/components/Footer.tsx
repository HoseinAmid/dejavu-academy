import Image from "next/image";
import Link from "next/link";
import { Send, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-amber-300 bg-brand-navy pt-16 pb-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="لوگو دژاوو"
                width={42}
                height={42}
                className="rounded-xl bg-white p-1 shadow-sm object-contain"
              />
              <span className="text-xl font-black text-white">
                آکادمی زبان دژاوو
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed max-w-sm">
              آموزش کاربردی زبان انگلیسی با هدف دستیابی به مکالمه روان و موفقیت در آزمون‌های بین‌المللی با متدهای نوین آموزشی.
            </p>

            {/* Social Icons with Orange Hover */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-white/10 border border-white/20 p-2 text-white hover:border-brand-orange hover:bg-brand-orange/15 hover:text-brand-orange transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="h-4 w-4"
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
              </a>
              <a
                href="https://t.me/dejavulanguageacademy"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-white/10 border border-white/20 p-2 text-white hover:border-brand-orange hover:bg-brand-orange/15 hover:text-brand-orange transition-colors"
                aria-label="Telegram"
              >
                <Send className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white">
              بخش‌های سایت
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-slate-300">
              <li>
                <Link href="/courses" className="hover:text-brand-orange transition-colors">
                  دوره‌های آموزشی
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-brand-orange transition-colors">
                  درخواست تعیین سطح
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand-orange transition-colors">
                  سوالات متداول
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-orange transition-colors">
                  همکاری با اساتید
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details (Clean Static Text & Icons) */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-white">
              ارتباط با ما
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-300">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                <span dir="ltr">021 - 8800 0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                <span>info@dejavu-academy.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <span>تهران، خیابان ولیعصر (دفتر مرکزی)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/15 pt-6 text-center text-xs font-semibold text-slate-400">
          © ۱۴۰۵ آکادمی زبان دژاوو. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}