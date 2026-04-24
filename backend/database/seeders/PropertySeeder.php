<?php

namespace Database\Seeders;

use App\Models\Property;
use App\Models\City;
use Illuminate\Database\Seeder;

class PropertySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $cities = City::all();

        if ($cities->isEmpty()) {
            return;
        }

        $properties = [
            [
                'user_id' => 1, // admin user
                'city_id' => $cities->first()->id,
                'title' => [
                    'en' => 'Luxury Riad in Medina',
                    'fr' => 'Riad de luxe dans la Médina',
                    'ar' => 'رياض فاخر في المدينة'
                ],
                'description' => [
                    'en' => 'Beautiful traditional riad with modern amenities',
                    'fr' => 'Beau riad traditionnel avec équipements modernes',
                    'ar' => 'رياض تقليدي جميل مع وسائل راحة حديثة'
                ],
                'type' => 'riad',
                'price_per_night' => 150.00,
                'rooms' => 4,
                'bathrooms' => 3,
                'address' => 'Medina Street, Marrakech',
                'lat' => 31.6295,
                'lng' => -8.0088,
                'is_approved' => true,
                'is_available' => true,
                'featured' => true,
                'images' => [
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop'
                ],
            ],
            [
                'user_id' => 2, // owner user
                'city_id' => $cities->count() > 1 ? $cities->skip(1)->first()->id : $cities->first()->id,
                'title' => [
                    'en' => 'Modern Villa with Pool',
                    'fr' => 'Villa moderne avec piscine',
                    'ar' => 'فيلا حديثة مع حمام سباحة'
                ],
                'description' => [
                    'en' => 'Stunning modern villa overlooking the Atlantic Ocean',
                    'fr' => 'Superbe villa moderne avec vue sur l\'océan Atlantique',
                    'ar' => 'فيلا حديثة مذهلة مع إطلالة على المحيط الأطلسي'
                ],
                'type' => 'villa',
                'price_per_night' => 200.00,
                'rooms' => 5,
                'bathrooms' => 4,
                'address' => 'Beach Front Avenue, Agadir',
                'lat' => 30.4278,
                'lng' => -9.5981,
                'is_approved' => true,
                'is_available' => true,
                'featured' => true,
                'images' => [
                    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop'
                ],
            ],
            [
                'user_id' => 1,
                'city_id' => $cities->count() > 2 ? $cities->skip(2)->first()->id : $cities->first()->id,
                'title' => [
                    'en' => 'Cozy Apartment in City Center',
                    'fr' => 'Appartement confortable au centre-ville',
                    'ar' => 'شقة مريحة في وسط المدينة'
                ],
                'description' => [
                    'en' => 'Perfect for couples and small groups',
                    'fr' => 'Parfait pour les couples et petits groupes',
                    'ar' => 'مثالية للأزواج والمجموعات الصغيرة'
                ],
                'type' => 'apartment',
                'price_per_night' => 80.00,
                'rooms' => 2,
                'bathrooms' => 1,
                'address' => 'Hassan II Square, Fez',
                'lat' => 34.0375,
                'lng' => -5.0047,
                'is_approved' => true,
                'is_available' => true,
                'featured' => true,
                'images' => [
                    'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop'
                ],
            ],
            [
                'user_id' => 2,
                'city_id' => $cities->count() > 3 ? $cities->skip(3)->first()->id : $cities->first()->id,
                'title' => [
                    'en' => 'Traditional House with Terrace',
                    'fr' => 'Maison traditionnelle avec terrasse',
                    'ar' => 'منزل تقليدي مع شرفة'
                ],
                'description' => [
                    'en' => 'Authentic Moroccan house with mountain views',
                    'fr' => 'Maison marocaine authentique avec vue sur les montagnes',
                    'ar' => 'منزل مغربي أصلي مع إطلالة على الجبال'
                ],
                'type' => 'house',
                'price_per_night' => 120.00,
                'rooms' => 3,
                'bathrooms' => 2,
                'address' => 'Mountain Road, Chefchaouen',
                'lat' => 35.1704,
                'lng' => -5.2669,
                'is_approved' => true,
                'is_available' => true,
                'featured' => true,
                'images' => [
                    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop'
                ],
            ],
            [
                'user_id' => 1,
                'city_id' => $cities->first()->id,
                'title' => [
                    'en' => 'Budget-Friendly Hostel',
                    'fr' => 'Auberge bon marché',
                    'ar' => 'بيت الضيافة بأسعار معقولة'
                ],
                'description' => [
                    'en' => 'Great for backpackers and travelers',
                    'fr' => 'Idéal pour les routards et voyageurs',
                    'ar' => 'رائعة للمسافرين والرحالة'
                ],
                'type' => 'house',
                'price_per_night' => 35.00,
                'rooms' => 2,
                'bathrooms' => 1,
                'address' => 'Jemaa el-Fnaa, Marrakech',
                'lat' => 31.6254,
                'lng' => -8.0055,
                'is_approved' => true,
                'is_available' => true,
                'featured' => true,
                'images' => [
                    'https://images.unsplash.com/photo-1537027383988-8c7a1d135f9b?q=80&w=2070&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1537027383988-8c7a1d135f9b?q=80&w=2070&auto=format&fit=crop'
                ],
            ],
        ];

        foreach ($properties as $property) {
            $images = $property['images'] ?? [];
            unset($property['images']);

            $createdProperty = Property::firstOrCreate(
                ['address' => $property['address']],
                $property
            );

            if ($createdProperty->images()->count() === 0) {
                foreach ($images as $index => $imagePath) {
                    $createdProperty->images()->create([
                        'path' => $imagePath,
                        'is_main' => $index === 0,
                    ]);
                }
            }
        }
    }
}
