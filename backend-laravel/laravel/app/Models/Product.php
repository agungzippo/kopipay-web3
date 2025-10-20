<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'price_eth',
        'original_price_eth',
        'price_usd',
        'category',
        'stock',
        'discount',
        'rating',
        'emoji',
        'is_active',
    ];

    protected $casts = [
        'price_eth' => 'decimal:6',
        'original_price_eth' => 'decimal:6',
        'price_usd' => 'decimal:2',
        'rating' => 'decimal:1',
        'is_active' => 'boolean',
    ];

    /**
     * Get the transactions for the product.
     */
    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }

    /**
     * Scope a query to only include active products.
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope a query to only include products in stock.
     */
    public function scopeInStock($query)
    {
        return $query->where('stock', '>', 0);
    }

    /**
     * Get the formatted price in ETH.
     */
    public function getFormattedPriceEthAttribute()
    {
        return number_format($this->price_eth, 4);
    }

    /**
     * Get the formatted price in USD.
     */
    public function getFormattedPriceUsdAttribute()
    {
        return '$' . number_format($this->price_usd, 2);
    }

    /**
     * Check if product has discount.
     */
    public function getHasDiscountAttribute()
    {
        return $this->discount > 0;
    }

    /**
     * Get the discounted price.
     */
    public function getDiscountedPriceEthAttribute()
    {
        if ($this->discount > 0) {
            return $this->price_eth * (1 - $this->discount / 100);
        }
        return $this->price_eth;
    }
}
