<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create test users
        User::factory()->create([
            'name' => 'Ahmet',
            'surname' => 'Yılmaz',
            'email' => 'provider@test.com',
            'phone' => '+90 555 123 4567',
            'user_type' => 'service_provider',
        ]);

        User::factory()->create([
            'name' => 'Ayşe',
            'surname' => 'Demir',
            'email' => 'seeker@test.com',
            'phone' => '+90 555 987 6543',
            'user_type' => 'service_seeker',
        ]);

        // Run service seeder
        $this->call([
            ServiceSeeder::class,
        ]);
    }
}
