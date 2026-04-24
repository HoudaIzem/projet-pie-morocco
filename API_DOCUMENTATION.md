# 📡 API Documentation

## Base URL
```
http://localhost:8000/api
```

## Authentication
All protected endpoints require:
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

---

## 🔐 Authentication Endpoints

### Register
```
POST /register
```

**Request**:
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "password": "SecurePass123!@#",
  "password_confirmation": "SecurePass123!@#",
  "role": "user",
  "city_id": 1,
  "phone": "+212-600000000"
}
```

**Response** (201):
```json
{
  "access_token": "1|abc123...",
  "token_type": "Bearer",
  "user": {
    "id": 1,
    "name": "User Name",
    "email": "user@example.com",
    "roles": ["user"]
  },
  "message": "Registration successful. Please verify your email."
}
```

---

### Login
```
POST /login
```

**Request**:
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!@#"
}
```

**Response** (200):
```json
{
  "access_token": "1|abc123...",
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

### Logout
```
POST /logout
Authorization: Bearer <token>
```

**Response** (200):
```json
{
  "message": "Logged out successfully"
}
```

---

### Get Profile
```
GET /user
Authorization: Bearer <token>
```

**Response** (200):
```json
{
  "data": {
    "id": 1,
    "name": "User Name",
    "email": "user@example.com",
    "phone": "+212-600000000",
    "city": {
      "id": 1,
      "name": "Marrakech"
    },
    "roles": ["user"]
  }
}
```

---

## 🏙️ Cities Endpoints

### List Cities
```
GET /cities
```

**Query Parameters**:
- `search` - Search city by name

**Response** (200):
```json
[
  {
    "id": 1,
    "name": "Marrakech",
    "slug": "marrakech",
    "description": "The Red City",
    "created_at": "2026-04-23T10:00:00Z"
  }
]
```

---

## 🏠 Properties Endpoints

### List Properties
```
GET /properties
```

**Query Parameters**:
- `city_id` - Filter by city ID
- `city_id=marrakech` - Filter by city slug
- `type` - Filter by type (apartment, villa, house, etc.)
- `min_price` - Minimum price per night
- `max_price` - Maximum price per night
- `rooms` - Minimum number of rooms
- `page` - Pagination (default: 1)

**Example**:
```
GET /properties?city_id=1&min_price=100&max_price=500&rooms=2&page=1
```

**Response** (200):
```json
{
  "data": [
    {
      "id": 1,
      "title": "Beautiful Apartment",
      "description": "Spacious and modern...",
      "type": "apartment",
      "price_per_night": 250,
      "rooms": 2,
      "bathrooms": 1,
      "address": "123 Main St",
      "lat": 31.6295,
      "lng": -8.0088,
      "is_available": true,
      "owner": {
        "id": 1,
        "name": "Owner Name"
      },
      "city": {
        "id": 1,
        "name": "Marrakech"
      },
      "images": [],
      "amenities": [],
      "reviews": []
    }
  ],
  "links": {},
  "meta": {
    "current_page": 1,
    "per_page": 12,
    "total": 50
  }
}
```

---

### Get Property Details
```
GET /properties/{id}
```

**Response** (200):
```json
{
  "data": {
    "id": 1,
    "title": "Beautiful Apartment",
    "description": "Spacious and modern...",
    "type": "apartment",
    "price_per_night": 250,
    "rooms": 2,
    "bathrooms": 1,
    "address": "123 Main St",
    "lat": 31.6295,
    "lng": -8.0088,
    "is_available": true,
    "owner": {
      "id": 1,
      "name": "Owner Name",
      "email": "owner@example.com"
    },
    "city": {
      "id": 1,
      "name": "Marrakech"
    },
    "images": [
      {
        "id": 1,
        "url": "/storage/properties/1.jpg",
        "alt": "Main view"
      }
    ],
    "amenities": [
      {
        "id": 1,
        "name": "WiFi"
      }
    ],
    "reviews": [
      {
        "id": 1,
        "rating": 5,
        "comment": "Great place!",
        "user": {
          "name": "Guest Name"
        }
      }
    ]
  }
}
```

---

### Create Property
```
POST /properties
Authorization: Bearer <token>
Permission: manage properties
```

**Request**:
```json
{
  "city_id": 1,
  "title": {
    "en": "Beautiful Apartment",
    "ar": "شقة جميلة"
  },
  "description": {
    "en": "Spacious and modern apartment...",
    "ar": "شقة فسيحة وحديثة..."
  },
  "type": "apartment",
  "price_per_night": 250,
  "rooms": 2,
  "bathrooms": 1,
  "address": "123 Main St",
  "lat": 31.6295,
  "lng": -8.0088
}
```

**Response** (201):
```json
{
  "data": {
    "id": 1,
    "title": "Beautiful Apartment",
    "description": "Spacious and modern apartment...",
    "type": "apartment",
    "price_per_night": 250,
    "rooms": 2,
    "bathrooms": 1,
    "address": "123 Main St",
    "lat": 31.6295,
    "lng": -8.0088,
    "is_available": true,
    "is_approved": false,
    "owner": {
      "id": 1,
      "name": "Owner Name"
    },
    "city": {
      "id": 1,
      "name": "Marrakech"
    }
  }
}
```

---

### Update Property
```
PUT /properties/{id}
Authorization: Bearer <token>
Permission: edit property
```

**Request**:
```json
{
  "title": {
    "en": "Updated Apartment"
  },
  "price_per_night": 300,
  "is_available": true
}
```

**Response** (200): Updated property

---

### Delete Property
```
DELETE /properties/{id}
Authorization: Bearer <token>
Permission: delete property
```

**Response** (200):
```json
{
  "message": "Property deleted successfully"
}
```

---

## 📅 Bookings Endpoints

### List Bookings
```
GET /bookings
Authorization: Bearer <token>
```

**Response** (200):
```json
[
  {
    "id": 1,
    "user_id": 1,
    "property_id": 1,
    "check_in": "2026-05-01",
    "check_out": "2026-05-05",
    "total_price": 1000,
    "status": "confirmed",
    "payment_status": "paid",
    "payment_method": "stripe",
    "property": {
      "id": 1,
      "title": "Beautiful Apartment",
      "price_per_night": 250
    }
  }
]
```

---

### Create Booking
```
POST /bookings
Authorization: Bearer <token>
Permission: create booking
```

**Request**:
```json
{
  "property_id": 1,
  "check_in": "2026-05-01",
  "check_out": "2026-05-05",
  "payment_method": "stripe"
}
```

**Response** (201):
```json
{
  "id": 1,
  "user_id": 1,
  "property_id": 1,
  "check_in": "2026-05-01",
  "check_out": "2026-05-05",
  "total_price": 1000,
  "status": "pending",
  "payment_status": "pending",
  "payment_method": "stripe",
  "property": {
    "id": 1,
    "title": "Beautiful Apartment"
  }
}
```

---

### Update Booking
```
PUT /bookings/{id}
Authorization: Bearer <token>
```

**Request**:
```json
{
  "status": "confirmed",
  "payment_status": "paid"
}
```

**Valid Statuses**: `pending`, `confirmed`, `cancelled`

---

## 🔍 Lost Items Endpoints

### List Lost Items
```
GET /lost-items
```

**Query Parameters**:
- `city_id` - Filter by city
- `status` - Filter by status (lost, found, claimed)

**Response** (200):
```json
[
  {
    "id": 1,
    "title": "Lost Passport",
    "description": "Black passport lost near hotel...",
    "date_lost": "2026-04-22",
    "location": "Marrakech",
    "status": "lost",
    "is_validated": true,
    "user": {
      "name": "User Name"
    },
    "images": []
  }
]
```

---

### Report Lost Item
```
POST /lost-items
Authorization: Bearer <token>
Permission: report lost item
```

**Request**:
```json
{
  "title": "Lost Passport",
  "description": "Black passport lost near hotel on April 22",
  "date_lost": "2026-04-22",
  "location": "Marrakech",
  "property_id": 1
}
```

**Response** (201): Created lost item

---

### Claim Lost Item
```
POST /lost-items/{id}/claim
Authorization: Bearer <token>
Permission: claim lost item
```

**Request**:
```json
{
  "description": "I found a black passport near the lobby and it looks like mine"
}
```

**Response** (201):
```json
{
  "id": 1,
  "lost_item_id": 1,
  "user_id": 2,
  "description": "I found a black passport...",
  "status": "pending"
}
```

---

### Validate Lost Item Report
```
POST /lost-items/{id}/validate
Authorization: Bearer <token>
Permission: validate lost item (Admin only)
```

**Response** (200):
```json
{
  "message": "Report validated successfully"
}
```

---

## ❌ Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid request",
  "errors": {
    "field_name": ["Error message"]
  }
}
```

