<?php

namespace Database\Factories;

use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Service>
 */
class ServiceFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<Service>
     */
    protected $model = Service::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $cities = [
            'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 
            'Adana', 'Konya', 'Şanlıurfa', 'Gaziantep', 'Kocaeli'
        ];

        $categories = [
            'Temizlik', 'Taşıma', 'Tamir', 'Eğitim', 'Sağlık',
            'Güzellik', 'Bahçıvanlık', 'Boyama', 'Elektrik', 'Su Tesisatı'
        ];

        $titles = [
            'Ev Temizlik Hizmeti',
            'Nakliye ve Taşıma',
            'Elektrikçi Hizmeti',
            'İngilizce Özel Ders',
            'Masaj Terapisi',
            'Bahçe Düzenleme',
            'Dış Cephe Boyama',
            'Su Tesisatı Tamiri',
            'Bilgisayar Tamiri',
            'Kuaför Hizmeti'
        ];

        return [
            'user_id' => User::factory(),
            'title' => fake()->randomElement($titles),
            'description' => fake()->paragraphs(3, true),
            'city' => fake()->randomElement($cities),
            'category' => fake()->randomElement($categories),
            'price' => fake()->optional(0.7)->randomFloat(2, 50, 2000),
            'images' => fake()->optional(0.5)->randomElements([
                'services/sample1.jpg',
                'services/sample2.jpg',
                'services/sample3.jpg'
            ], random_int(1, 3)),
            'status' => fake()->randomElement(['active', 'inactive']),
        ];
    }
}