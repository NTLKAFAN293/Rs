# آر سكريبتس - RScripts Arabic

## نظرة عامة
نسخة عربية كاملة من موقع RScripts.net لمشاركة وإيجاد سكريبتات Roblox. المنصة توفر واجهة مستخدم عربية كاملة مع دعم RTL (الكتابة من اليمين لليسار) وتصميم احترافي بنمط الألعاب.

## الحالة الحالية
✅ MVP مكتمل - الموقع يعمل بشكل كامل

## الميزات الرئيسية
- واجهة رئيسية عربية كاملة مع دعم RTL
- عرض شبكة السكريبتات مع البطاقات التفاعلية
- نظام بحث متقدم مع فلترة
- صفحة تفاصيل السكريبت مع عرض الكود
- نظام رفع السكريبتات
- تصميم داكن احترافي بنمط الألعاب

## بنية المشروع
```
├── client/               # الواجهة الأمامية (React + Vite)
│   ├── src/
│   │   ├── components/   # المكونات القابلة لإعادة الاستخدام
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── ScriptCard.tsx
│   │   │   ├── ScriptFilters.tsx
│   │   │   ├── ScriptGrid.tsx
│   │   │   ├── TabNavigation.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/        # صفحات التطبيق
│   │   │   ├── Home.tsx
│   │   │   ├── ScriptDetail.tsx
│   │   │   └── Upload.tsx
│   │   ├── App.tsx
│   │   └── index.css     # التنسيقات مع دعم RTL
├── server/               # الخلفية (Express)
│   ├── routes.ts         # نقاط API
│   └── storage.ts        # تخزين البيانات في الذاكرة
├── shared/               # الأنواع المشتركة
│   └── schema.ts         # تعريفات البيانات
└── design_guidelines.md  # إرشادات التصميم
```

## التقنيات المستخدمة
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, TypeScript
- **State Management**: TanStack Query
- **Routing**: Wouter
- **Styling**: Tailwind CSS مع دعم RTL

## تشغيل المشروع
```bash
npm run dev
```

## API Endpoints
- `GET /api/stats` - إحصائيات الموقع
- `GET /api/scripts` - قائمة السكريبتات مع الفلترة
- `GET /api/scripts/:id` - تفاصيل سكريبت معين
- `POST /api/scripts` - إضافة سكريبت جديد

## تفضيلات المستخدم
- تصميم داكن بنمط الألعاب
- واجهة عربية كاملة
- دعم RTL
