import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_INFO } from '../data/products';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#products', label: 'المنتجات' },
  { href: '#about', label: 'عن المحل' },
  { href: '#contact', label: 'تواصل معنا' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-linen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="font-display text-2xl md:text-3xl font-bold text-espresso tracking-tight whitespace-nowrap shrink-0"
        >
          {STORE_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-8 text-base font-medium text-cocoa"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-espresso hover:border-gold transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Cart) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`فتح سلة الشراء (${cartCount} منتجات)`}
            className="inline-flex items-center gap-2.5 bg-espresso text-ivory hover:bg-cocoa transition-colors duration-200 px-4 sm:px-5 py-2.5 rounded-lg text-base font-medium min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            <span>السلة</span>
            {cartCount > 0 && (
              <span className="tabular-nums bg-gold text-ivory text-sm font-bold px-2 py-0.5 rounded-md leading-none">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-linen text-espresso hover:bg-sand transition-colors duration-200 cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الموبايل"
          className="md:hidden bg-ivory border-t border-linen px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-linen/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3.5 text-lg font-medium text-espresso hover:text-gold transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
