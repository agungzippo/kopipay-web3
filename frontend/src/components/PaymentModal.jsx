import { useState } from 'react';
import { sendTransaction } from '../utils/web3';

export default function PaymentModal({ product, wallet, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const totalPrice = (parseFloat(product.price_eth) * quantity).toFixed(4);
  const totalUSD = (parseFloat(product.price_usd) * quantity).toFixed(2);
  const gasEstimate = '0.0001'; // Estimated gas fee

  // Address tujuan pembayaran (address merchant/owner)
  const MERCHANT_ADDRESS = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb';

  const handlePayment = async () => {
    if (!showConfirmation) {
      setShowConfirmation(true);
      return;
    }

    try {
      setLoading(true);
      setShowConfirmation(false);

      // Kirim transaksi via MetaMask
      const result = await sendTransaction(MERCHANT_ADDRESS, totalPrice);

      setTxHash(result.transactionHash);

      // Simulasi save ke backend
      // await createTransaction({
      //   product_id: product.id,
      //   quantity: quantity,
      //   total_eth: totalPrice,
      //   wallet_address: wallet.address,
      //   transaction_hash: result.transactionHash
      // });

      // Tampilkan success
      setTimeout(() => {
        onSuccess(result.transactionHash);
      }, 3000);

    } catch (error) {
      console.error('Payment error:', error);
      alert('Pembayaran gagal: ' + error.message);
      setLoading(false);
      setShowConfirmation(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 modal-backdrop flex items-center justify-center z-50 p-4" onClick={handleClose}>
      <div className="modal-content max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button
          onClick={handleClose}
          disabled={loading}
          className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 text-2xl disabled:opacity-50 focus-ring rounded-full p-1"
          aria-label="Close payment modal"
        >
          ✕
        </button>

        {!txHash ? (
          <>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="text-6xl mb-4 animate-float">{product.emoji}</div>
              <h2 className="display-2 gradient-text mb-2">
                Konfirmasi Pembayaran
              </h2>
              <p className="body-regular text-neutral-600">
                {product.name}
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block heading-3 text-primary-700 mb-4 flex items-center gap-2">
                <span className="text-2xl">🔢</span>
                <span>Jumlah Pesanan</span>
              </label>
              <div className="flex items-center justify-center gap-6 bg-neutral-50 rounded-2xl p-6">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={loading || quantity <= 1}
                  className="w-12 h-12 bg-white hover:bg-primary-50 border-2 border-primary-200 hover:border-primary-300 rounded-xl font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus-ring"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <div className="text-center">
                  <div className="text-4xl font-black text-primary-700 mb-1">{quantity}</div>
                  <div className="text-sm text-neutral-500">pcs</div>
                </div>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={loading || quantity >= product.stock}
                  className="w-12 h-12 bg-white hover:bg-primary-50 border-2 border-primary-200 hover:border-primary-300 rounded-xl font-bold text-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 focus-ring"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <p className="text-sm text-neutral-500 text-center mt-3">
                Stok tersedia: <span className="font-semibold text-primary-600">{product.stock}</span>
              </p>
            </div>

            {/* Order Summary */}
            <div className="glass rounded-2xl p-6 mb-8 shadow-medium">
              <h3 className="heading-3 text-primary-700 mb-4 flex items-center gap-2">
                <span className="text-2xl">📋</span>
                <span>Ringkasan Pesanan</span>
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                  <span className="body-regular text-neutral-700">Harga Satuan</span>
                  <span className="font-bold text-primary-700">{product.price_eth} ETH</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                  <span className="body-regular text-neutral-700">Jumlah</span>
                  <span className="font-bold text-primary-700">× {quantity}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-200">
                  <span className="body-regular text-neutral-700">Biaya Gas (estimasi)</span>
                  <span className="font-bold text-neutral-600">{gasEstimate} ETH</span>
                </div>
                <div className="flex justify-between items-center py-3 border-t-2 border-primary-200 pt-4">
                  <span className="heading-3 text-primary-700">Total Pembayaran</span>
                  <div className="text-right">
                    <div className="text-2xl font-black gradient-text">
                      {(parseFloat(totalPrice) + parseFloat(gasEstimate)).toFixed(4)} ETH
                    </div>
                    <div className="text-sm text-neutral-500">
                      ≈ ${(parseFloat(totalUSD) + 0.25).toFixed(2)} USD
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Wallet Info */}
            <div className="bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-lg font-bold">🦊</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-neutral-800 mb-1">MetaMask Wallet</div>
                  <div className="font-mono text-sm text-neutral-600 break-all">
                    {wallet.address}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-neutral-600 mb-1">Saldo ETH</div>
                  <div className="font-bold text-green-600">{parseFloat(wallet.balance).toFixed(4)} ETH</div>
                </div>
                <div>
                  <div className="text-neutral-600 mb-1">Network</div>
                  <div className="font-bold text-blue-600 capitalize">{wallet.network}</div>
                </div>
              </div>
            </div>

            {/* Warnings */}
            {parseFloat(wallet.balance) < (parseFloat(totalPrice) + parseFloat(gasEstimate)) && (
              <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div className="flex-1">
                    <div className="font-bold text-red-700 mb-1">Saldo Tidak Cukup</div>
                    <div className="text-sm text-red-600">
                      Anda memerlukan minimal {(parseFloat(totalPrice) + parseFloat(gasEstimate)).toFixed(4)} ETH untuk transaksi ini
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-8">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🔒</span>
                <div className="flex-1">
                  <div className="text-sm text-amber-800">
                    <div className="font-bold mb-1">Transaksi Aman</div>
                    <div>Pembayaran diproses melalui blockchain Ethereum dan tidak dapat dibatalkan setelah konfirmasi.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              {!showConfirmation ? (
                <button
                  onClick={handlePayment}
                  disabled={parseFloat(wallet.balance) < (parseFloat(totalPrice) + parseFloat(gasEstimate))}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 py-4 text-lg font-bold focus-ring"
                  aria-label="Proceed to payment confirmation"
                >
                  <span className="text-2xl">💳</span>
                  <span>Lanjutkan Pembayaran</span>
                  <span className="text-xl">→</span>
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="text-center p-4 bg-red-50 border-2 border-red-200 rounded-2xl">
                    <div className="text-2xl mb-2">⚠️</div>
                    <div className="font-bold text-red-700 mb-1">Konfirmasi Pembayaran</div>
                    <div className="text-sm text-red-600">
                      Pastikan detail pesanan sudah benar. Transaksi tidak dapat dibatalkan.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowConfirmation(false)}
                      disabled={loading}
                      className="flex-1 btn-secondary py-4 text-lg font-bold focus-ring"
                      aria-label="Cancel payment"
                    >
                      ← Batal
                    </button>
                    <button
                      onClick={handlePayment}
                      disabled={loading}
                      className="flex-1 btn-success disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 py-4 text-lg font-bold focus-ring"
                      aria-label="Confirm and pay"
                    >
                      {loading ? (
                        <>
                          <div className="spinner-sm"></div>
                          <span>Memproses...</span>
                        </>
                      ) : (
                        <>
                          <span className="text-xl">✅</span>
                          <span>Bayar Sekarang</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <button
                onClick={handleClose}
                disabled={loading}
                className="w-full btn-ghost py-3 text-neutral-600 hover:text-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed focus-ring"
                aria-label="Cancel and close modal"
              >
                Tutup
              </button>
            </div>
          </>
        ) : (
          // Success State
          <div className="text-center py-8">
            <div className="text-8xl mb-6 animate-bounce">🎉</div>
            <h3 className="display-2 gradient-text mb-4">
              Pembayaran Berhasil!
            </h3>
            <p className="body-large text-neutral-600 mb-8">
              Transaksi Anda sedang diproses di blockchain Ethereum
            </p>

            <div className="glass rounded-2xl p-6 mb-8 shadow-medium">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">✅</span>
                </div>
                <div className="text-left flex-1">
                  <div className="font-bold text-neutral-800 mb-1">Transaction Hash</div>
                  <div className="font-mono text-sm text-neutral-600 break-all bg-neutral-50 p-3 rounded-lg">
                    {txHash}
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <a
                  href={`https://sepolia.etherscan.io/tx/${txHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm px-4 py-2 flex items-center gap-2 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-300 focus-ring"
                  aria-label="View transaction on Etherscan"
                >
                  <span>🔍</span>
                  <span>Lihat di Etherscan</span>
                  <span className="text-xs">↗️</span>
                </a>
              </div>
            </div>

            <div className="animate-pulse">
              <div className="text-4xl mb-4">⏳</div>
              <p className="body-small text-neutral-500">
                Menunggu konfirmasi blockchain...
              </p>
              <div className="mt-4 flex justify-center">
                <div className="spinner"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
