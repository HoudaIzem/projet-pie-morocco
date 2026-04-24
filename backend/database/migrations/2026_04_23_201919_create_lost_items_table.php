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
        Schema::create('lost_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Reporter
            $table->foreignId('property_id')->nullable()->constrained()->onDelete('set null'); // Optional (if lost at hotel)
            $table->string('title');
            $table->text('description');
            $table->date('date_lost');
            $table->string('location');
            $table->string('status')->default('lost'); // lost, found, claimed
            $table->boolean('is_validated')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lost_items');
    }
};
