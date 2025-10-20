import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import PaymentModal from '../components/PaymentModal';
import { checkWalletConnection } from '../utils/web3';

export default function Checkout() {
  const router = useRouter();
  const { productId } = router.query;
  
  const [wallet, setWallet] = useState(null);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [successTxHash, setSuccessTxHash] = useState('');

  // Dummy products (sama seperti di products.jsx)
  const dummyProducts = [
    {
      id: 1,
      name: 'Espresso Premium',
      description: 'Kopi espresso single origin dari Aceh Gayo dengan rasa kuat dan aroma yang menggugah',
      price_eth: '0.0025',
      price_usd: '6.50',
      category: 'Espresso',
      stock: 50,
      emoji: '☕'
    },
    {
      id: 2,
      name: 'Caramel Latte',
      description: 'Perpaduan sempurna antara espresso, susu steamed, dan sirup caramel yang manis',
      price_eth: '0.003',
      price_usd: '7.80',
      category: 'Latte',
      stock: 35,
      emoji: '🥤'
    },
    // ... tambahkan produk lainnya
  ];

  useEffect(() => {
    checkConnection();
  }, []);

  useEffect(() => {
    if (productId) {
      loadProduct();
    }
  }, [productId]);

  const checkConnection = async () => {
    const connection = await checkWalletConnection();
    
    if (!connection) {
      alert('⚠️ Silakan hubungkan wallet terlebih dahulu!');
      router.push('/products');
      return;
    }
    
    setWallet(connection);
  };

  const loadProduct = async () => {
    try {
      setLoading(true);
      
      // Simulasi API call
      // const data = await getProductById(productId);
      
      const productData = dummyProducts.find(p => p.id === parseInt(productId));
      
      if (!productData) {
        alert('Produk tidak ditemukan');
        router.push('/products');
        return;
      }
      
      if (productData.stock === 0) {
        alert('Maaf, produk ini stok nya habis');
        router.push('/products');
        return;
      }
      
      setProduct(productData);
    } catch (error) {
      console.error('Error loading product:', error);
      alert('Gagal memuat produk');
      router.push('/products');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = (txHash) => {
    setSuccessTxHash(txHash);
    setShowPaymentModal(false);
    setOrderSuccess(true);
  };

  const handleBackToProducts = () => {
    router.push('/products');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-amber-600 mb-4"></div>
            <p className="text-amber-800 font-semibold">Memuat produk...</p>
          </div>
        </div>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
        <Navbar />
        <main className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-12 text-center">
            <div className="text-8xl mb-6">🎉</div>
            <h1 className="text-4xl font-bold text-green-600 mb-4">
              Pesanan Berhasil!
            </h1>
            <p className="text-xl text-gray-700 mb-8">
              Terima kasih telah berbelanja di KopiPay
            </p>

            <div className="bg-amber-50 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-6xl">{product.emoji}</div>
                <div className="text-left">
                  <div className="font-bold text-xl text-amber-900">{product.name}</div>
                  <div className="text-amber-700">{product.price_eth} ETH</div>
                </div>
              </div>

              <div className="border-t border-amber-200 pt-4">
                <div className="text-sm text-gray-700 mb-2">Transaction Hash:</div>
                <div className="font-mono text-xs bg-white p-3 rounded border break-all">
                  {successTxHash}
                </div>
                <a
                  href={`https://sepolia.etherscan.io/tx/${successTxHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 text-sm mt-3 inline-block"
                >
                  🔍 Lihat di Etherscan →
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleBackToProducts}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-4 rounded-lg font-bold text-lg hover:from-amber-700 hover:to-amber-800 transition-all"
              >
                🛒 Belanja Lagi
              </button>
              
              <button
                onClick={() => router.push('/dashboard')}
                className="w-full bg-white border-2 border-amber-600 text-amber-600 py-4 rounded-lg font-bold text-lg hover:bg-amber-50 transition-all"
              >
                📊 Lihat Riwayat Transaksi
              </button>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 <strong>Tips:</strong> Simpan transaction hash untuk referensi Anda
              </p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex items-center space-x-2 text-sm">
            <a href="/" className="text-amber-700 hover:text-amber-800">Home</a>
            <span className="text-gray-400">›</span>
            <a href="/products" className="text-amber-700 hover:text-amber-800">Produk</a>
            <span className="text-gray-400">›</span>
            <span className="text-gray-600">Checkout</span>
          </nav>
        </div>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-amber-900 mb-8 text-center">
            🛒 Checkout
          </h1>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Product Info */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-amber-900 mb-6">
                Detail Produk
              </h2>

              <div className="text-center mb-6">
                <div className="text-8xl mb-4">{product.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600">{product.description}</p>
              </div>

              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-700">Kategori</span>
                  <span className="font-semibold">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Stok Tersedia</span>
                  <span className="font-semibold text-green-600">{product.stock}</span>
                </div>
                <div className="flex justify-between items-baseline border-t pt-3">
                  <span className="text-gray-700">Harga</span>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-amber-800">
                      {product.price_eth} ETH
                    </div>
                    <div className="text-sm text-gray-500">
                      ≈ ${product.price_usd} USD
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-amber-900 mb-6">
                Informasi Pembayaran
              </h2>

              <div className="space-y-4">
                {/* Wallet Info */}
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-sm font-semibold text-gray-700 mb-2">
                    💼 Wallet Anda
                  </div>
                  <div className="font-mono text-xs break-all mb-2">
                    {wallet.address}
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Saldo:</span>
                    <span className="font-bold text-lg">
                      {parseFloat(wallet.balance).toFixed(4)} ETH
                    </span>
                  </div>
                </div>

                {/* Network Info */}
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-700">🌐 Network:</span>
                    <span className="font-semibold">{wallet.network}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-700">⛓️ Chain ID:</span>
                    <span className="font-semibold">{wallet.chainId}</span>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-amber-50 rounded-lg p-4">
                  <div className="text-sm font-semibold text-gray-700 mb-3">
                    💳 Metode Pembayaran
                  </div>
                  <div className="flex items-center gap-3 bg-white p-3 rounded-lg border-2 border-amber-300">
                    <div className="text-3xl">🦊</div>
                    <div>
                      <div className="font-semibold">MetaMask</div>
                      <div className="text-xs text-gray-500">Ethereum Payment</div>
                    </div>
                  </div>
                </div>

                {/* Warning */}
                {parseFloat(wallet.balance) < parseFloat(product.price_eth) && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <span className="text-xl">⚠️</span>
                      <div className="text-sm text-red-700">
                        <div className="font-semibold mb-1">Saldo Tidak Cukup</div>
                        <div>
                          Anda memerlukan minimal {product.price_eth} ETH untuk transaksi ini
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-3 pt-4">
                  <button
                    onClick={() => setShowPaymentModal(true)}
                    disabled={parseFloat(wallet.balance) < parseFloat(product.price_eth)}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-4 rounded-lg font-bold text-lg hover:from-green-700 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    💰 Lanjutkan Pembayaran
                  </button>

                  <button
                    onClick={handleBackToProducts}
                    className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                  >
                    ← Kembali ke Produk
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start gap-4">
              <div className="text-3xl">🔒</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Keamanan Transaksi</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>✓ Transaksi dilindungi oleh blockchain Ethereum</li>
                  <li>✓ Semua pembayaran dapat diverifikasi secara publik</li>
                  <li>✓ Data Anda dienkripsi end-to-end</li>
                  <li>✓ Tidak ada pihak ketiga yang dapat mengakses wallet Anda</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          product={product}
          wallet={wallet}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      <footer className="bg-amber-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>© 2025 KopiPay Web3 - Powered by Ethereum</p>
        </div>
      </footer>
    </div>
  );
}