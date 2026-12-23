const VALUES = [
  {
    number: '٠١',
    title: 'وصفة نابلسية أصيلة',
    description:
      'نحافظ على سر تحضير الكنافة النابلسية كما عُرفت في أصولها، بخيوط الكنافة الناعمة والجبن العكاوي المحلّى بعناية.',
  },
  {
    number: '٠٢',
    title: 'مكونات طبيعية نقية',
    description:
      'نستخدم السمن البلدي الصافي والمكسرات المحمصة طازجة والشربات المتوازن، لتستمتع بمذاق غني وخفيف على المعدة.',
  },
  {
    number: '٠٣',
    title: 'تجهيز طازج كل يوم',
    description:
      'تخرج صوانينا من الفرن على مدار اليوم وتُسلّم دافئة، لتصل إلى مائدتك بنفس القرمشة والرائحة الشهية.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-sand py-20 md:py-28 border-b border-linen"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial intro */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-espresso mb-6">
              عن المحل
            </h2>
            <p className="text-lg text-cocoa leading-relaxed mb-5">
              بدأت حكاية «الكنافة النابلسية» من شغف حقيقي بصناعة الحلويات الشرقية على أصولها،
              حيث تجتمع الحِرفة اليدوية مع جودة المكونات لتقديم طعم يذكّرنا بدفء البيوت
              وجمعات العائلة والمناسبات السعيدة.
            </p>
            <p className="text-lg text-cocoa leading-relaxed">
              من صينية الكنافة الساخنة التي تُقلب أمامك بلونها الذهبي، وحتى آخر قطعة
              من البقلاوة والبسبوسة والجلاش وبلح الشام وصوابع زينب، نعدك بتجربة هادئة
              وذوق أصيل في كل طلب.
            </p>
          </div>

          {/* 3 clean unboxed hairline pillars */}
          <div className="lg:col-span-7 divide-y divide-linen border-t border-b border-linen">
            {VALUES.map((item) => (
              <div
                key={item.number}
                className="py-7 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8"
              >
                <span className="font-display text-3xl text-gold font-bold tabular-nums shrink-0 w-12">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-espresso mb-2">
                    {item.title}
                  </h3>
                  <p className="text-base sm:text-lg text-cocoa leading-relaxed max-w-xl">
                    {item.description}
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
