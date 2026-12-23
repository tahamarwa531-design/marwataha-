import { ArrowLeft } from 'lucide-react';
import { HERO_IMAGE, STORE_INFO } from '../data/products';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="home"
      className="bg-cream border-b border-linen overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Text column (right side in RTL) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-base md:text-lg text-cocoa-light font-medium mb-4">
              حلويات شرقية أصيلة · تحضير يومي طازج
            </p>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-bold text-espresso leading-[1.2] mb-6">
              {STORE_INFO.name}
            </h1>

            <p className="text-lg sm:text-xl text-cocoa leading-relaxed max-w-xl mb-10">
              أهلاً بكم في بيت الحلويات الشرقية. نقدّم لكم الكنافة النابلسية الساخنة
              بالجبن العكاوي الذائب، مع تشكيلة فاخرة من البقلاوة والبسبوسة والجلاش
              وبلح الشام وصوابع زينب، بطعم يجمع بين الدفء والأصالة.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-gold-hover text-ivory text-lg font-medium px-8 py-3.5 rounded-lg transition-colors duration-200 min-h-[52px] whitespace-nowrap shrink-0"
              >
                <span>تصفح الحلويات</span>
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center text-espresso hover:text-gold text-lg font-medium px-6 py-3.5 rounded-lg border border-linen hover:border-gold transition-colors duration-200 min-h-[52px] whitespace-nowrap shrink-0"
              >
                عن المحل
              </a>
            </div>
          </div>

          {/* Large Kunafa showcase photo (left side in RTL) */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[460px] rounded-2xl overflow-hidden bg-sand shadow-sm">
              <SafeImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle={STORE_INFO.name}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
