# Security Specification — الكنافة النابلسية

## 1. Data Invariants
1. **Default Deny**: All Firestore paths not explicitly matched deny both reads and writes.
2. **PII Protection**: `/orders/{orderId}` stores customer PII (`customerName`, `phone`, `address`, `notes`). Public and non-admin authenticated users may NEVER `get`, `list`, `update`, or `delete` orders.
3. **Validated Guest Order Creation**: Customers can create an order document at `/orders/{orderId}` without signing in, provided the document ID passes `isValidId`, all keys strictly match the allowlist (`hasAll` + `hasOnly`), all strings enforce type/min/max bounds and regex checks where applicable, numeric amounts are bounded and non-negative, `status` is strictly `'new'`, and `createdAt`/`updatedAt` equal `request.time`.
4. **Admin Access**: Only a verified admin (`request.auth.token.email == 'tahamarwa531@gmail.com' && request.auth.token.email_verified == true`, or an existing `/admins/{uid}` marker doc) can read, list, update status, or delete orders.
5. **Immutable Order Fields & Terminal States**: When an admin updates an order, only `status` and `updatedAt` may change (`affectedKeys().hasOnly(['status', 'updatedAt'])`), `updatedAt` must equal `request.time`, and orders in `'delivered'` or `'cancelled'` states remain terminal unless adjusted cleanly via allowed transitions.
6. **No Client Admin Self-Promotion**: `/admins/{adminId}` denies all client writes.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Shadow Field Injection**: Create order with extra ghost field `isVerified: true`.
2. **Forged Order Status on Create**: Create order with `status: "delivered"`.
3. **Client Timestamp Spoofing**: Create order with `createdAt` set to a past client timestamp instead of `request.time`.
4. **ID Poisoning**: Create order with `orderId` containing invalid characters or > 128 bytes.
5. **Negative Total Manipulation**: Create order with `total: -50` or `subtotal: -10`.
6. **Oversized String DoS**: Create order with `address` of 5,000 characters.
7. **Invalid Phone Format**: Create order with `phone: "<script>alert(1)</script>"`.
8. **Empty Order Summary**: Create order with `itemsSummary: ""` or `itemCount: 0`.
9. **Unauthorized PII Read (`get`)**: Non-admin user tries `getDoc(doc(db, 'orders', 'ord_1'))`.
10. **Unauthorized Order Scraping (`list`)**: Unauthenticated or non-admin user tries `getDocs(collection(db, 'orders'))`.
11. **Admin Self-Escalation**: Authenticated user tries `setDoc(doc(db, 'admins', uid), { email: 'attacker@example.com' })`.
12. **Status Value Poisoning on Update**: Admin tries to update `status` to `"invalid_state"` or modify `total`/`customerName` during a status update.
