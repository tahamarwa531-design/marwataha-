import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ClipboardList, LogOut, RefreshCw, X } from 'lucide-react';
import {
  ADMIN_EMAIL,
  ORDER_STATUS_LABELS,
  auth,
  fetchOrdersFromFirestore,
  signInWithGooglePopup,
  signOutAdmin,
  updateOrderStatusInFirestore,
  type OrderStatus,
  type StoredOrder,
} from '../lib/firebase';
import { formatPrice } from '../data/products';

interface OrdersAdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: OrderStatus[] = [
  'new',
  'preparing',
  'delivered',
  'cancelled',
];

export function OrdersAdminDrawer({ isOpen, onClose }: OrdersAdminDrawerProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const isAuthorizedAdmin =
    Boolean(user?.emailVerified) && user?.email === ADMIN_EMAIL;

  const loadOrders = useCallback(async () => {
    if (!authReady || !isAuthorizedAdmin) return;
    setLoading(true);
    setErrorMessage(null);
    try {
      const list = await fetchOrdersFromFirestore();
      setOrders(list);
    } catch {
      setErrorMessage('تعذر تحميل الطلبات حالياً. حاول التحديث مرة أخرى.');
    } finally {
      setLoading(false);
    }
  }, [authReady, isAuthorizedAdmin]);

  useEffect(() => {
    if (isOpen && authReady && isAuthorizedAdmin) {
      void loadOrders();
    }
  }, [isOpen, authReady, isAuthorizedAdmin, loadOrders]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setErrorMessage(null);
    try {
      await signInWithGooglePopup();
    } catch {
      setErrorMessage('تعذر تسجيل الدخول بحساب Google. حاول مرة أخرى.');
    }
  };

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    setUpdatingId(orderId);
    setErrorMessage(null);
    try {
      await updateOrderStatusInFirestore(orderId, nextStatus);
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: nextStatus } : order
        )
      );
    } catch {
      setErrorMessage('تعذر تحديث حالة الطلب. تأكد من الصلاحيات وحاول مرة أخرى.');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="إدارة الطلبات"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-espresso/40 backdrop-blur-[2px]"
      />

      <aside className="relative z-10 w-full max-w-xl bg-ivory h-full flex flex-col shadow-2xl border-r border-linen">
        {/* Header */}
        <div className="px-6 py-5 border-b border-linen bg-cream flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ClipboardList className="w-5 h-5 text-gold" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-espresso">
              إدارة الطلبات
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {isAuthorizedAdmin && (
              <button
                type="button"
                onClick={() => void loadOrders()}
                disabled={loading}
                aria-label="تحديث الطلبات"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-cocoa hover:text-espresso hover:bg-sand transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-cocoa hover:text-espresso hover:bg-sand transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {!authReady ? (
            <p className="text-center text-cocoa py-12">جاري التحقق...</p>
          ) : !user ? (
            <div className="py-12 text-center space-y-5 max-w-sm mx-auto">
              <h3 className="font-display text-3xl font-bold text-espresso">
                دخول إدارة المحل
              </h3>
              <p className="text-base text-cocoa leading-relaxed">
                سجّل الدخول بحساب Google المصرّح له لعرض طلبات العملاء وتحديث حالتها.
              </p>
              {errorMessage && (
                <p className="text-sm text-espresso bg-gold-soft/70 border border-gold/40 rounded-lg px-4 py-2.5">
                  {errorMessage}
                </p>
              )}
              <button
                type="button"
                onClick={() => void handleSignIn()}
                className="w-full bg-gold hover:bg-gold-hover text-ivory text-base font-medium px-6 py-3.5 rounded-xl transition-colors cursor-pointer min-h-[48px]"
              >
                تسجيل الدخول بحساب Google
              </button>
            </div>
          ) : !isAuthorizedAdmin ? (
            <div className="py-12 text-center space-y-5 max-w-sm mx-auto">
              <h3 className="font-display text-3xl font-bold text-espresso">
                غير مصرح بالدخول
              </h3>
              <p className="text-base text-cocoa leading-relaxed">
                الحساب الحالي ({user.email}) غير مخوّل بعرض طلبات العملاء.
              </p>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="inline-flex items-center justify-center gap-2 border border-linen text-espresso hover:bg-sand px-6 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>تسجيل الخروج</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-linen text-sm text-cocoa">
                <span className="truncate">{user.email}</span>
                <button
                  type="button"
                  onClick={() => void signOutAdmin()}
                  className="inline-flex items-center gap-1.5 text-cocoa hover:text-espresso whitespace-nowrap cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>خروج</span>
                </button>
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="text-sm text-espresso bg-gold-soft/70 border border-gold/40 rounded-lg px-4 py-2.5"
                >
                  {errorMessage}
                </p>
              )}

              {loading && orders.length === 0 ? (
                <p className="text-center text-cocoa py-10">جاري تحميل الطلبات...</p>
              ) : orders.length === 0 ? (
                <div className="text-center py-12">
                  <h3 className="font-display text-2xl font-bold text-espresso mb-2">
                    لا توجد طلبات مسجلة بعد
                  </h3>
                  <p className="text-base text-cocoa">
                    أي طلب جديد يؤكده العميل من السلة سيظهر هنا مباشرة.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {orders.map((order) => (
                    <li
                      key={order.id}
                      className="bg-cream border border-linen rounded-xl p-5 space-y-3"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div>
                          <span className="font-display text-2xl font-bold text-espresso tabular-nums">
                            #{order.orderNumber}
                          </span>
                          <span className="mx-2 text-cocoa-light" aria-hidden="true">·</span>
                          <span className="text-base font-medium text-espresso">
                            {order.customerName}
                          </span>
                        </div>
                        <span className="tabular-nums text-lg font-bold text-espresso whitespace-nowrap">
                          {formatPrice(order.total)}
                        </span>
                      </div>

                      <div className="text-sm text-cocoa space-y-1">
                        <p>
                          <span className="text-cocoa-light">التليفون: </span>
                          <a
                            href={`tel:${order.phone}`}
                            dir="ltr"
                            className="font-medium text-espresso hover:text-gold tabular-nums"
                          >
                            {order.phone}
                          </a>
                        </p>
                        <p>
                          <span className="text-cocoa-light">العنوان: </span>
                          <span className="text-espresso">{order.address}</span>
                        </p>
                        {order.notes && (
                          <p>
                            <span className="text-cocoa-light">ملاحظات: </span>
                            <span className="text-espresso">{order.notes}</span>
                          </p>
                        )}
                        {order.createdAt && (
                          <p className="text-xs text-cocoa-light tabular-nums pt-0.5">
                            {order.createdAt.toLocaleString('ar-EG')}
                          </p>
                        )}
                      </div>

                      <pre className="whitespace-pre-wrap font-sans text-sm text-espresso bg-ivory border border-linen/80 rounded-lg p-3 leading-relaxed">
                        {order.itemsSummary}
                      </pre>

                      <div className="pt-2 flex items-center justify-between gap-3">
                        <label
                          htmlFor={`status-${order.id}`}
                          className="text-sm text-cocoa-light whitespace-nowrap"
                        >
                          حالة الطلب
                        </label>
                        <select
                          id={`status-${order.id}`}
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(e) =>
                            void handleStatusChange(
                              order.id,
                              e.target.value as OrderStatus
                            )
                          }
                          className="px-3 py-2 text-sm font-medium rounded-lg border border-linen bg-ivory text-espresso focus:border-gold cursor-pointer disabled:opacity-50"
                        >
                          {STATUS_OPTIONS.map((statusOption) => (
                            <option key={statusOption} value={statusOption}>
                              {ORDER_STATUS_LABELS[statusOption]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
