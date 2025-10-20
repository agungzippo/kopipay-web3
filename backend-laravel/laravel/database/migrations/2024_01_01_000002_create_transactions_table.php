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
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->string('wallet_address', 42); // Ethereum address length
            $table->integer('quantity');
            $table->decimal('total_eth', 12, 6);
            $table->decimal('total_usd', 8, 2)->nullable();
            $table->string('transaction_hash')->unique(); // Our internal transaction hash
            $table->string('blockchain_tx_hash', 66)->nullable(); // Blockchain transaction hash
            $table->enum('status', ['pending', 'completed', 'failed', 'refunded'])->default('pending');
            $table->string('contract_address', 42)->nullable(); // Smart contract address
            $table->unsignedBigInteger('gas_used')->nullable();
            $table->decimal('gas_price', 20, 0)->nullable(); // Gas price in wei
            $table->string('network')->default('sepolia'); // Blockchain network
            $table->json('metadata')->nullable(); // Additional transaction data
            $table->timestamps();

            // Indexes
            $table->index(['wallet_address', 'status']);
            $table->index(['status', 'created_at']);
            $table->index('blockchain_tx_hash');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
