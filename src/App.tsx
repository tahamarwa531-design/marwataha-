import { useEffect, useRef, useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductsSection } from './components/ProductsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { OrdersAdminDrawer } from './components/OrdersAdminDrawer';
import { Footer } from './components/Footer';
import {
  PRODUCTS,
  calculatePriceForWeight,
  getCartItemKey,
  getWeightLabel,
  supportsWeightSelection,
  type Product,
  type WeightKey,
} from './data/products';

const CART_STORAGE_KEY = 'kunafa_nabulsiya_cart_v1';

function isValidWeightKey(value: unknown): value is WeightKey {
  return value === 'full' || value === 'half' || value === 'quarter';
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const items: CartItem[] = [];
    for (const entry of parsed) {
      if (
        entry &&
        typeof entry === 'object' &&
        'id' in entry &&
        'quantity' in entry &&
        typeof entry.id === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
      ) {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (product) {
          const allowWeight = supportsWeightSelection(product);
          const rawWeight = 'weightKey' in entry ? entry.weightKey : undefined;
          const weightKey: WeightKey =
            allowWeight && isValidWeightKey(rawWeight) ? rawWeight : 'full';
          const weightLabel = getWeightLabel(product, weightKey);
          const unitPrice = allowWeight
            ? calculatePriceForWeight(product.price, weightKey)
            : product.price;
          items.push({
            key: getCartItemKey(product.id, weightKey),
            product,
            weightKey,
            weightLabel,
            unitPrice,
            quantity: Math.floor(entry.quantity),
          });
        }
      }
    }
    return items;
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toastProductName, setToastProductName] = useState<string | null>(null);
  const addedTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const compact = cartItems.map((item) => ({
        id: item.product.id,
        weightKey: item.weightKey,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, requestedWeight: WeightKey) => {
    const allowWeight = supportsWeightSelection(product);
    const weightKey: WeightKey = allowWeight ? requestedWeight : 'full';
    const weightLabel = getWeightLabel(product, weightKey);
    const unitPrice = allowWeight
      ? calculatePriceForWeight(product.price, weightKey)
      : product.price;
    const key = getCartItemKey(product.id, weightKey);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        { key, product, weightKey, weightLabel, unitPrice, quantity: 1 },
      ];
    });

    setRecentlyAddedId(product.id);
    if (addedTimerRef.current) window.clearTimeout(addedTimerRef.current);
    addedTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1200);

    setToastProductName(
      allowWeight ? `${product.name} · ${weightLabel}` : product.name
    );
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastProductName(null);
    }, 3200);
  };

  const handleUpdateQuantity = (itemKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === itemKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (itemKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso">
      <Header
        cartCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <ProductsSection
          onAddToCart={handleAddToCart}
          recentlyAddedId={recentlyAddedId}
        />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <OrdersAdminDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Brief non-intrusive cart feedback toast */}
      {toastProductName && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 left-5 sm:left-auto sm:right-6 z-40 max-w-sm bg-espresso text-ivory rounded-xl shadow-lg px-5 py-3.5 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Check className="w-5 h-5 text-gold-soft shrink-0" aria-hidden="true" />
            <span className="text-base truncate">
              تمت إضافة «{toastProductName}»
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastProductName(null);
              setIsCartOpen(true);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-soft hover:text-ivory underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>عرض السلة</span>
          </button>
        </div>
      )}
    </div>
  );
}