### 401 Unauthorized
```json
{
  "message": "Unauthenticated",
  "error": "You must be logged in to access this resource."
}
```

### 403 Forbidden
```json
{
  "message": "Forbidden",
  "error": "You do not have permission to access this resource."
}
```

### 404 Not Found
```json
{
  "message": "Not found",
  "error": "The requested resource was not found."
}
```

### 422 Unprocessable Entity
```json
{
  "message": "Property is not available for these dates",
  "status": "unavailable"
}
```

### 429 Too Many Requests
```json
{
  "message": "Too many requests",
  "error": "You are making too many requests. Please try again later."
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": "An unexpected error occurred. Please try again later."
}
```

---

## 📊 Pagination

Paginated endpoints return:
```json
{
  "data": [...],
  "links": {
    "first": "...",
    "last": "...",
    "prev": null,
    "next": "..."
  },
  "meta": {
    "current_page": 1,
    "from": 1,
    "last_page": 5,
    "per_page": 12,
    "to": 12,
    "total": 50
  }
}
```

**Example**: Get page 2
```
GET /properties?page=2
```

---

## 🔄 Rate Limiting

**Limit**: 60 requests per minute per IP

**Headers**:
```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 59
X-RateLimit-Reset: 1234567890
```

---

**Last Updated**: April 23, 2026
