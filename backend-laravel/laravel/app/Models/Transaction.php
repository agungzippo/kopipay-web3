<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_id',
        'wallet_address',
        'quantity',
        'total_eth',
        'total_usd',
        'transaction_hash',
        'blockchain_tx_hash',
        'status',
        'contract_address',
        'gas_used',
        'gas_price',
        'network',
    ];

    protected $casts = [
        'total_eth' => 'decimal:6',
        'total_usd' => 'decimal:2',
        'gas_used' => 'integer',
        'gas_price' => 'decimal:18',
    ];

    const STATUS_PENDING = 'pending';
    const STATUS_COMPLETED = 'completed';
    const STATUS_FAILED = 'failed';
    const STATUS_REFUNDED = 'refunded';

    /**
     * Get the product that owns the transaction.
     */
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * Scope a query to only include completed transactions.
     */
    public function scopeCompleted($query)
    {
        return $query->where('status', self::STATUS_COMPLETED);
    }

    /**
     * Scope a query to only include transactions by wallet address.
     */
    public function scopeByWallet($query, $walletAddress)
    {
        return $query->where('wallet_address', $walletAddress);
    }

    /**
     * Get the formatted total in ETH.
     */
    public function getFormattedTotalEthAttribute()
    {
        return number_format($this->total_eth, 4);
    }

    /**
     * Get the formatted total in USD.
     */
    public function getFormattedTotalUsdAttribute()
    {
        return '$' . number_format($this->total_usd, 2);
    }

    /**
     * Get the transaction URL on blockchain explorer.
     */
    public function getBlockchainExplorerUrlAttribute()
    {
        $baseUrl = match($this->network) {
            'sepolia' => 'https://sepolia.etherscan.io/tx/',
            'mainnet' => 'https://etherscan.io/tx/',
            default => 'https://sepolia.etherscan.io/tx/',
        };

        return $baseUrl . $this->blockchain_tx_hash;
    }

    /**
     * Check if transaction is completed.
     */
    public function isCompleted()
    {
        return $this->status === self::STATUS_COMPLETED;
    }

    /**
     * Check if transaction is pending.
     */
    public function isPending()
    {
        return $this->status === self::STATUS_PENDING;
    }

    /**
     * Check if transaction failed.
     */
    public function isFailed()
    {
        return $this->status === self::STATUS_FAILED;
    }
}
