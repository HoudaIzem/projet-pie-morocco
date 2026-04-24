<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Owner
            $table->foreignId('city_id')->constrained()->onDelete('cascade');
            $table->json('title'); // Translatable
            $table->json('description'); // Translatable
            $table->string('type'); // Hotel, Apartment, Villa, House, Riad, Surf House
            $table->decimal('price_per_night', 10, 2);
            $table->integer('rooms');
            $table->integer('bathrooms');
            $table->boolean('is_available')->default(true);
            $table->string('address');
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->boolean('is_approved')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
