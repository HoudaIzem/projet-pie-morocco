# 🚀 Quick Start - الشروع السريع

## الخطوة 1: تشغيل Docker 🐳
```bash
docker-compose up -d
sleep 10
```

## الخطوة 2: إعداد قاعدة البيانات 🗄️
```bash
docker-compose exec backend php artisan migrate --force
docker-compose exec backend php artisan db:seed --class=PermissionSeeder
docker-compose exec backend php artisan db:seed --class=CitySeeder
docker-compose exec backend php artisan db:seed --class=DatabaseSeeder
```

## الخطوة 3: الدخول 🔓
**اختر حسابك**:
- Admin: `admin@moroccostay.com` / `Admin@123456`
- Owner: `owner@moroccostay.com` / `Owner@123456`
- User: `user@moroccostay.com` / `User@123456`

## الخطوة 4: الرابط 🌐
- Frontend: **http://localhost:3000**
- API: **http://localhost:8000/api**
- Database: **localhost:3306** (user/root)

---

## 🔧 مشاكل شائعة

### منفذ مستخدم؟
```bash
# تغيير المنفذ في docker-compose.yml
# من "8000:80" إلى "8001:80"
```

### الحاويات لم تبدأ؟
```bash
docker-compose down && docker-compose up -d --build
```

### خطأ قاعدة البيانات؟
```bash
docker-compose exec backend php artisan migrate:reset
docker-compose exec backend php artisan migrate --force
```

---

## 📚 دليل كامل
اقرأ **SETUP.md** للمزيد من التفاصيل
