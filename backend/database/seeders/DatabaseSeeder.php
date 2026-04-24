<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Run permission and role seeder first
        $this->call([
            PermissionSeeder::class,
            CitySeeder::class,
            PropertySeeder::class,
        ]);

        // Create admin user
        $admin = \App\Models\User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@moroccostay.com',
            'password' => \Illuminate\Support\Facades\Hash::make('Admin@123456'),
        ]);

        $admin->assignRole('admin');
        $admin->markEmailAsVerified();

        // Create test owner
        $owner = \App\Models\User::factory()->create([
            'name' => 'Test Owner',
            'email' => 'owner@moroccostay.com',
            'password' => \Illuminate\Support\Facades\Hash::make('Owner@123456'),
        ]);

        $owner->assignRole('owner');
        $owner->markEmailAsVerified();

        // Create test user
        $user = \App\Models\User::factory()->create([
            'name' => 'Test User',
            'email' => 'user@moroccostay.com',
            'password' => \Illuminate\Support\Facades\Hash::make('User@123456'),
        ]);

        $user->assignRole('user');
        $user->markEmailAsVerified();
    }
}
