<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Espresso Premium',
                'description' => 'Kopi espresso single origin dari Aceh Gayo dengan rasa kuat dan aroma yang menggugah',
                'price_eth' => 0.0025,
                'original_price_eth' => 0.003,
                'price_usd' => 6.50,
                'category' => 'Espresso',
                'stock' => 50,
                'discount' => 15,
                'rating' => 4.9,
                'emoji' => '☕',
                'is_active' => true,
            ],
            [
                'name' => 'Caramel Latte',
                'description' => 'Perpaduan sempurna antara espresso, susu steamed, dan sirup caramel yang manis',
                'price_eth' => 0.003,
                'price_usd' => 7.80,
                'category' => 'Latte',
                'stock' => 35,
                'discount' => 0,
                'rating' => 4.8,
                'emoji' => '🥤',
                'is_active' => true,
            ],
            [
                'name' => 'Cappuccino Classic',
                'description' => 'Kombinasi espresso dengan foam susu yang creamy dan taburan bubuk cokelat',
                'price_eth' => 0.0028,
                'price_usd' => 7.30,
                'category' => 'Cappuccino',
                'stock' => 42,
                'discount' => 0,
                'rating' => 4.7,
                'emoji' => '☕',
                'is_active' => true,
            ],
            [
                'name' => 'Arabica Toraja',
                'description' => 'Biji kopi arabica murni dari Sulawesi dengan karakter unik dan kompleks',
                'price_eth' => 0.0045,
                'price_usd' => 11.70,
                'category' => 'Single Origin',
                'stock' => 20,
                'discount' => 0,
                'rating' => 4.9,
                'emoji' => '🌰',
                'is_active' => true,
            ],
            [
                'name' => 'Robusta Java',
                'description' => 'Kopi robusta khas Jawa dengan rasa bold dan body yang kuat',
                'price_eth' => 0.0035,
                'price_usd' => 9.10,
                'category' => 'Robusta',
                'stock' => 30,
                'discount' => 0,
                'rating' => 4.6,
                'emoji' => '☕',
                'is_active' => true,
            ],
            [
                'name' => 'Mocha Delight',
                'description' => 'Perpaduan espresso, cokelat, dan susu dengan whipped cream di atasnya',
                'price_eth' => 0.0032,
                'price_usd' => 8.30,
                'category' => 'Mocha',
                'stock' => 28,
                'discount' => 0,
                'rating' => 4.8,
                'emoji' => '🍫',
                'is_active' => true,
            ],
            [
                'name' => 'Cold Brew',
                'description' => 'Kopi yang diseduh dengan metode cold brew selama 24 jam untuk rasa yang smooth',
                'price_eth' => 0.0022,
                'price_usd' => 5.70,
                'category' => 'Cold Brew',
                'stock' => 40,
                'discount' => 10,
                'rating' => 4.7,
                'emoji' => '🧊',
                'is_active' => true,
            ],
            [
                'name' => 'Vanilla Latte',
                'description' => 'Espresso dengan susu dan sirup vanilla yang creamy dan aromatik',
                'price_eth' => 0.003,
                'price_usd' => 7.80,
                'category' => 'Latte',
                'stock' => 33,
                'discount' => 0,
                'rating' => 4.6,
                'emoji' => '🥤',
                'is_active' => true,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
