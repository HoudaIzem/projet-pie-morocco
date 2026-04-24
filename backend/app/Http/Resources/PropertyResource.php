<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PropertyResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->getTranslations('title'),
            'description' => $this->getTranslations('description'),
            'type' => $this->type,
            'price_per_night' => $this->price_per_night,
            'rooms' => $this->rooms,
            'bathrooms' => $this->bathrooms,
            'address' => $this->address,
            'city' => $this->city,
            'owner' => $this->owner,
            'amenities' => $this->amenities,
            'images' => $this->images->map(fn($img) => [
                'id' => $img->id,
                'path' => $img->path,
                'is_main' => $img->is_main
            ]),
            'is_available' => $this->is_available,
        ];
    }
}
