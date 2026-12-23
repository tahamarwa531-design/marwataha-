# دليل تشغيل ونشر موقع «الكنافة النابلسية» على Firebase

## ملفات الربط والتشغيل
- `firebase-applet-config.json`: إعدادات الربط بمشروع Firebase وقاعدة بيانات Firestore.
- `firebase.json`: إعدادات الاستضافة (Firebase Hosting) وقاعدة البيانات والقواعد الأمنية.
- `.firebaserc`: معرف المشروع الافتراضي (`gen-lang-client-0179110104`).
- `firestore.rules`: قواعد أمان Firestore لحماية بيانات العملاء وحفظ الطلبات.
- `src/lib/firebase.ts`: تهيئة Firebase SDK (`db` و `auth`) ومعالج الأخطاء واختبار الاتصال.
- `package.json`: أوامر التشغيل والبناء.

## التشغيل محلياً على جهازك
1. ثبّت الحزم:
   ```bash
   npm install
   ```
2. شغّل نسخة التطوير:
   ```bash
   npm run dev
   ```
3. أنشئ نسخة الإنتاج (مجلد `dist`):
   ```bash
   npm run build
   ```

## النشر على Firebase Hosting
1. ثبّت أداة Firebase CLI (مرة واحدة):
   ```bash
   npm install -g firebase-tools
   ```
2. سجّل الدخول إلى حسابك:
   ```bash
   firebase login
   ```
3. ابنِ المشروع ثم انشره:
   ```bash
   npm run build
   firebase deploy
   ```
   (لنشر الموقع فقط: `firebase deploy --only hosting` — لنشر القواعد فقط: `firebase deploy --only firestore:rules`)

## عرض طلبات العملاء
- يتم حفظ كل طلب يؤكده الزبون من سلة الشراء تلقائياً داخل مجموعة `orders` في Firestore.
- لمتابعة الطلبات، اضغط على رابط **«إدارة الطلبات»** أسفل الصفحة وسجّل الدخول بحساب Google المصرّح له (`tahamarwa531@gmail.com`).
