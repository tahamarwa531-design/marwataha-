/**
 * Security Rules Test Suite Specification (Dirty Dozen Payloads)
 * Intended for local execution with @firebase/rules-unit-testing against the Firestore emulator.
 */

export const VALID_ORDER_SAMPLE = {
  orderNumber: '1234',
  customerName: 'أحمد محمد',
  phone: '01007175732',
  address: 'الفيوم - المسلة - بجوار مطعم مفرح',
  notes: 'تقليل الشربات',
  itemsSummary: '- كنافة نابلسية (كيلو) — 1 × 280 ج.م = 280 ج.م',
  itemCount: 1,
  subtotal: 280,
  deliveryFee: 35,
  total: 315,
  status: 'new',
};

export const DIRTY_DOZEN_CASES = [
  { id: 1, name: 'Shadow field injection (isVerified: true)', expected: 'PERMISSION_DENIED' },
  { id: 2, name: 'Forged status on create (status: delivered)', expected: 'PERMISSION_DENIED' },
  { id: 3, name: 'Client timestamp spoofing (createdAt != request.time)', expected: 'PERMISSION_DENIED' },
  { id: 4, name: 'ID poisoning (orderId > 128 chars or invalid chars)', expected: 'PERMISSION_DENIED' },
  { id: 5, name: 'Negative total/subtotal manipulation', expected: 'PERMISSION_DENIED' },
  { id: 6, name: 'Oversized address string (> 300 chars)', expected: 'PERMISSION_DENIED' },
  { id: 7, name: 'Invalid phone format (<script> injection)', expected: 'PERMISSION_DENIED' },
  { id: 8, name: 'Empty itemsSummary or itemCount < 1', expected: 'PERMISSION_DENIED' },
  { id: 9, name: 'Non-admin single-order PII get', expected: 'PERMISSION_DENIED' },
  { id: 10, name: 'Unauthenticated/non-admin orders list scraping', expected: 'PERMISSION_DENIED' },
  { id: 11, name: 'Admin self-escalation write to /admins/{uid}', expected: 'PERMISSION_DENIED' },
  { id: 12, name: 'Invalid status or modified total on admin update', expected: 'PERMISSION_DENIED' },
] as const;
