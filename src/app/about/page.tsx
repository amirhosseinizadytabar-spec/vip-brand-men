import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Award, Gem, Scissors } from 'lucide-react';
import { TrustBar } from '@/components/TrustBar';

export const metadata: Metadata = {
  title: 'درباره پوشاک مردانه VIP',
  description: 'داستان برند پوشاک مردانه VIP — تمرکز بر دوخت مدرن، پارچه‌های طبیعی و تجربه خرید لوکس.',
};

export default function AboutPage() {
  return (
    <div className="pb-12">
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="rounded-[32px] bg-[#141414] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-5">
            <span className="text-xs font-bold text-[#F26522]">✦ فراتر از مد</span>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight">
              هویت <span className="text-[#F26522]">VIP</span>، اعتمادبه‌نفس در هر جزئیات
            </h1>
            <p className="text-sm sm:text-base text-neutral-300 leading-8">
              پوشاک مردانه VIP با هدف خلق استایلی مدرن، ماندگار و بدون پیچیدگی اضافه برای آقایان خوش‌پوش شکل گرفت. ما در انتخاب هر پارچه، الگو و جزئیات دوخت وسواس داریم تا لباسی که می‌پوشید دقیقاً همان‌گونه روی تن بنشیند که انتظار دارید.
            </p>
            <div className="pt-2">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white px-7 py-3.5 text-sm font-bold transition-colors"
              >
                <span>مشاهده کالکشن‌ها</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[300px] lg:min-h-[460px]">
            <Image
              src="/images/hero-desktop.webp"
              alt="برند پوشاک مردانه VIP"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Scissors,
              title: 'الگو و دوخت دقیق',
              text: 'تمام آیتم‌ها با الگوهای ارگونومیک مدرن طراحی می‌شوند تا هم‌زمان ایستایی رسمی و راحتی روزمره داشته باشند.',
            },
            {
              icon: Gem,
              title: 'پارچه‌های طبیعی منتخب',
              text: 'از پشم مرینوس و کشمیر در پالتوها تا پنبه سنگین ۴۲۰ گرم در هودی‌ها و چرم طبیعی تمام‌دانه در کفش‌ها.',
            },
            {
              icon: Award,
              title: 'تجربه خرید بی‌دغدغه',
              text: 'بسته‌بندی اختصاصی، مشاوره سایزبندی پیش از خرید و ۷ روز ضمانت تعویض بدون قید و شرط برای آرامش خیال شما.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[26px] bg-white border border-[#EAE4DC] p-7 space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFF1EA] text-[#F26522] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-extrabold text-[#1A1A1A]">{item.title}</h2>
                <p className="text-sm text-[#666666] leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <TrustBar />
    </div>
  );
}
