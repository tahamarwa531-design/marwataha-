import { STORE_INFO } from '../data/products';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-sand py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
        <a
          href="#home"
          className="font-display text-2xl font-bold text-espresso whitespace-nowrap"
        >
          {STORE_INFO.name}
        </a>

        <nav
          aria-label="روابط التذييل"
          className="flex flex-wrap items-center justify-center gap-6 text-base text-cocoa"
        >
          <a href="#home" className="hover:text-espresso transition-colors">
            الرئيسية
          </a>
          <a href="#products" className="hover:text-espresso transition-colors">
            المنتجات
          </a>
          <a href="#about" className="hover:text-espresso transition-colors">
            عن المحل
          </a>
          <a href="#contact" className="hover:text-espresso transition-colors">
            تواصل معنا
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-cocoa-light hover:text-espresso transition-colors cursor-pointer"
          >
            إدارة الطلبات
          </button>
        </nav>

        <p className="text-sm text-cocoa-light tabular-nums">
          © {currentYear} {STORE_INFO.name}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
