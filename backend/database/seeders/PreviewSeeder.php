<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\City;
use App\Models\Property;
use App\Models\LostItem;
use Illuminate\Support\Str;

class PreviewSeeder extends Seeder
{
    public function run(): void
    {
        $owner = User::where('email', 'owner@moroccostay.com')->first();
        if (!$owner) {
            $owner = User::create([
                'name' => 'Ahmed Owner',
                'email' => 'owner@moroccostay.com',
                'password' => bcrypt('password'),
                'phone' => '+212 600 112233',
            ]);
            $owner->assignRole('owner');
        }

        $cities = [
            ['name' => ['en' => 'Marrakech', 'fr' => 'Marrakech', 'ar' => 'مراكش'], 'slug' => 'marrakech'],
            ['name' => ['en' => 'Casablanca', 'fr' => 'Casablanca', 'ar' => 'الدار البيضاء'], 'slug' => 'casablanca'],
            ['name' => ['en' => 'Agadir', 'fr' => 'Agadir', 'ar' => 'أكادير'], 'slug' => 'agadir'],
            ['name' => ['en' => 'Tangier', 'fr' => 'Tanger', 'ar' => 'طنجة'], 'slug' => 'tangier'],
            ['name' => ['en' => 'Rabat', 'fr' => 'Rabat', 'ar' => 'الرباط'], 'slug' => 'rabat'],
            ['name' => ['en' => 'Fez', 'fr' => 'Fès', 'ar' => 'فاس'], 'slug' => 'fez'],
            ['name' => ['en' => 'Chefchaouen', 'fr' => 'Chefchaouen', 'ar' => 'شفشاون'], 'slug' => 'chefchaouen'],
            ['name' => ['en' => 'Essaouira', 'fr' => 'Essaouira', 'ar' => 'الصويرة'], 'slug' => 'essaouira'],
        ];

        foreach ($cities as $cityData) {
            City::updateOrCreate(['slug' => $cityData['slug']], $cityData);
        }

        $allCities = City::all();
        $types = ['riad', 'villa', 'apartment', 'house'];
        $images = [
            'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1980&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1548661710-7f540c9c56d6?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1597212618440-806262de498b?q=80&w=2074&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1559586658-b808985606d4?q=80&w=2070&auto=format&fit=crop',
        ];

        foreach ($allCities as $city) {
            for ($i = 1; $i <= 3; $i++) {
                $type = $types[array_rand($types)];
                $p = Property::create([
                    'user_id' => $owner->id,
                    'city_id' => $city->id,
                    'title' => [
                        'en' => "Beautiful $type in " . $city->getTranslation('name', 'en'),
                        'fr' => "Beau $type à " . $city->getTranslation('name', 'fr'),
                        'ar' => "رائع $type في " . $city->getTranslation('name', 'ar')
                    ],
                    'description' => [
                        'en' => "Experience a wonderful stay in this $type located in " . $city->getTranslation('name', 'en') . ".",
                        'fr' => "Vivez un séjour merveilleux dans ce $type situé à " . $city->getTranslation('name', 'fr') . ".",
                        'ar' => "استمتع بإقامة رائعة في هذا الـ $type الموجود في " . $city->getTranslation('name', 'ar') . "."
                    ],
                    'type' => $type,
                    'price_per_night' => rand(50, 500),
                    'rooms' => rand(1, 6),
                    'bathrooms' => rand(1, 4),
                    'address' => "Street $i, " . $city->getTranslation('name', 'en'),
                    'is_approved' => true,
                    'is_available' => true,
                ]);

                $p->images()->create([
                    'path' => $images[array_rand($images)],
                    'is_main' => true
                ]);
            }
        }

        // Add some Lost Items
        foreach ($allCities->take(3) as $city) {
            LostItem::create([
                'user_id' => $owner->id,
                'property_id' => Property::where('city_id', $city->id)->first()->id,
                'title' => 'Lost Wallet',
                'description' => 'Black leather wallet with IDs.',
                'date_lost' => now()->subDays(rand(1, 10)),
                'location' => $city->getTranslation('name', 'en'),
                'status' => 'lost',
                'is_validated' => true,
            ]);
        }
    }
}
