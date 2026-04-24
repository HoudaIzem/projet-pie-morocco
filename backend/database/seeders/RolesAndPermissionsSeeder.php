<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        // Create permissions
        $p1 = Permission::create(['name' => 'manage properties', 'guard_name' => 'api']);
        $p2 = Permission::create(['name' => 'manage bookings', 'guard_name' => 'api']);
        $p3 = Permission::create(['name' => 'report lost items', 'guard_name' => 'api']);
        $p4 = Permission::create(['name' => 'validate reports', 'guard_name' => 'api']);
        $p5 = Permission::create(['name' => 'access admin dashboard', 'guard_name' => 'api']);

        // Create roles and assign created permissions

        // User role
        $userRole = Role::create(['name' => 'user', 'guard_name' => 'api']);
        $userRole->givePermissionTo($p3);

        // Owner role
        $ownerRole = Role::create(['name' => 'owner', 'guard_name' => 'api']);
        $ownerRole->givePermissionTo([$p1, $p2, $p3]);

        // Admin role
        $adminRole = Role::create(['name' => 'admin', 'guard_name' => 'api']);
        $adminRole->givePermissionTo([$p1, $p2, $p3, $p4, $p5]);
    }
}
