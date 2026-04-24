<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;

#[Fillable(['lost_item_id', 'user_id', 'description', 'status'])]
class Claim extends Model
{
    use HasFactory;

    public function lostItem()
    {
        return $this->belongsTo(LostItem::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
