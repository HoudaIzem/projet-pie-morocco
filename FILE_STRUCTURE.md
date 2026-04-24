# 📂 Project Structure & File Guide

## 📄 Documentation Files

```
QUICKSTART.md          👈 START HERE! البدء السريع
SETUP.md               📖 الدليل الشامل
TROUBLESHOOTING.md     🔧 المشاكل والحلول
API_DOCUMENTATION.md   📡 توثيق الـ API
FIXES_SUMMARY.md       ✅ ملخص جميع الإصلاحات
setup.sh               🤖 سكريبت التلقائي
```

---

## 🏗️ Project Root Files

```
docker-compose.yml     🐳 Docker configuration
nginx.conf             🌐 Nginx web server
setup.sh               🚀 Automated setup script
```

---

## 📁 Backend Directory (`backend/`)

### Configuration
```
.env                   ⚙️  Environment variables (MySQL, Sanctum, etc.)
bootstrap/app.php      🔌 Application bootstrap + middleware config
```

### Application Code
```
app/
├── Http/
│   ├── Controllers/Api/
│   │   ├── AuthController.php          🔐 Login/Register/Logout
│   │   ├── PropertyController.php       🏠 Property CRUD
│   │   ├── BookingController.php        📅 Booking management
│   │   ├── CityController.php           🏙️  Cities list
│   │   └── LostItemController.php       🔍 Lost items
│   ├── Requests/
│   │   ├── RegisterRequest.php          📝 Registration validation
│   │   └── LoginRequest.php             🔑 Login validation
│   ├── Resources/
│   │   └── PropertyResource.php         📦 Property data formatting
│   ├── Middleware/
│   │   └── EnsureEmailIsVerified.php    📧 Email verification check
│   └── Exceptions/
│       └── Handler.php                  ❌ Error handling
├── Models/
│   ├── User.php                         👤 User model
│   ├── Property.php                     🏠 Property model
│   ├── Booking.php                      📅 Booking model
│   ├── City.php                         🏙️  City model
│   ├── LostItem.php                     🔍 Lost item model
│   ├── Review.php                       ⭐ Review model
│   ├── Amenity.php                      🎯 Amenity model
│   ├── Image.php                        🖼️  Image model (polymorphic)
│   └── Claim.php                        📋 Claim model
└── Notifications/
    └── VerifyEmailNotification.php      📧 Email notifications

config/
├── app.php                              ⚙️  App configuration
├── database.php                         🗄️  Database configuration
├── auth.php                             🔐 Authentication configuration
├── sanctum.php                          🛡️  API token configuration
└── permission.php                       🔑 Permission package config

database/
├── migrations/
│   ├── 0001_01_01_000000_create_users_table.php
│   ├── 2026_04_23_201842_create_cities_table.php
│   ├── 2026_04_23_201911_create_properties_table.php
│   ├── 2026_04_23_201915_create_bookings_table.php
│   ├── 2026_04_23_201919_create_lost_items_table.php
│   ├── 2026_04_23_201920_create_claims_table.php
│   ├── 2026_04_23_201921_create_notifications_table.php
│   └── 2026_04_23_210000_add_description_to_cities_table.php 🆕
├── seeders/
│   ├── DatabaseSeeder.php               🌱 Main seeder
│   ├── PermissionSeeder.php             🆕 Roles & permissions
│   └── CitySeeder.php                   🆕 Cities data
└── factories/
    └── UserFactory.php                  🏭 User factory

routes/
├── api.php                              📡 API routes
├── web.php                              🌐 Web routes
└── console.php                          💻 Console commands

storage/
├── app/                                 📁 File storage
├── logs/                                📝 Application logs
└── framework/                           ⚙️  Framework files

public/
├── index.php                            🎯 Entry point
└── robots.txt                           🤖 SEO

tests/
├── Feature/                             🧪 Feature tests
├── Unit/                                🧪 Unit tests
└── TestCase.php                         🧪 Base test class
```

---

## 📁 Frontend Directory (`frontend/`)

### Configuration
```
.env                   ⚙️  Environment variables (API URL)
vite.config.js         🔧 Vite build configuration
tailwind.config.js     🎨 Tailwind CSS configuration
eslint.config.js       📝 ESLint configuration
```

