# Featured Stays Implementation

## Overview
تم إضافة ميزة **Featured Stays** (عقارات مختارة) إلى منصة MoroccoStay.

## التغييرات المنفذة

### 1. Backend Changes

#### Migration
- **ملف**: `database/migrations/2026_04_24_000001_add_featured_to_properties_table.php`
- أضاف حقل `featured` boolean إلى جدول properties

#### Controller
- **ملف**: `app/Http/Controllers/Api/PropertyController.php`
- أضاف method جديد `featured()` يسترجع أفضل 8 عقارات مميزة

#### Routes
- **ملف**: `routes/api.php`
- أضاف endpoint جديد: `GET /api/properties/featured`

#### Database Seeder
- **ملف**: `database/seeders/PropertySeeder.php`
- ينشئ 5 عقارات مميزة تلقائياً عند تشغيل المشروع

### 2. Frontend Changes

#### Home Page
- **ملف**: `frontend/src/pages/Home.jsx`
- تحديث لتحميل العقارات المميزة من endpoint جديد
- تحسين معالجة الأخطاء والحالات الفارغة
- إضافة رسالة تحميل أفضل

#### Translations
- **ملف**: `frontend/src/i18n/config.js`
- أضاف 3 ترجمات جديدة:
  - `loading`: "Loading..." (EN)
  - `view_all`: "View All" (EN)
  - `properties`: "Properties" (EN)
  - مع ترجمات FR و AR

## API Endpoint

### GET /api/properties/featured
استرجاع العقارات المميزة

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": {
        "en": "Luxury Riad in Medina",
        "fr": "Riad de luxe dans la Médina",
        "ar": "رياض فاخر في المدينة"
      },
      "type": "riad",
      "price_per_night": 150,
      "rooms": 4,
      "bathrooms": 3,
      "city": { ... },
      "images": [ ... ]
    },
    ...
  ]
}
```

## كيفية الاستخدام

### تشغيل المشروع

1. **تطبيق Migration:**
```bash
php artisan migrate
```

2. **تشغيل Seeders:**
```bash
php artisan db:seed
```

### جعل عقار مميز (Admin Only)

من خلال Dashboard أو عبر API:
```bash
PATCH /api/properties/{id}
{
  "featured": true
}
```

### عرض العقارات المميزة

في الـ Frontend تلقائياً عند دخول الصفحة الرئيسية:
- يتم تحميل أفضل 8 عقارات مميزة
- يتم عرضها في grid layout responsive
- مع معالجة states (loading, empty, error)

## الملفات المعدلة/المنشأة

### Backend
- ✅ Migration: `2026_04_24_000001_add_featured_to_properties_table.php` (جديد)
- ✅ PropertySeeder: `database/seeders/PropertySeeder.php` (جديد)
- ✅ PropertyController: `app/Http/Controllers/Api/PropertyController.php` (معدل)
- ✅ routes/api.php (معدل)
- ✅ DatabaseSeeder: `database/seeders/DatabaseSeeder.php` (معدل)

### Frontend
- ✅ Home.jsx: `frontend/src/pages/Home.jsx` (معدل)
- ✅ i18n: `frontend/src/i18n/config.js` (معدل)

## Test Data

عند تشغيل الـ seeder، يتم إنشاء 5 عقارات مميزة:

1. **Luxury Riad in Medina** - Marrakech - 150 DH/night
2. **Modern Villa with Pool** - Agadir - 200 DH/night
3. **Cozy Apartment in City Center** - Fez - 80 DH/night
4. **Traditional House with Terrace** - Chefchaouen - 120 DH/night
5. **Budget-Friendly Hostel** - Marrakech - 35 DH/night

## Next Steps

- إضافة admin dashboard لإدارة الـ featured properties
- إضافة filters للعقارات المميزة (by type, price range, etc.)
- إضافة analytics لمتابعة performance العقارات المميزة
- إضافة sort options (recent, most viewed, top rated)
