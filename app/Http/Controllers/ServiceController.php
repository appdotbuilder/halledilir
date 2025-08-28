<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreServiceRequest;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Service::with(['user', 'offers'])->active()->latest();

        // Filter by city
        if ($request->filled('city')) {
            $query->where('city', $request->city);
        }

        // Filter by category
        if ($request->filled('category')) {
            $query->where('category', $request->category);
        }

        $services = $query->paginate(12);

        // Mock data for cities and categories
        $cities = [
            'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 
            'Adana', 'Konya', 'Şanlıurfa', 'Gaziantep', 'Kocaeli'
        ];

        $categories = [
            'Temizlik', 'Taşıma', 'Tamir', 'Eğitim', 'Sağlık',
            'Güzellik', 'Bahçıvanlık', 'Boyama', 'Elektrik', 'Su Tesisatı'
        ];

        return Inertia::render('services/index', [
            'services' => $services,
            'cities' => $cities,
            'categories' => $categories,
            'filters' => [
                'city' => $request->city,
                'category' => $request->category,
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // Mock data for cities and categories
        $cities = [
            'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 
            'Adana', 'Konya', 'Şanlıurfa', 'Gaziantep', 'Kocaeli'
        ];

        $categories = [
            'Temizlik', 'Taşıma', 'Tamir', 'Eğitim', 'Sağlık',
            'Güzellik', 'Bahçıvanlık', 'Boyama', 'Elektrik', 'Su Tesisatı'
        ];

        return Inertia::render('services/create', [
            'cities' => $cities,
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreServiceRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = auth()->id();

        // Handle image upload (simplified for now - would use proper file storage)
        if ($request->hasFile('images')) {
            $imagePaths = [];
            foreach ($request->file('images') as $image) {
                $path = $image->store('services', 'public');
                $imagePaths[] = $path;
            }
            $data['images'] = $imagePaths;
        }

        $service = Service::create($data);

        return redirect()->route('services.show', $service)
            ->with('success', 'Hizmet ilanınız başarıyla oluşturuldu.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Service $service)
    {
        $service->load(['user', 'offers.user']);

        return Inertia::render('services/show', [
            'service' => $service,
            'canMakeOffer' => auth()->check() && 
                auth()->user()->user_type === 'service_seeker' &&
                !$service->offers->where('user_id', auth()->id())->count()
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreServiceRequest $request, Service $service)
    {
        // Check if user owns the service
        if ($service->user_id !== auth()->id()) {
            abort(403, 'Unauthorized');
        }

        $data = $request->validated();

        // Handle image upload
        if ($request->hasFile('images')) {
            $imagePaths = [];
            foreach ($request->file('images') as $image) {
                $path = $image->store('services', 'public');
                $imagePaths[] = $path;
            }
            $data['images'] = $imagePaths;
        }

        $service->update($data);

        return redirect()->route('services.show', $service)
            ->with('success', 'Hizmet ilanınız başarıyla güncellendi.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Service $service)
    {
        // Check if user owns the service
        if ($service->user_id !== auth()->id()) {
            abort(403, 'Unauthorized');
        }

        $service->delete();

        return redirect()->route('services.index')
            ->with('success', 'Hizmet ilanınız başarıyla silindi.');
    }
}