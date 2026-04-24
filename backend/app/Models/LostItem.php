<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;

#[Fillable(['user_id', 'property_id', 'title', 'description', 'date_lost', 'location', 'status', 'is_validated'])]
class LostItem extends Model
{
    use HasFactory;

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function property()
    {
        return $this->belongsTo(Property::class);
    }

    public function images()
    {
        return $this->morphMany(Image::class, 'imageable');
    }

    public function claims()
    {
        return $this->hasMany(Claim::class);
    }
}
