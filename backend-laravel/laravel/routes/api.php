<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\ProductsController;
use App\Http\Controllers\API\TransactionsController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Products API Routes
Route::prefix('products')->group(function () {
    Route::get('/', [ProductsController::class, 'index']);
    Route::post('/', [ProductsController::class, 'store']);
    Route::get('/categories', [ProductsController::class, 'categories']);
    Route::get('/{product}', [ProductsController::class, 'show']);
    Route::put('/{product}', [ProductsController::class, 'update']);
    Route::delete('/{product}', [ProductsController::class, 'destroy']);
    Route::patch('/{product}/stock', [ProductsController::class, 'updateStock']);
});

// Transactions API Routes
Route::prefix('transactions')->group(function () {
    Route::get('/', [TransactionsController::class, 'index']);
    Route::post('/', [TransactionsController::class, 'store']);
    Route::get('/statistics', [TransactionsController::class, 'statistics']);
    Route::get('/wallet/{walletAddress}', [TransactionsController::class, 'byWallet']);
    Route::get('/{transaction}', [TransactionsController::class, 'show']);
    Route::patch('/{transaction}/status', [TransactionsController::class, 'updateStatus']);
    Route::post('/verify', [TransactionsController::class, 'verify']);
});

// Auth API Routes (for wallet authentication)
Route::prefix('auth')->group(function () {
    Route::post('/login', function (Request $request) {
        $request->validate([
            'wallet_address' => 'required|string|regex:/^0x[a-fA-F0-9]{40}$/',
        ]);

        // For now, just return a simple token
        // In production, you might want to implement proper JWT or similar
        $token = hash('sha256', $request->wallet_address . time());

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'data' => [
                'token' => $token,
                'wallet_address' => $request->wallet_address,
            ],
        ]);
    });

    Route::post('/logout', function (Request $request) {
        // Simple logout - in production, you might want to invalidate the token
        return response()->json([
            'success' => true,
            'message' => 'Logout successful',
        ]);
    });
});

// User API Routes
Route::middleware('auth:sanctum')->prefix('user')->group(function () {
    Route::get('/profile', function (Request $request) {
        return response()->json([
            'success' => true,
            'data' => [
                'wallet_address' => $request->user()->wallet_address ?? 'Not set',
                'transactions_count' => $request->user()->transactions()->count(),
            ],
        ]);
    });
});
