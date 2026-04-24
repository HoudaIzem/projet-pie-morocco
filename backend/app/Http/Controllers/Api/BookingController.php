<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Booking;
use App\Models\Property;
use Carbon\Carbon;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->hasRole('owner')) {
            $bookings = Booking::whereHas('property', function ($query) use ($user) {
                $query->where('user_id', $user->id);
            })->with(['user', 'property'])->get();
        } else {
            $bookings = Booking::where('user_id', $user->id)
                ->with(['property.city', 'property.images'])
                ->get();
        }

        return response()->json($bookings);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'property_id' => 'required|exists:properties,id',
            'check_in' => 'required|date|after:today',
            'check_out' => 'required|date|after:check_in',
            'payment_method' => 'required|in:stripe,cash',
        ]);

        $property = Property::findOrFail($request->property_id);

        // Check availability - proper date overlap detection
        $conflicting = Booking::where('property_id', $property->id)
            ->where('status', '!=', 'cancelled')
            ->where(function ($query) use ($request) {
                $query->where(function ($q) use ($request) {
                    // Booking starts before checkout and ends after checkin
                    $q->where('check_in', '<', $request->check_out)
                      ->where('check_out', '>', $request->check_in);
                });
            })->exists();

        if ($conflicting) {
            return response()->json([
                'message' => 'Property is not available for these dates',
                'status' => 'unavailable'
            ], 422);
        }

        $checkIn = Carbon::parse($request->check_in);
        $checkOut = Carbon::parse($request->check_out);
        $nights = $checkIn->diffInDays($checkOut);
        $totalPrice = $nights * $property->price_per_night;

        $booking = Booking::create([
            'user_id' => $request->user()->id,
            'property_id' => $property->id,
            'check_in' => $request->check_in,
            'check_out' => $request->check_out,
            'total_price' => $totalPrice,
            'status' => 'pending',
            'payment_method' => $request->payment_method,
            'payment_status' => 'pending',
        ]);

        return response()->json($booking->load('property'), 201);
    }

    public function update(Request $request, Booking $booking)
    {
        $user = $request->user();
        $property = $booking->property;

        // Only owner or admin can confirm
        if ($request->status === 'confirmed') {
            if ($user->id !== $property->user_id && !$user->hasRole('admin')) {
                abort(403);
            }
        }

        // Both traveler and owner can cancel
        if ($request->status === 'cancelled') {
            if ($user->id !== $booking->user_id && $user->id !== $property->user_id && !$user->hasRole('admin')) {
                abort(403);
            }
        }

        $validated = $request->validate([
            'status' => 'required|in:confirmed,cancelled,pending',
            'payment_status' => 'sometimes|string',
        ]);

        $booking->update($validated);

        return response()->json($booking);
    }
}
