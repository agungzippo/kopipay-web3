<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class TransactionsController extends Controller
{
    /**
     * Display a listing of transactions.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Transaction::with('product');

        // Filter by wallet address if provided
        if ($request->has('wallet_address') && $request->wallet_address) {
            $query->byWallet($request->wallet_address);
        }

        // Filter by status
        if ($request->has('status') && $request->status) {
            $query->where('status', $request->status);
        }

        // Filter by date range
        if ($request->has('start_date') && $request->start_date) {
            $query->whereDate('created_at', '>=', $request->start_date);
        }

        if ($request->has('end_date') && $request->end_date) {
            $query->whereDate('created_at', '<=', $request->end_date);
        }

        $transactions = $query->orderBy('created_at', 'desc')->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $transactions,
        ]);
    }

    /**
     * Store a new transaction.
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'product_id' => 'required|exists:products,id',
            'wallet_address' => 'required|string|regex:/^0x[a-fA-F0-9]{40}$/',
            'quantity' => 'required|integer|min:1',
            'blockchain_tx_hash' => 'nullable|string|regex:/^0x[a-fA-F0-9]{64}$/',
            'contract_address' => 'nullable|string|regex:/^0x[a-fA-F0-9]{40}$/',
            'gas_used' => 'nullable|integer|min:0',
            'gas_price' => 'nullable|numeric|min:0',
            'network' => 'nullable|string',
            'metadata' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Check if product exists and is active
        $product = Product::findOrFail($request->product_id);
        if (!$product->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'Product is not available',
            ], 400);
        }

        // Check stock availability
        if ($product->stock < $request->quantity) {
            return response()->json([
                'success' => false,
                'message' => 'Insufficient stock',
            ], 400);
        }

        // Calculate totals
        $totalEth = $product->price_eth * $request->quantity;
        $totalUsd = $product->price_usd ? $product->price_usd * $request->quantity : null;

        // Create transaction
        $transaction = Transaction::create([
            'product_id' => $request->product_id,
            'wallet_address' => $request->wallet_address,
            'quantity' => $request->quantity,
            'total_eth' => $totalEth,
            'total_usd' => $totalUsd,
            'transaction_hash' => Str::uuid()->toString(),
            'blockchain_tx_hash' => $request->blockchain_tx_hash,
            'status' => Transaction::STATUS_PENDING,
            'contract_address' => $request->contract_address,
            'gas_used' => $request->gas_used,
            'gas_price' => $request->gas_price,
            'network' => $request->network ?? 'sepolia',
            'metadata' => $request->metadata,
        ]);

        // Reduce product stock
        $product->decrement('stock', $request->quantity);

        return response()->json([
            'success' => true,
            'message' => 'Transaction created successfully',
            'data' => $transaction->load('product'),
        ], 201);
    }

    /**
     * Display the specified transaction.
     */
    public function show(Transaction $transaction): JsonResponse
    {
        return response()->json([
            'success' => true,
            'data' => $transaction->load('product'),
        ]);
    }

    /**
     * Update transaction status.
     */
    public function updateStatus(Request $request, Transaction $transaction): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:pending,completed,failed,refunded',
            'blockchain_tx_hash' => 'nullable|string|regex:/^0x[a-fA-F0-9]{64}$/',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $oldStatus = $transaction->status;
        $transaction->update([
            'status' => $request->status,
            'blockchain_tx_hash' => $request->blockchain_tx_hash ?? $transaction->blockchain_tx_hash,
        ]);

        // If transaction failed or refunded, restore stock
        if (in_array($request->status, [Transaction::STATUS_FAILED, Transaction::STATUS_REFUNDED]) &&
            $oldStatus === Transaction::STATUS_PENDING) {
            $transaction->product->increment('stock', $transaction->quantity);
        }

        return response()->json([
            'success' => true,
            'message' => 'Transaction status updated successfully',
            'data' => $transaction->load('product'),
        ]);
    }

    /**
     * Verify transaction on blockchain.
     */
    public function verify(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'transaction_hash' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $transaction = Transaction::where('transaction_hash', $request->transaction_hash)
            ->with('product')
            ->first();

        if (!$transaction) {
            return response()->json([
                'success' => false,
                'message' => 'Transaction not found',
            ], 404);
        }

        // Here you would typically verify the transaction on the blockchain
        // For now, we'll just return the transaction status

        return response()->json([
            'success' => true,
            'message' => 'Transaction verification completed',
            'data' => [
                'transaction' => $transaction,
                'verified' => $transaction->isCompleted(),
                'status' => $transaction->status,
            ],
        ]);
    }

    /**
     * Get transactions by wallet address.
     */
    public function byWallet(Request $request, string $walletAddress): JsonResponse
    {
        $validator = Validator::make(['wallet_address' => $walletAddress], [
            'wallet_address' => 'required|string|regex:/^0x[a-fA-F0-9]{40}$/',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid wallet address',
                'errors' => $validator->errors(),
            ], 422);
        }

        $transactions = Transaction::byWallet($walletAddress)
            ->with('product')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return response()->json([
            'success' => true,
            'data' => $transactions,
        ]);
    }

    /**
     * Get transaction statistics.
     */
    public function statistics(Request $request): JsonResponse
    {
        $stats = [
            'total_transactions' => Transaction::count(),
            'completed_transactions' => Transaction::completed()->count(),
            'pending_transactions' => Transaction::where('status', Transaction::STATUS_PENDING)->count(),
            'failed_transactions' => Transaction::where('status', Transaction::STATUS_FAILED)->count(),
            'total_volume_eth' => Transaction::completed()->sum('total_eth'),
            'total_volume_usd' => Transaction::completed()->sum('total_usd'),
            'unique_buyers' => Transaction::completed()->distinct('wallet_address')->count(),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }
}
