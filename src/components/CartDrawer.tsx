import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  STORE_INFO,
  formatPrice,
  type Product,
  type WeightKey,
} from '../data/products';
import {
  createOrderInFirestore,
  validateOrderPayload,
} from '../lib/firebase';
import { SafeImage } from './SafeImage';

export interface CartItem {
  key: string;
  product: Product;
  weightKey: WeightKey;
  weightLabel: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (itemKey: string, delta: number) => void;
  onRemoveItem: (itemKey: string) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  total: number;
  whatsappUrl: string;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const qualifiesFreeDelivery =
    subtotal >= STORE_INFO.freeDeliveryThreshold || items.length === 0;
  const deliveryFee = qualifiesFreeDelivery ? 0 : STORE_INFO.deliveryFee;
  const total = subtotal + deliveryFee;

  const buildWhatsappUrl = (orderNo?: string) => {
    const lines = [
      `مرحباً ${STORE_INFO.name}،`,
      orderNo ? `رقم الطلب: #${orderNo}` : 'أرغب في تأكيد الطلب التالي:',
      '',
      ...items.map(
        (item) =>
          `- ${item.product.name} (${item.weightLabel}) — ${item.quantity} × ${item.unitPrice} ج.م = ${
            item.unitPrice * item.quantity
          } ج.م`
      ),
      '',
      `الإجمالي الفرعي: ${subtotal} ج.م`,
      `التوصيل: ${deliveryFee === 0 ? 'مجاني' : `${deliveryFee} ج.م`}`,
      `الإجمالي النهائي: ${total} ج.م`,
    ];

    if (customerName.trim()) lines.push(`الاسم: ${customerName.trim()}`);
    if (phone.trim()) lines.push(`التليفون: ${phone.trim()}`);
    if (address.trim()) lines.push(`العنوان: ${address.trim()}`);
    if (notes.trim()) lines.push(`ملاحظات: ${notes.trim()}`);

    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleClose = () => {
    setFormError('');
    if (confirmation) {
      setConfirmation(null);
      setCustomerName('');
      setPhone('');
      setAddress('');
      setNotes('');
    }
    onClose();
  };

  const handleSubmitOrder = async (event: FormEvent) => {
    event.preventDefault();
    if (items.length === 0 || isSubmitting) return;

    const orderNumber = String(1000 + Math.floor(Math.random() * 9000));
    const itemsSummary = items
      .map(
        (item) =>
          `- ${item.product.name} (${item.weightLabel}) — ${item.quantity} × ${item.unitPrice} ج.م = ${
            item.unitPrice * item.quantity
          } ج.م`
      )
      .join('\n');
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    const payload = {
      orderNumber,
      customerName,
      phone,
      address,
      notes,
      itemsSummary,
      itemCount,
      subtotal,
      deliveryFee,
      total,
    };

    const validationError = validateOrderPayload(payload);
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError('');
    setIsSubmitting(true);
    try {
      await createOrderInFirestore(payload);
      const whatsappUrl = buildWhatsappUrl(orderNumber);

      setConfirmation({
        orderNumber,
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        total,
        whatsappUrl,
      });
      onClearCart();
    } catch {
      setFormError(
        'تعذر حفظ الطلب حالياً. يمكنك إعادة المحاولة أو إرسال الطلب مباشرة عبر واتساب بالأسفل.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سلة الشراء"
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-espresso/40 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer panel (slides from left end edge in RTL) */}
      <aside className="relative z-10 w-full max-w-md bg-ivory h-full flex flex-col shadow-2xl border-r border-linen">
        {/* Drawer header */}
        <div className="px-6 py-5 border-b border-linen flex items-center justify-between gap-4 bg-cream">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-gold" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-espresso">
              سلة الشراء
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="إغلاق السلة"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-cocoa hover:text-espresso hover:bg-sand transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmation ? (
            <div className="py-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-sand flex items-center justify-center text-sage mb-5">
                <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl font-bold text-espresso mb-2">
                تم تسجيل طلبك بنجاح
              </h3>
              <p className="text-base text-cocoa mb-6">
                رقم الطلب:{' '}
                <span className="font-bold text-espresso tabular-nums">
                  #{confirmation.orderNumber}
                </span>
              </p>

              <div className="w-full text-right bg-cream border border-linen rounded-xl p-5 space-y-2.5 text-base text-cocoa mb-7">
                <p>
                  <span className="text-cocoa-light">الاسم: </span>
                  <span className="text-espresso font-medium">
                    {confirmation.customerName}
                  </span>
                </p>
                <p>
                  <span className="text-cocoa-light">رقم التليفون: </span>
                  <span className="text-espresso font-medium tabular-nums" dir="ltr">
                    {confirmation.phone}
                  </span>
                </p>
                <p>
                  <span className="text-cocoa-light">العنوان: </span>
                  <span className="text-espresso font-medium">
                    {confirmation.address}
                  </span>
                </p>
                <div className="pt-2.5 border-t border-linen flex items-center justify-between">
                  <span className="text-cocoa-light">الإجمالي عند الاستلام</span>
                  <span className="text-lg font-bold text-espresso tabular-nums">
                    {formatPrice(confirmation.total)}
                  </span>
                </div>
              </div>

              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-sage hover:bg-sage-hover text-ivory text-base font-medium px-6 py-3.5 rounded-xl transition-colors mb-3 min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>إرسال تفاصيل الطلب عبر واتساب</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="w-full inline-flex items-center justify-center text-espresso border border-linen hover:bg-sand text-base font-medium px-6 py-3.5 rounded-xl transition-colors cursor-pointer min-h-[48px]"
              >
                العودة للتسوق
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-sand flex items-center justify-center text-cocoa-light mb-5">
                <ShoppingBag className="w-8 h-8 stroke-[1.5]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl font-bold text-espresso mb-2">
                السلة فارغة حالياً
              </h3>
              <p className="text-base text-cocoa max-w-xs mb-7">
                اختر حلوياتك الشرقية المفضلة من القائمة واضغط على «اطلب الآن» لإضافتها هنا.
              </p>
              <a
                href="#products"
                onClick={handleClose}
                className="inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ivory text-base font-medium px-7 py-3 rounded-lg transition-colors min-h-[46px]"
              >
                تصفح الحلويات
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Free delivery hint */}
              <div className="bg-sand rounded-xl px-4 py-3 text-sm text-cocoa">
                {qualifiesFreeDelivery ? (
                  <span>طلبك مؤهل للتوصيل المجاني.</span>
                ) : (
                  <span>
                    أضف{' '}
                    <strong className="text-espresso tabular-nums">
                      {formatPrice(STORE_INFO.freeDeliveryThreshold - subtotal)}
                    </strong>{' '}
                    للحصول على توصيل مجاني.
                  </span>
                )}
              </div>

              {/* Cart items list */}
              <ul className="divide-y divide-linen">
                {items.map(({ key, product, weightLabel, unitPrice, quantity }) => (
                  <li key={key} className="py-4 flex gap-4">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-sand shrink-0">
                      <SafeImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'}`}
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-bold text-espresso leading-tight">
                            {product.name}
                          </h3>
                          <p className="text-sm text-cocoa-light mt-1 tabular-nums">
                            <span>{weightLabel}</span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span>{formatPrice(unitPrice)}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(key)}
                          aria-label={`حذف ${product.name} (${weightLabel})`}
                          className="p-1.5 text-cocoa-light hover:text-espresso transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 mt-3">
                        <div className="inline-flex items-center border border-linen rounded-lg bg-cream">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(key, -1)}
                            aria-label={`تقليل كمية ${product.name} (${weightLabel})`}
                            className="w-9 h-9 inline-flex items-center justify-center text-espresso hover:bg-sand transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span className="w-9 text-center text-base font-bold text-espresso tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(key, 1)}
                            aria-label={`زيادة كمية ${product.name} (${weightLabel})`}
                            className="w-9 h-9 inline-flex items-center justify-center text-espresso hover:bg-sand transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="tabular-nums text-base font-bold text-espresso whitespace-nowrap">
                          {formatPrice(unitPrice * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals summary */}
              <div className="border-t border-linen pt-4 space-y-2 text-base">
                <div className="flex items-center justify-between text-cocoa">
                  <span>المجموع الفرعي</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-cocoa">
                  <span>التوصيل</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'مجاني' : formatPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-lg font-bold text-espresso pt-2 border-t border-linen/70">
                  <span>الإجمالي النهائي</span>
                  <span className="tabular-nums">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Delivery details form */}
              <form
                id="checkout-form"
                onSubmit={handleSubmitOrder}
                className="space-y-4 pt-4 border-t border-linen"
                noValidate
              >
                <h3 className="font-display text-2xl font-bold text-espresso">
                  بيانات التوصيل
                </h3>

                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-medium text-cocoa mb-1.5"
                  >
                    الاسم بالكامل
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="اكتب اسمك"
                    className="w-full px-4 py-3 text-base rounded-lg border border-linen bg-cream text-espresso placeholder:text-cocoa-light/70 focus:border-gold focus:bg-ivory transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-sm font-medium text-cocoa mb-1.5"
                  >
                    رقم التليفون
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0100 000 0000"
                    className="w-full px-4 py-3 text-base text-right rounded-lg border border-linen bg-cream text-espresso placeholder:text-cocoa-light/70 focus:border-gold focus:bg-ivory transition-colors tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-address"
                    className="block text-sm font-medium text-cocoa mb-1.5"
                  >
                    العنوان بالتفصيل
                  </label>
                  <textarea
                    id="customer-address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="المنطقة، الشارع، رقم العقار والشقة"
                    className="w-full px-4 py-3 text-base rounded-lg border border-linen bg-cream text-espresso placeholder:text-cocoa-light/70 focus:border-gold focus:bg-ivory transition-colors resize-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-notes"
                    className="block text-sm font-medium text-cocoa mb-1.5"
                  >
                    ملاحظات إضافية (اختياري)
                  </label>
                  <input
                    id="customer-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثال: تقليل الشربات أو موعد توصيل محدد"
                    className="w-full px-4 py-3 text-base rounded-lg border border-linen bg-cream text-espresso placeholder:text-cocoa-light/70 focus:border-gold focus:bg-ivory transition-colors"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-sm font-medium text-espresso bg-gold-soft/70 border border-gold/40 rounded-lg px-4 py-2.5"
                  >
                    {formError}
                  </p>
                )}

                <p className="text-xs text-cocoa-light">
                  طريقة الدفع: نقداً عند الاستلام
                </p>

                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ivory text-lg font-medium px-6 py-3.5 rounded-xl transition-colors cursor-pointer min-h-[52px] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'جاري تسجيل الطلب...' : 'تأكيد الطلب'}
                  </button>

                  <a
                    href={buildWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-sage hover:bg-sage-hover text-ivory text-base font-medium px-6 py-3.5 rounded-xl transition-colors min-h-[48px]"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>إرسال الطلب عبر واتساب</span>
                  </a>
                </div>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
