<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CityController;
use App\Http\Controllers\Api\PropertyController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\LostItemController;

// Public routes with CORS
Route::middleware(\App\Http\Middleware\CorsMiddleware::class)->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);

    // City routes (public)
    Route::get('/cities', [CityController::class, 'index']);

    // Property routes (public list)
    Route::get('/properties', [PropertyController::class, 'index']);
    Route::get('/properties/featured', [PropertyController::class, 'featured']);
    Route::get('/properties/{property}', [PropertyController::class, 'show']);

    // Lost items (public list)
    Route::get('/lost-items', [LostItemController::class, 'index']);
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'profile']);
    Route::post('/refresh-token', [AuthController::class, 'refreshToken']);

    // Property management routes
    Route::post('/properties', [PropertyController::class, 'store'])->middleware('can:manage properties');
    Route::put('/properties/{property}', [PropertyController::class, 'update'])->middleware('can:edit property');
    Route::delete('/properties/{property}', [PropertyController::class, 'destroy'])->middleware('can:delete property');

    // Booking routes
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::post('/bookings', [BookingController::class, 'store'])->middleware('can:create booking');
    Route::put('/bookings/{booking}', [BookingController::class, 'update']);

    // Lost Items routes
    Route::post('/lost-items', [LostItemController::class, 'store'])->middleware('can:report lost item');
    Route::post('/lost-items/{lostItem}/claim', [LostItemController::class, 'claim'])->middleware('can:claim lost item');
    Route::post('/lost-items/{lostItem}/validate', [LostItemController::class, 'validateReport'])->middleware('can:validate lost item');
});

