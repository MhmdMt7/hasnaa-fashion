# حسناء | HASNAA — Curated Elegance (Next.js App Router)

متجر **حسناء | HASNAA** مبني باستخدام **Next.js 14 (App Router)** و **TypeScript** و **Tailwind CSS** لتحقيق أفضل أداء وأرشفة لمحركات البحث (SEO).

## المميزات الرئيسية
- **SEO متكامل:** صفحات منتجات مستقلة (`/products/[slug]`)، `generateMetadata` ديناميكي، بيانات مهيكلة `JSON-LD` للمنتجات والمتجر، مع `sitemap.xml` و`robots.txt`.
- **دعم ثنائي اللغة (عربي / إنجليزي):** تبديل فوري بين RTL وLTR مع حفظ التفضيل.
- **الوضع النهاري والليلي (Light / Dark Mode):** بدون وميض عند التحميل.
- **سلة تسوق ومفضلة محفوظة:** تخزين تلقائي في `localStorage` مع كود خصم `HASNAA10` وشريط الشحن المجاني.
- **بوابة دفع 3 خطوات + API Route:** نقطة اتصال جاهزة `/api/orders` للربط لاحقاً بقاعدة بيانات وبوابة دفع حقيقية.

## التشغيل محلياً
```bash
npm install
npm run dev
```
ثم افتح المتصفح على `http://localhost:3000`.

## النشر على Vercel
1. ارفع المشروع إلى مستودع GitHub (مثل `hasnaa-store`).
2. اربط المستودع في [Vercel](https://vercel.com) وأضف متغير البيئة `NEXT_PUBLIC_SITE_URL` برابط موقعك النهائي.
3. اضغط **Deploy**.
