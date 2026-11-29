# Generic Playwright Framework

فريم ورك Playwright مرن وقابل لإعادة الاستخدام يعتمد على JSON config. يمكن استخدامه لأي موديول في النظام بمجرد تغيير ملف config.

## 📁 هيكل المشروع

```
TestCases/
├── config/
│   └── pages.json          # ملف التكوين الرئيسي - هنا تغير الصفحات
├── pages/
│   ├── base.page.ts        # الصفحة الأساسية مع Bug Detection
│   ├── sync.page.ts        # صفحة المزامنة (مثل البصمة)
│   ├── report.page.ts      # صفحة التقارير (مثل استعلام المرتبات)
│   ├── master.page.ts      # صفحة Master Data (للاستخدام المستقبلي)
│   ├── list.page.ts        # صفحة القوائم (للاستخدام المستقبلي)
│   └── pageFactory.ts      # Factory Pattern لإنشاء الصفحات
├── tests/
│   ├── auth.setup.ts       # إعداد Authentication
│   └── allPages.spec.ts    # الاختبارات الديناميكية
└── playwright.config.ts     # إعدادات Playwright
```

## 🚀 طريقة الاستخدام

### 1. تشغيل Authentication (مرة واحدة فقط)

```bash
npx playwright test --project=setup
```

### 2. تشغيل جميع الاختبارات

```bash
npx playwright test
```

### 3. تشغيل في UI Mode

```bash
npx playwright test --project=chromium --ui
```

### 4. عرض HTML Report

```bash
npx playwright show-report
```

## 📝 إضافة صفحات جديدة

لتغيير الموديول، عدل ملف `config/pages.json` فقط:

### مثال: موديول المبيعات

```json
[
  {
    "name": "تصنيفات الزبائن",
    "url": "/Sales/CustomerCategories",
    "type": "master",
    "buttons": ["إضافة تصنيف", "تعديل", "حذف"],
    "cards": [],
    "hasSearch": true
  },
  {
    "name": "إرجاع مبيعات بدون فاتورة",
    "url": "/Sales/SalesWithoutInvoice",
    "type": "list",
    "cards": ["إجمالي المرتجعات", "قيمة الإرجاع"],
    "hasTable": true,
    "hasExport": true
  }
]
```

### أنواع الصفحات المدعومة

- **sync**: صفحات المزامنة (مثل البصمة)
- **report**: صفحات التقارير (مثل استعلام المرتبات)
- **master**: صفحات Master Data (للاستخدام المستقبلي)
- **list**: صفحات القوائم (للاستخدام المستقبلي)

## 🔍 الميزات

### 1. Bug Detection تلقائي
- ✅ تتبع أخطاء API (status >= 400)
- ✅ تتبع أخطاء JavaScript Console
- ✅ تتبع رسائل الخطأ في Toasts
- ✅ تسجيل تفصيلي للـ BUG مع URL والوقت

### 2. التحقق من الحسابات
- ✅ التحقق من صحة العمليات الحسابية في التقارير
- ✅ التحقق من أن الكروت لا تحتوي على 0 عندما الجدول فارغ
- ✅ التحقق من عدم وجود NaN في الأرقام

### 3. Authentication موحد
- ✅ يتم حفظ حالة الدخول في `playwright/.auth/user.json`
- ✅ جميع الاختبارات تبدأ وهي مسجلة الدخول
- ✅ لا حاجة لتكرار كود login في كل test

### 4. HTML Reporter
- ✅ تقرير HTML تفاعلي
- ✅ سجلات شاملة لكل test
- ✅ لقطات شاشة للفشل

## 🎯 الاختبارات الديناميكية

لكل صفحة في config، يتم تشغيل الاختبارات التالية تلقائياً:

1. **الصفحة بتفتح بنجاح** - التحقق من URL
2. **الكروت فيها أرقام صحيحة** - التحقق من عدم وجود 0 أو NaN
3. **البحث شغال** - اختبار البحث
4. **الفلاتر/الأزرار شغالة** - اختبار الأزرار والفلاتر
5. **الحسابات صحيحة** - للصفحات من نوع report فقط
6. **المزامنة شغالة** - للصفحات من نوع sync فقط
7. **لا يوجد أخطاء في الصفحة** - Bug Detection

## 🔧 Customization

### إضافة صفحة جديدة

1. عدل `config/pages.json` وأضف الصفحة الجديدة
2. إذا كانت نوع جديد، أنشئ Page Class جديد في `pages/`
3. أضف النوع الجديد في `PageFactory.create()`
4. شغل الاختبارات!

### إضافة اختبار جديد

عدل `tests/allPages.spec.ts` وأضف test جديد داخل loop:

```typescript
test(`اختبار جديد`, async ({ page }) => {
  // كود الاختبار
});
```

## 📊 مثال الإخراج

```
✅ Cards are valid: 8, 18100, 520, 1226.76, 17393.24
✅ Calculations validated successfully
✅ No bugs detected
```

## 🚨 Bug Reporting

عندما يتم اكتشاف bug، سيتم طباعة:

```
🚨 BUG FOUND في [اسم الصفحة] - [السبب] - Details: [التفاصيل] - URL: [رابط الصفحة] - Time: [الوقت]
```

## 💡 نصائح

1. دائماً شغل `--project=setup` أولاً قبل تشغيل الاختبارات
2. استخدم `--ui` لتشغيل الاختبارات في UI Mode
3. افتح HTML Report لرؤية تفاصيل الفشل
4. عدل فقط `config/pages.json` لتغيير الموديولات
5. الفريم ورك يدعم اللغة العربية والإنجليزية

## 📦 Dependencies

- Playwright
- TypeScript
- Node.js

## 📄 License

MIT
