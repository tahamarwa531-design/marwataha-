import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  collection,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const ADMIN_EMAIL = 'tahamarwa531@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export async function signInWithGooglePopup() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider);
}

export async function signOutAdmin() {
  return signOut(auth);
}

export type OrderStatus = 'new' | 'preparing' | 'delivered' | 'cancelled';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: 'جديد',
  preparing: 'قيد التجهيز',
  delivered: 'تم التسليم',
  cancelled: 'ملغي',
};

export interface NewOrderPayload {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  notes: string;
  itemsSummary: string;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface StoredOrder extends NewOrderPayload {
  id: string;
  status: OrderStatus;
  createdAt: Date | null;
}

const ARABIC_DIGITS_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
};

export function normalizePhoneForValidation(raw: string): string {
  return raw
    .replace(/[٠-٩۰-۹]/g, (digit) => ARABIC_DIGITS_MAP[digit] ?? digit)
    .trim();
}

export function validateOrderPayload(input: NewOrderPayload): string | null {
  const name = input.customerName.trim();
  const phone = normalizePhoneForValidation(input.phone);
  const address = input.address.trim();

  if (name.length < 2 || name.length > 100) {
    return 'من فضلك أدخل الاسم بشكل صحيح (حرفين على الأقل).';
  }
  if (!/^[0-9+\-\s()]{7,25}$/.test(phone)) {
    return 'من فضلك أدخل رقم تليفون صحيح.';
  }
  if (address.length < 4 || address.length > 300) {
    return 'من فضلك أدخل العنوان بالتفصيل.';
  }
  if (input.itemCount < 1) {
    return 'السلة فارغة حالياً.';
  }
  return null;
}

export async function createOrderInFirestore(
  input: NewOrderPayload
): Promise<string> {
  const safeOrderNumber = input.orderNumber.replace(/[^0-9]/g, '').slice(0, 10);
  const orderId = `ord_${safeOrderNumber}_${Date.now()}`;
  const path = `orders/${orderId}`;

  const docData = {
    orderNumber: safeOrderNumber,
    customerName: input.customerName.trim().slice(0, 100),
    phone: normalizePhoneForValidation(input.phone).slice(0, 25),
    address: input.address.trim().slice(0, 300),
    notes: input.notes.trim().slice(0, 300),
    itemsSummary: input.itemsSummary.trim().slice(0, 2000),
    itemCount: Math.max(1, Math.min(200, Math.round(input.itemCount))),
    subtotal: Math.max(0, Math.min(100000, Math.round(input.subtotal))),
    deliveryFee: Math.max(0, Math.min(1000, Math.round(input.deliveryFee))),
    total: Math.max(0, Math.min(101000, Math.round(input.subtotal) + Math.round(input.deliveryFee))),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'orders', orderId), docData);
    return orderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchOrdersFromFirestore(): Promise<StoredOrder[]> {
  if (!auth.currentUser) return [];
  const path = 'orders';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((snap) => {
      const data = snap.data();
      const rawCreatedAt = data.createdAt;
      const createdAt =
        rawCreatedAt instanceof Timestamp ? rawCreatedAt.toDate() : null;
      return {
        id: snap.id,
        orderNumber: String(data.orderNumber ?? ''),
        customerName: String(data.customerName ?? ''),
        phone: String(data.phone ?? ''),
        address: String(data.address ?? ''),
        notes: String(data.notes ?? ''),
        itemsSummary: String(data.itemsSummary ?? ''),
        itemCount: Number(data.itemCount ?? 0),
        subtotal: Number(data.subtotal ?? 0),
        deliveryFee: Number(data.deliveryFee ?? 0),
        total: Number(data.total ?? 0),
        status: (data.status as OrderStatus) ?? 'new',
        createdAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateOrderStatusInFirestore(
  orderId: string,
  status: OrderStatus
): Promise<void> {
  const path = `orders/${orderId}`;
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
