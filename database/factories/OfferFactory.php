<?php

namespace Database\Factories;

use App\Models\Offer;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Offer>
 */
class OfferFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Offer>
     */
    protected $model = Offer::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'service_id' => Service::factory(),
            'user_id' => User::factory(),
            'price' => fake()->randomFloat(2, 25, 1500),
            'message' => fake()->optional(0.7)->paragraph(),
            'status' => fake()->randomElement(['pending', 'accepted', 'rejected']),
        ];
    }
}