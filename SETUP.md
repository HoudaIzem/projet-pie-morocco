# 🇲🇦 Morocco Stay - Platform Setup Guide

## 📋 Project Overview

Morocco Stay is a comprehensive tourism and property rental platform built with:
- **Backend**: Laravel 13 (PHP 8.3) with Sanctum authentication
- **Frontend**: React 19 with Vite
- **Database**: MySQL 8.0
- **Containerization**: Docker & Docker Compose

---

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose installed
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd projet\ pie\ Morocco
```

### 2. Configure Environment Files
```bash
# Backend .env is already configured
# Frontend .env is already configured
```

### 3. Start Docker Containers
```bash
docker-compose up -d
```

### 4. Run Initial Setup
```bash
# Connect to backend container
docker-compose exec backend bash

# Generate APP_KEY
php artisan key:generate

# Run migrations
php artisan migrate --force

# Seed permissions and roles
php artisan db:seed --class=PermissionSeeder

# Create test data (optional)
php artisan db:seed --class=CitySeeder

# Exit container
exit
```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Database**: localhost:3306

---

## 🔧 Project Structure

```
project/
├── backend/                          # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/Api/    # API controllers
│   │   ├── Http/Requests/           # Form request validation
│   │   ├── Models/                   # Eloquent models
│   │   ├── Notifications/           # Email notifications
│   │   └── Exceptions/              # Exception handlers
│   ├── database/
│   │   ├── migrations/              # Database migrations
│   │   ├── seeders/                 # Database seeders
│   │   └── factories/               # Model factories
│   ├── routes/api.php               # API routes
│   └── bootstrap/app.php            # App configuration
├── frontend/                         # React application
│   ├── src/
│   │   ├── components/              # React components
│   │   ├── pages/                   # Page components
│   │   ├── context/                 # React context (Auth)
│   │   ├── api/                     # Axios instance
│   │   ├── i18n/                    # Internationalization
│   │   └── App.jsx                  # Main app component
│   └── vite.config.js               # Vite configuration
├── nginx.conf                       # Nginx configuration
└── docker-compose.yml               # Docker Compose configuration
```

---

## 🔐 Authentication

### Registration
```bash
POST /api/register
Content-Type: application/json

{
  "name": "User Name",
  "email": "user@example.com",
  "password": "SecurePass123!@#",
  "password_confirmation": "SecurePass123!@#",
  "role": "user",  # or "owner"
  "city_id": 1,
  "phone": "+212-600000000"
}
```

**Password Requirements**:
- Minimum 12 characters
- Must contain uppercase (A-Z)
- Must contain lowercase (a-z)
- Must contain number (0-9)
- Must contain special character (@$!%*?&)

### Login
```bash
POST /api/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!@#"
}
```

### Response
```json
{
  "access_token": "token_here",
  "token_type": "Bearer",
  "user": {
    "id": 1,
    "name": "User Name",
    "email": "user@example.com",
    "roles": ["user"]
  }
}
```

---

## 👤 User Roles & Permissions

### Admin
- All permissions enabled
- Approve/reject properties
- Manage users
- Manage all bookings and lost items

### Owner
- Create/Edit/Delete properties
- Confirm/Cancel bookings
- View booking details
- Report lost items
- Create reviews

### User (Traveler)
- View properties
- Create bookings
- Cancel bookings
- Report lost items
- Claim lost items
- Create reviews

---

## 📦 API Endpoints

### Cities
```
GET  /api/cities              # List all cities
```

### Properties
```
GET    /api/properties                    # List all approved properties
GET    /api/properties?city_id=1          # Filter by city
GET    /api/properties?type=apartment     # Filter by type
GET    /api/properties?min_price=50       # Filter by price
GET    /api/properties/{id}               # Get property details

[AUTH]
POST   /api/properties                    # Create property (owner)
PUT    /api/properties/{id}               # Update property
DELETE /api/properties/{id}               # Delete property
```

### Bookings
```
[AUTH]
GET    /api/bookings                      # List user bookings
POST   /api/bookings                      # Create booking
PUT    /api/bookings/{id}                 # Update booking status
```

### Lost Items
```
GET    /api/lost-items                    # List lost items
GET    /api/lost-items?status=lost        # Filter by status

[AUTH]
POST   /api/lost-items                    # Report lost item
POST   /api/lost-items/{id}/claim         # Claim lost item
POST   /api/lost-items/{id}/validate      # Validate report (admin)
```

---

## 🔒 Security Features

✅ **Implemented**:
- Strong password validation (12+ chars, mixed case, numbers, special chars)
- Rate limiting (60 requests/minute)
- Email verification
- CSRF protection with Sanctum
- SQL injection prevention (Eloquent ORM)
- XSS protection (Laravel template escaping)
- Secure headers (CORS configured in nginx)
- Token-based authentication (Sanctum)
- Role-based access control (Spatie Permission)

---

## 🐛 Troubleshooting

### Database Connection Error
```bash
# Check if MySQL container is running
docker-compose ps

# Rebuild containers
docker-compose down
docker-compose up -d --build
```

### Permission Denied Errors
```bash
# Reset file permissions
docker-compose exec backend chmod -R 775 storage bootstrap/cache
```

### Frontend Not Connecting to API
```bash
# Check if VITE_API_URL is correct in frontend/.env
# Should be: http://localhost:8000/api
```

### Port Already in Use
```bash
# Change ports in docker-compose.yml
# Example: 8001:80 instead of 8000:80
```

---

## 📚 Database Schema

### Tables
- `users` - User accounts
- `properties` - Rental properties
- `bookings` - Property reservations
- `lost_items` - Lost/found items
- `claims` - Claims for lost items
- `cities` - Cities list
- `amenities` - Property amenities
- `reviews` - Property reviews
- `images` - Property/LostItem images (polymorphic)
- `roles` & `permissions` - Access control

---

## 🔄 Deployment Checklist

- [ ] Set `APP_DEBUG=false` in `.env`
- [ ] Set `APP_ENV=production` in `.env`
- [ ] Run `php artisan config:cache`
- [ ] Run `php artisan route:cache`
- [ ] Set up SSL/HTTPS
- [ ] Configure email service (MAIL_MAILER)
- [ ] Set Stripe keys for payments
- [ ] Set up database backups
- [ ] Configure logging

---

## 📝 Development Notes

### Adding New Migrations
```bash
docker-compose exec backend php artisan make:migration create_table_name
```

### Creating Models
```bash
docker-compose exec backend php artisan make:model ModelName -m
```

### Running Tests
```bash
docker-compose exec backend php artisan test
```

### Clearing Cache
```bash
docker-compose exec backend php artisan cache:clear
docker-compose exec backend php artisan route:clear
docker-compose exec backend php artisan config:clear
```

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review logs: `docker-compose logs -f backend`
3. Check database: `docker-compose exec db mysql -u user -p morocco_stay`

---

## 📄 License

MIT License - See LICENSE file

---

## 🎯 Next Steps

1. **Customize branding** - Update app name, logo, colors
2. **Configure email** - Set up email service for notifications
3. **Add payment** - Integrate Stripe or local payment methods
4. **Deploy** - Use cloud services (AWS, DigitalOcean, etc.)
5. **Monitor** - Set up error tracking and analytics

---

**Last Updated**: April 23, 2026
