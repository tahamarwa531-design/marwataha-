import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/products';

export function ContactSection() {
  const defaultWhatsappMessage = encodeURIComponent(
    `مرحباً ${STORE_INFO.name}، أرغب في الاستفسار وطلب حلويات شرقية.`
  );
  const whatsappHref = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${defaultWhatsappMessage}`;

  return (
    <section
      id="contact"
      className="bg-cream py-20 md:py-28 border-b border-linen"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 md:mb-14">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-espresso mb-4">
            تواصل معنا
          </h2>
          <p className="text-lg text-cocoa leading-relaxed">
            يسعدنا استقبال طلباتكم للمنازل والمناسبات والتجمعات العائلية، عبر أرقام الطلب
            أو الواتساب أو زيارتنا في أي من فرعينا بالفيوم.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact details */}
          <div className="lg:col-span-7 divide-y divide-linen border-t border-b border-linen">
            <div className="py-6 flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-sand flex items-center justify-center text-gold shrink-0 mt-0.5">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-cocoa-light mb-2">أرقام الطلب</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {STORE_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      dir="ltr"
                      className="text-xl sm:text-2xl font-bold text-espresso hover:text-gold transition-colors tabular-nums whitespace-nowrap"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="py-6 flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-sand flex items-center justify-center text-gold shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-3">
                <p className="text-sm text-cocoa-light">العنوان</p>
                {STORE_INFO.branches.map((branch) => (
                  <p
                    key={branch.label}
                    className="text-lg sm:text-xl font-medium text-espresso leading-relaxed"
                  >
                    <span className="text-gold font-bold">{branch.label}: </span>
                    {branch.address}
                  </p>
                ))}
              </div>
            </div>

            <div className="py-6 flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl bg-sand flex items-center justify-center text-gold shrink-0 mt-0.5">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-cocoa-light mb-1">مواعيد العمل</p>
                <p className="text-lg sm:text-xl font-medium text-espresso leading-relaxed">
                  {STORE_INFO.hours}
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp order card */}
          <div className="lg:col-span-5 bg-sand rounded-2xl p-8 sm:p-10">
            <h3 className="font-display text-3xl font-bold text-espresso mb-3">
              اطلب مباشرة عبر واتساب
            </h3>
            <p className="text-base sm:text-lg text-cocoa leading-relaxed mb-7">
              أرسل لنا طلبك أو استفسارك عن صواني المناسبات والكميات الخاصة، وسنرد عليك
              في أسرع وقت.
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 bg-sage hover:bg-sage-hover text-ivory text-lg font-medium px-6 py-4 rounded-xl transition-colors duration-200 min-h-[54px]"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>اطلب عبر واتساب</span>
            </a>

            <p className="text-sm text-cocoa-light mt-5 leading-relaxed text-center">
              {STORE_INFO.deliveryLocation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
