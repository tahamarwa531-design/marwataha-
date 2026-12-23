import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import {
  PRODUCT_SECTIONS,
  PRODUCTS,
  WEIGHT_OPTIONS,
  calculatePriceForWeight,
  formatPrice,
  getWeightLabel,
  supportsWeightSelection,
  type CategoryFilter,
  type Product,
  type WeightKey,
} from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductsSectionProps {
  onAddToCart: (product: Product, weightKey: WeightKey) => void;
  recentlyAddedId: string | null;
}

export function ProductsSection({
  onAddToCart,
  recentlyAddedId,
}: ProductsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<CategoryFilter>('الكل');
  const [selectedWeights, setSelectedWeights] = useState<Record<string, WeightKey>>({});

  const visibleSections =
    selectedFilter === 'الكل'
      ? PRODUCT_SECTIONS
      : PRODUCT_SECTIONS.filter((section) => section.id === selectedFilter);

  const handleSelectWeight = (productId: string, weightKey: WeightKey) => {
    setSelectedWeights((prev) => ({ ...prev, [productId]: weightKey }));
  };

  return (
    <section
      id="products"
      className="bg-cream py-20 md:py-28 border-b border-linen"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-espresso mb-3">
            قائمة الحلويات
          </h2>
          <p className="text-lg text-cocoa leading-relaxed">
            تشكيلة يومية طازجة مقسمة حسب النوع. اختر الوزن المناسب لك (كيلو، نص كيلو، أو ربع كيلو) وأضف ما تحب إلى السلة.
          </p>
        </div>

        {/* Interactive category filter bar */}
        <div
          role="tablist"
          aria-label="أقسام الحلويات"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-sand rounded-xl mb-14"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === 'الكل'}
            onClick={() => setSelectedFilter('الكل')}
            className={`px-4 py-2.5 text-base font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
              selectedFilter === 'الكل'
                ? 'bg-ivory text-espresso shadow-xs'
                : 'text-cocoa hover:text-espresso'
            }`}
          >
            الكل ({PRODUCTS.length})
          </button>

          {PRODUCT_SECTIONS.map((section) => {
            const count = PRODUCTS.filter((p) => p.sectionId === section.id).length;
            const isActive = selectedFilter === section.id;

            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedFilter(section.id)}
                className={`px-4 py-2.5 text-base font-medium rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                  isActive
                    ? 'bg-ivory text-espresso shadow-xs'
                    : 'text-cocoa hover:text-espresso'
                }`}
              >
                {section.title} ({count})
              </button>
            );
          })}
        </div>

        {/* Grouped product sections */}
        <div className="space-y-16 md:space-y-20">
          {visibleSections.map((section) => {
            const sectionProducts = PRODUCTS.filter(
              (product) => product.sectionId === section.id
            );

            return (
              <div key={section.id} id={`section-${section.id}`}>
                <div className="pb-5 mb-8 border-b border-linen flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-espresso">
                      {section.title}
                    </h3>
                    <p className="text-base text-cocoa mt-1">{section.subtitle}</p>
                  </div>
                  <span className="text-sm text-cocoa-light tabular-nums whitespace-nowrap shrink-0">
                    {sectionProducts.length} صنف
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                  {sectionProducts.map((product) => {
                    const isAdded = recentlyAddedId === product.id;
                    const allowWeight = supportsWeightSelection(product);
                    const activeWeight: WeightKey = allowWeight
                      ? selectedWeights[product.id] ?? 'full'
                      : 'full';
                    const activeUnitLabel = getWeightLabel(product, activeWeight);
                    const displayedPrice = allowWeight
                      ? calculatePriceForWeight(product.price, activeWeight)
                      : product.price;

                    return (
                      <article
                        key={product.id}
                        className="group flex flex-col bg-ivory border border-linen rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-sand">
                          <SafeImage
                            src={product.image}
                            alt={product.imageAlt}
                            fallbackTitle={product.name}
                            className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
                          />
                        </div>

                        <div className="flex flex-col flex-1 p-5 sm:p-6">
                          <p className="text-sm text-cocoa-light mb-1.5">
                            <span>{product.category}</span>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span>{activeUnitLabel}</span>
                          </p>

                          <h4 className="font-display text-2xl font-bold text-espresso leading-snug mb-4 flex-1">
                            {product.name}
                          </h4>

                          {allowWeight && (
                            <div
                              role="group"
                              aria-label={`اختر وزن ${product.name}`}
                              className="grid grid-cols-3 gap-1 p-1 bg-sand rounded-xl mb-4"
                            >
                              {WEIGHT_OPTIONS.map((option) => {
                                const isSelected = activeWeight === option.key;
                                return (
                                  <button
                                    key={option.key}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                      handleSelectWeight(product.id, option.key)
                                    }
                                    className={`px-2 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer min-h-[40px] ${
                                      isSelected
                                        ? 'bg-ivory text-espresso shadow-xs'
                                        : 'text-cocoa hover:text-espresso'
                                    }`}
                                  >
                                    {option.label}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          <div className="pt-4 border-t border-linen/70 flex items-center justify-between gap-4">
                            <div className="flex flex-col">
                              <span className="text-xs text-cocoa-light">
                                السعر · {activeUnitLabel}
                              </span>
                              <span className="tabular-nums text-xl font-bold text-espresso whitespace-nowrap">
                                {formatPrice(displayedPrice)}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => onAddToCart(product, activeWeight)}
                              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-base font-medium transition-colors duration-200 min-h-[46px] whitespace-nowrap shrink-0 cursor-pointer ${
                                isAdded
                                  ? 'bg-sage text-ivory'
                                  : 'bg-gold hover:bg-gold-hover text-ivory'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-5 h-5" aria-hidden="true" />
                                  <span>تمت الإضافة</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                                  <span>اطلب الآن</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
