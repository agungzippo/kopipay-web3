<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->decimal('price_eth', 12, 6); // Support up to 6 decimal places for ETH
            $table->decimal('original_price_eth', 12, 6)->nullable();
            $table->decimal('price_usd', 8, 2)->nullable();
            $table->string('category');
            $table->integer('stock')->default(0);
            $table->integer('discount')->default(0); // Percentage discount
            $table->decimal('rating', 2, 1)->default(0.0);
            $table->string('emoji')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            // Indexes
            $table->index(['is_active', 'stock']);
            $table->index('category');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
