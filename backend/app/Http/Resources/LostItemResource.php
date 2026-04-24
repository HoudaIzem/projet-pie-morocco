<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LostItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'date_lost' => $this->date_lost,
            'location' => $this->location,
            'status' => $this->status,
            'user' => $this->user,
            'property' => new PropertyResource($this->whenLoaded('property')),
            'images' => $this->images->map(fn($img) => [
                'id' => $img->id,
                'path' => $img->path,
            ]),
            'created_at' => $this->created_at,
        ];
    }
}
