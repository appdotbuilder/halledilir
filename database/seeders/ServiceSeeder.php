<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create service providers
        $serviceProviders = User::factory(10)->create(['user_type' => 'service_provider']);
        
        // Create services for each provider
        foreach ($serviceProviders as $provider) {
            Service::factory(random_int(1, 4))->create([
                'user_id' => $provider->id,
                'status' => 'active'
            ]);
        }
        
        // Create some additional random services
        Service::factory(20)->create(['status' => 'active']);
    }
}