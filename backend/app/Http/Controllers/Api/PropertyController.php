<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Http\Resources\PropertyResource;
use App\Http\Resources\PropertyCollection;
use App\Models\Property;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

class PropertyController extends Controller
{
    use AuthorizesRequests;

    public function index(Request $request)
    {
        $query = Property::with(['city', 'owner', 'amenities', 'images'])
            ->where('is_approved', true)
            ->where('is_available', true);

        if ($request->filled('city_id')) {
            $cityParam = $request->city_id;
            if (is_numeric($cityParam)) {
                $query->where('city_id', $cityParam);
            } else {
                $query->whereHas('city', function ($q) use ($cityParam) {
                    $q->where('slug', 'like', '%' . $cityParam . '%')
                      ->orWhere('name', 'like', '%' . $cityParam . '%');
                });
            }
        }

        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        if ($request->filled('min_price')) {
            $query->where('price_per_night', '>=', $request->min_price);
        }

        if ($request->filled('max_price')) {
            $query->where('price_per_night', '<=', $request->max_price);
        }

        if ($request->filled('rooms')) {
            $query->where('rooms', '>=', $request->rooms);
        }

        $properties = $query->paginate(12);

        return new PropertyCollection($properties);
    }

    public function store(Request $request)
    {
        // Use Gate or custom logic if spatie permission not globally handled
        if (!$request->user()->hasPermissionTo('manage properties')) {
            abort(403);
        }

        $validated = $request->validate([
            'city_id' => 'required|exists:cities,id',
            'title' => 'required|array',
            'description' => 'required|array',
            'type' => 'required|string',
            'price_per_night' => 'required|numeric',
            'rooms' => 'required|integer',
            'bathrooms' => 'required|integer',
            'address' => 'required|string',
            'lat' => 'nullable|numeric',
            'lng' => 'nullable|numeric',
        ]);

        $property = $request->user()->properties()->create($validated);

        return new PropertyResource($property->load(['city', 'owner']));
    }

    public function show(Property $property)
    {
        return new PropertyResource($property->load(['city', 'owner', 'amenities', 'images', 'reviews.user']));
    }

    public function update(Request $request, Property $property)
    {
        if ($request->user()->id !== $property->user_id && !$request->user()->hasRole('admin')) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|array',
            'description' => 'sometimes|array',
            'price_per_night' => 'sometimes|numeric',
            'is_available' => 'sometimes|boolean',
        ]);

        $property->update($validated);

        return new PropertyResource($property);
    }

    public function featured(Request $request)
    {
        $properties = Property::with(['city', 'owner', 'amenities', 'images'])
            ->where('featured', true)
            ->where('is_approved', true)
            ->where('is_available', true)
            ->limit(8)
            ->get();

        return PropertyResource::collection($properties);
    }

    public function destroy(Request $request, Property $property)
    {
        if ($request->user()->id !== $property->user_id && !$request->user()->hasRole('admin')) {
            abort(403);
        }

        $property->delete();

        return response()->json(['message' => 'Property deleted successfully']);
    }
}
