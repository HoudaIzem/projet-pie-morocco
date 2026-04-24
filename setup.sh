#!/bin/bash

# Morocco Stay - Quick Start Script
# This script sets up the entire project

echo "🚀 Starting Morocco Stay Setup..."

# Start Docker containers
echo "📦 Starting Docker containers..."
docker-compose up -d

# Wait for MySQL to be ready
echo "⏳ Waiting for MySQL to be ready..."
sleep 10

# Run migrations and seeders
echo "🔧 Running migrations..."
docker-compose exec -T backend php artisan migrate --force

echo "🌱 Seeding permissions and roles..."
docker-compose exec -T backend php artisan db:seed --class=PermissionSeeder

echo "🏙️  Seeding cities..."
docker-compose exec -T backend php artisan db:seed --class=CitySeeder

echo "👥 Seeding test users..."
docker-compose exec -T backend php artisan db:seed --class=DatabaseSeeder

# Clear cache
echo "🧹 Clearing cache..."
docker-compose exec -T backend php artisan cache:clear
docker-compose exec -T backend php artisan route:clear
docker-compose exec -T backend php artisan config:clear

echo ""
echo "✅ Setup Complete!"
echo ""
echo "🌐 Access Points:"
echo "   Frontend:     http://localhost:3000"
echo "   Backend API:  http://localhost:8000/api"
echo "   Database:     localhost:3306"
echo ""
echo "👤 Test Credentials:"
echo "   Admin:  admin@moroccostay.com / Admin@123456"
echo "   Owner:  owner@moroccostay.com / Owner@123456"
echo "   User:   user@moroccostay.com / User@123456"
echo ""
echo "📚 Documentation: See SETUP.md for detailed information"
