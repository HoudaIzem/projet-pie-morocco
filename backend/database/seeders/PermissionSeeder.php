<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()['cache']->forget('spatie.permission.cache');

        // Define permissions
        $permissions = [
            // Property permissions
            'create property',
            'edit property',
            'delete property',
            'manage properties',
            'view property',

            // Booking permissions
            'view bookings',
            'create booking',
            'confirm booking',
            'cancel booking',
            'manage bookings',

            // Lost item permissions
            'report lost item',
            'claim lost item',
            'validate lost item',
            'manage lost items',

            // User permissions
            'view users',
            'edit users',
            'delete users',
            'manage users',

            // Review permissions
            'create review',
            'edit review',
            'delete review',

            // Admin permissions
            'approve property',
            'manage permissions',
        ];

        // Create permissions
        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'api']);
        }

        // Define roles
        $roles = ['admin', 'owner', 'user'];

        foreach ($roles as $role) {
            Role::firstOrCreate(['name' => $role, 'guard_name' => 'api']);
        }

        // Get roles
        $adminRole = Role::where('name', 'admin')->first();
        $ownerRole = Role::where('name', 'owner')->first();
        $userRole = Role::where('name', 'user')->first();

        // Admin has all permissions
        $adminRole->syncPermissions(Permission::all());

        // Owner permissions
        $ownerPermissions = [
            'create property',
            'edit property',
            'delete property',
            'view bookings',
            'confirm booking',
            'cancel booking',
            'view users',
            'create review',
            'report lost item',
            'claim lost item',
            'manage properties',
        ];
        $ownerRole->syncPermissions($ownerPermissions);

        // User permissions
        $userPermissions = [
            'view property',
            'create booking',
            'view bookings',
            'cancel booking',
            'create review',
            'report lost item',
            'claim lost item',
        ];
        $userRole->syncPermissions($userPermissions);
    }
}
