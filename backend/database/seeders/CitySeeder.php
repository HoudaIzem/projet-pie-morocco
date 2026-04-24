<?php

namespace Database\Seeders;

use App\Models\City;
use Illuminate\Database\Seeder;

class CitySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cities = [
            ['name' => 'Marrakech', 'slug' => 'marrakech', 'description' => 'The Red City'],
            ['name' => 'Fez', 'slug' => 'fez', 'description' => 'The Spiritual City'],
            ['name' => 'Casablanca', 'slug' => 'casablanca', 'description' => 'The White City'],
            ['name' => 'Tangier', 'slug' => 'tangier', 'description' => 'Gateway to Morocco'],
            ['name' => 'Essaouira', 'slug' => 'essaouira', 'description' => 'Coastal Paradise'],
            ['name' => 'Meknes', 'slug' => 'meknes', 'description' => 'The Ismaili City'],
            ['name' => 'Agadir', 'slug' => 'agadir', 'description' => 'Beach Resort'],
            ['name' => 'Chefchaouen', 'slug' => 'chefchaouen', 'description' => 'The Blue Pearl'],
            ['name' => 'Rabat', 'slug' => 'rabat', 'description' => 'The Capital'],
            ['name' => 'Ouarzazate', 'slug' => 'ouarzazate', 'description' => 'Gateway to Sahara'],
        ];

        foreach ($cities as $city) {
            City::firstOrCreate(['slug' => $city['slug']], $city);
        }
    }
}
