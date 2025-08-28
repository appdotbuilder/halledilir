<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreOfferRequest;
use App\Models\Offer;
use App\Models\Service;
use Inertia\Inertia;

class OfferController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreOfferRequest $request, Service $service)
    {
        // Check if user already made an offer
        $existingOffer = $service->offers()->where('user_id', auth()->id())->first();
        
        if ($existingOffer) {
            return back()->withErrors(['price' => 'Bu hizmet için zaten bir teklifiniz bulunmaktadır.']);
        }

        $data = $request->validated();
        $data['user_id'] = auth()->id();
        $data['service_id'] = $service->id;

        Offer::create($data);

        return redirect()->route('services.show', $service)
            ->with('success', 'Teklifiniz başarıyla gönderildi.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreOfferRequest $request, Offer $offer)
    {
        // Check if user owns the offer
        if ($offer->user_id !== auth()->id()) {
            abort(403, 'Unauthorized');
        }

        $offer->update($request->validated());

        return redirect()->route('services.show', $offer->service)
            ->with('success', 'Teklifiniz başarıyla güncellendi.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Offer $offer)
    {
        // Check if user owns the offer
        if ($offer->user_id !== auth()->id()) {
            abort(403, 'Unauthorized');
        }

        $service = $offer->service;
        $offer->delete();

        return redirect()->route('services.show', $service)
            ->with('success', 'Teklifiniz başarıyla silindi.');
    }
}