### Application Code
```
src/
├── App.jsx                              📱 Main app component
├── main.jsx                             🎯 Entry point
├── index.css                            🎨 Global styles
├── App.css                              🎨 App styles
├── api/
│   └── axios.js                         🔗 API client
├── context/
│   └── AuthContext.jsx                  🔐 Authentication context
├── components/
│   ├── Navbar.jsx                       🧭 Navigation bar
│   ├── Footer.jsx                       📌 Footer
│   └── PropertyCard.jsx                 🎴 Property card
├── pages/
│   ├── Home.jsx                         🏠 Home page
│   ├── Search.jsx                       🔍 Property search
│   ├── PropertyDetails.jsx              📄 Property details
│   ├── Login.jsx                        🔓 Login page
│   ├── Register.jsx                     📝 Registration page
│   ├── Dashboard.jsx                    📊 User dashboard
│   └── LostAndFound.jsx                 🔍 Lost items page
├── hooks/                               🎣 Custom React hooks
├── utils/                               🛠️  Utility functions
├── i18n/                                🌍 Internationalization
└── assets/                              🖼️  Images & static files
```

---

## 🔑 Key Files Explained

### Security-Related
- `app/Http/Middleware/EnsureEmailIsVerified.php` - Email verification check
- `app/Http/Requests/RegisterRequest.php` - Strong password validation
- `bootstrap/app.php` - Rate limiting configuration
- `app/Exceptions/Handler.php` - Security error handling

### Database-Related
- `database/seeders/PermissionSeeder.php` - Admin, Owner, User roles
- `database/seeders/CitySeeder.php` - 10 Moroccan cities
- `database/seeders/DatabaseSeeder.php` - Test users

### API-Related
- `routes/api.php` - All API endpoints with permissions
- `app/Http/Controllers/Api/AuthController.php` - Authentication
- `app/Models/` - All database models

### Frontend-Related
- `src/context/AuthContext.jsx` - Authentication state
- `src/api/axios.js` - API communication
- `src/pages/` - All page components

---

## 📊 Configuration Files

| File | Purpose |
|------|---------|
| `docker-compose.yml` | Services: Backend, Frontend, MySQL, Redis, Nginx |
| `nginx.conf` | Web server routing to PHP-FPM |
| `backend/.env` | Database, Sanctum, email config |
| `frontend/.env` | API URL configuration |
| `setup.sh` | Automated setup script |

---

## 🗂️ Directory Permissions

```
storage/          → 775 (writable by app)
bootstrap/cache/  → 775 (writable by app)
public/           → 755 (readable by web server)
```

---

## 📖 How to Use This Structure

### Finding Something?

**"How do I add a new API endpoint?"**
1. Create method in `app/Http/Controllers/Api/*Controller.php`
2. Add validation in `app/Http/Requests/*Request.php`
3. Add route in `routes/api.php`
4. Check `API_DOCUMENTATION.md`

**"How do I add a new database table?"**
1. Create migration: `php artisan make:migration create_table_name`
2. Add model: `php artisan make:model ModelName -m`
3. Update relationships in models
4. Run seeder if needed

**"How do I add a new page?"**
1. Create page in `frontend/src/pages/PageName.jsx`
2. Add route in `App.jsx`
3. Create components if needed in `frontend/src/components/`
4. Add styles in component file

**"How do I fix a bug?"**
1. Check backend logs: `docker-compose logs -f backend`
2. Check frontend console: `F12` in browser
3. Check database: `TROUBLESHOOTING.md`

---

## 🔄 Common Development Tasks

```bash
# Run migration
docker-compose exec backend php artisan make:migration name

# Create model
docker-compose exec backend php artisan make:model ModelName -m

# Create controller
docker-compose exec backend php artisan make:controller Api/ControllerName

# Create request
docker-compose exec backend php artisan make:request RequestName

# Clear cache
docker-compose exec backend php artisan cache:clear

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Database shell
docker-compose exec db mysql -u user -p morocco_stay
```

---

**Navigation Tips:**
- Start with `QUICKSTART.md` for setup
- Check `API_DOCUMENTATION.md` for endpoints
- Use `TROUBLESHOOTING.md` for issues
- Read `SETUP.md` for detailed explanations
