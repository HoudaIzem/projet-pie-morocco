# 🔧 Troubleshooting & FAQ

## ❌ Common Issues & Solutions

### 1. **MySQL Connection Refused**

**Error**: `SQLSTATE[HY000] [2002] Connection refused`

**Solution**:
```bash
# Check if DB container is running
docker-compose ps

# Rebuild and restart
docker-compose down
docker-compose up -d

# Wait 10 seconds for MySQL to initialize
sleep 10

# Try migration again
docker-compose exec backend php artisan migrate
```

---

### 2. **Port Already in Use**

**Error**: `Error response from daemon: Ports are not available`

**Solution**:
```bash
# Find what's using the port
lsof -i :8000
lsof -i :3000
lsof -i :3306

# Kill the process or change ports in docker-compose.yml
# Edit docker-compose.yml and change:
# - "8001:80"  (instead of 8000)
# - "3001:3000" (instead of 3000)
```

---

### 3. **Frontend Can't Connect to API**

**Error**: `Network Error` or `ERR_CONNECTION_REFUSED`

**Solution**:
```bash
# Check VITE_API_URL in frontend/.env
cat frontend/.env

# Should be: http://localhost:8000/api
# If not, edit: frontend/.env

# Restart frontend
docker-compose restart frontend
```

---

### 4. **Permission Denied on Storage**

**Error**: `Permission denied` when trying to write to storage

**Solution**:
```bash
# Fix permissions
docker-compose exec backend chmod -R 775 storage bootstrap/cache
docker-compose exec backend chown -R www-data:www-data storage bootstrap/cache
```

---

### 5. **Database Migrations Failed**

**Error**: `SQLSTATE[42S02]: Table or view not found`

**Solution**:
```bash
# Check migrations status
docker-compose exec backend php artisan migrate:status

# Rollback and re-run
docker-compose exec backend php artisan migrate:reset
docker-compose exec backend php artisan migrate --force
docker-compose exec backend php artisan db:seed --class=PermissionSeeder
```

---

### 6. **Composer Dependencies Issues**

**Error**: `Call to undefined function` or `Class not found`

**Solution**:
```bash
# Reinstall composer dependencies
docker-compose down
rm -rf backend/vendor backend/composer.lock

docker-compose build --no-cache backend
docker-compose up -d backend
docker-compose exec backend composer install
```

---

### 7. **NPM Dependencies Issues**

**Error**: `Module not found` in frontend

**Solution**:
```bash
# Reinstall npm packages
docker-compose exec frontend npm install --legacy-peer-deps
docker-compose restart frontend
```

---

### 8. **Email Not Sending**

**Error**: Emails not received

**Solution**:
```bash
# Check MAIL_MAILER in backend/.env
# For development, use 'log' (mails go to logs)
cat backend/.env | grep MAIL

# View logs
docker-compose logs -f backend | grep mail

# For production, configure real email service:
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
```

---

### 9. **Nginx 502 Bad Gateway**

**Error**: `502 Bad Gateway`

**Solution**:
```bash
# Check backend container
docker-compose ps
docker-compose logs backend

# Restart backend and nginx
docker-compose restart backend nginx

# Check nginx configuration
docker-compose exec nginx nginx -t

# View nginx logs
docker-compose logs -f nginx
```

---

### 10. **Redis Connection Issues**

**Error**: `Connection refused` from Redis

**Solution**:
```bash
# Check if Redis is running
docker-compose ps | grep redis

# If not running, start it
docker-compose up -d redis

# Test connection
docker-compose exec backend redis-cli ping
# Should output: PONG
```

---

## ❓ Frequently Asked Questions

### Q: How do I access the database directly?
```bash
docker-compose exec db mysql -u user -p Morocco_stay
# Enter password: root
```

### Q: How do I view logs?
```bash
# All logs
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db

# Last 50 lines
docker-compose logs --tail 50 backend
```

### Q: How do I run Artisan commands?
```bash
docker-compose exec backend php artisan <command>

# Examples:
docker-compose exec backend php artisan tinker
docker-compose exec backend php artisan make:migration <name>
docker-compose exec backend php artisan make:model <name>
```

### Q: How do I run tests?
```bash
docker-compose exec backend php artisan test

# With verbose output
docker-compose exec backend php artisan test --verbose
```

### Q: How do I debug my code?
```bash
# In browser
docker-compose logs -f backend | grep "APP_DEBUG"

# Using dd() helper in Laravel
// In your controller:
dd($variable);  // Will output in logs

# Using var_dump in frontend
console.log(variable);  // View in browser console
```

### Q: How do I reset the entire database?
```bash
# CAUTION: This will delete all data!
docker-compose exec backend php artisan migrate:reset
docker-compose exec backend php artisan migrate --force
docker-compose exec backend php artisan db:seed --class=PermissionSeeder
```

### Q: How do I generate a new APP_KEY?
```bash
docker-compose exec backend php artisan key:generate
```

### Q: How do I add a new city?
```bash
# Option 1: Through artisan tinker
docker-compose exec backend php artisan tinker
>>> App\Models\City::create(['name' => 'Rabat', 'slug' => 'rabat'])

# Option 2: Through database
docker-compose exec db mysql -u user -p Morocco_stay
mysql> INSERT INTO cities (name, slug, created_at, updated_at) VALUES ('{"en":"Rabat"}', 'rabat', NOW(), NOW());
```

### Q: How do I make an admin user?
```bash
docker-compose exec backend php artisan tinker
>>> $user = App\Models\User::find(1);
>>> $user->assignRole('admin');
>>> exit
```

### Q: How do I reset a user's password?
```bash
docker-compose exec backend php artisan tinker
>>> $user = App\Models\User::find(1);
>>> $user->password = Hash::make('NewPassword@123456');
>>> $user->save();
>>> exit
```

### Q: How do I backup the database?
```bash
# Create backup
docker-compose exec db mysqldump -u user -p morocco_stay > backup.sql
# Enter password: root

# Restore backup
cat backup.sql | docker-compose exec -T db mysql -u user -p morocco_stay
```

### Q: Can I use this in production?
Yes, but you should:
- [ ] Set `APP_DEBUG=false`
- [ ] Set `APP_ENV=production`
- [ ] Set up proper email service
- [ ] Configure SSL/HTTPS
- [ ] Set up database backups
- [ ] Use a production database host
- [ ] Use environment variables for sensitive data
- [ ] Set up monitoring and logging
- [ ] Configure firewall rules

---

## 🚨 Emergency Commands

```bash
# Stop all containers
docker-compose down

# Remove all containers and volumes (WARNING: data loss!)
docker-compose down -v

# View all processes in container
docker-compose exec backend ps aux

# Get container IP
docker-compose exec backend hostname -I

# Copy file from container
docker-compose cp backend:/var/www/storage/logs/laravel.log ./logs/

# Execute command without interaction
docker-compose exec -T backend php artisan migrate

# Rebuild specific service
docker-compose build --no-cache backend
```

---

## 📞 Getting Help

1. **Check logs first**: `docker-compose logs -f`
2. **Review this troubleshooting guide**
3. **Check Docker documentation**: https://docs.docker.com
4. **Check Laravel documentation**: https://laravel.com/docs
5. **Check React documentation**: https://react.dev

---

**Last Updated**: April 23, 2026
