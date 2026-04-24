<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\LostItem;
use App\Models\Claim;
use App\Http\Resources\LostItemResource;

class LostItemController extends Controller
{
    public function index(Request $request)
    {
        $query = LostItem::with(['user', 'property', 'images'])
            ->where('is_validated', true);

        if ($request->filled('city_id')) {
            $query->whereHas('property', function ($q) use ($request) {
                $q->where('city_id', $request->city_id);
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        return LostItemResource::collection($query->paginate(15));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date_lost' => 'required|date',
            'location' => 'required|string',
            'property_id' => 'nullable|exists:properties,id',
        ]);

        $lostItem = $request->user()->lostItems()->create($validated);

        return response()->json($lostItem, 201);
    }

    public function claim(Request $request, LostItem $lostItem)
    {
        $validated = $request->validate([
            'description' => 'required|string', // Proof of ownership
        ]);

        $claim = $lostItem->claims()->create([
            'user_id' => $request->user()->id,
            'description' => $request->description,
            'status' => 'pending',
        ]);

        return response()->json($claim, 201);
    }

    public function validateReport(Request $request, LostItem $lostItem)
    {
        if (!$request->user()->hasRole('admin')) {
            abort(403);
        }

        $lostItem->update(['is_validated' => true]);

        return response()->json(['message' => 'Report validated successfully']);
    }
}
