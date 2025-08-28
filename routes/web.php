<?php

use App\Http\Controllers\ServiceController;
use App\Http\Controllers\OfferController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page - Service feed
Route::get('/', [ServiceController::class, 'index'])->name('home');

// Service routes
Route::resource('services', ServiceController::class);

// Offer routes
Route::middleware('auth')->group(function () {
    Route::post('services/{service}/offers', [OfferController::class, 'store'])->name('offers.store');
    Route::put('offers/{offer}', [OfferController::class, 'update'])->name('offers.update');
    Route::delete('offers/{offer}', [OfferController::class, 'destroy'])->name('offers.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
