<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Spatie\Translatable\HasTranslations;

#[Fillable(['name', 'icon'])]
class Amenity extends Model
{
    use HasFactory, HasTranslations;

    public $translatable = ['name'];

    public function properties()
    {
        return $this->belongsToMany(Property::class, 'property_amenity');
    }
}
