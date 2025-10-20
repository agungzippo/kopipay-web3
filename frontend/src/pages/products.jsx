import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';
import PaymentModal from '../components/PaymentModal';
import { checkWalletConnection } from '../utils/web3';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    maxPrice: '',
    sort: 'newest'
  });

  // Dummy products data
  const dummyProducts = [
    {
      id: 1,
      name: 'Espresso Premium',
      description: 'Kopi espresso single origin dari Aceh Gayo dengan rasa kuat dan aroma yang menggugah',
      price_eth: '0.0025',
      price_usd: '6.50',
      category: 'Hot Coffee',
      stock: 50,
      emoji: '☕'
    },
    {
      id: 2,
      name: 'Caramel Latte',
      description: 'Perpaduan sempurna antara espresso, susu steamed, dan sirup caramel yang manis',
      price_eth: '0.003',
      price_usd: '7.80',
      category: 'Hot Coffee',
      stock: 35,
      emoji: '🥤'
    },
    {
      id: 3,
      name: 'Cold Brew',
      description: 'Kopi dingin yang diseduh selama 24 jam untuk cita rasa yang smooth dan tidak pahit',
      price_eth: '0.0028',
      price_usd: '7.25',
      category: 'Cold Coffee',
      stock: 42,
      emoji: '🧊'
    },
    {
      id: 4,
      name: 'Matcha Latte',
      description: 'Minuman hijau yang menyegarkan dengan matcha premium dan susu oat',
      price_eth: '0.0032',
      price_usd: '8.30',
      category: 'Tea',
      stock: 28,
      emoji: '🍵'
    },
    {
      id: 5,
      name: 'Nitro Cold Brew',
      description: 'Cold brew dengan nitrogen untuk tekstur creamy seperti stout beer',
      price_eth: '0.0035',
      price_usd: '9.10',
      category: 'Cold Coffee',
      stock: 15,
      emoji: '🍺'
    },
    {
      id: 6,
      name: 'Vietnamese Coffee',
      description: 'Kopi Vietnam klasik dengan kondensasi manis dan espresso robusta',
      price_eth: '0.0022',
      price_usd: '5.70',
      category: 'Specialty',
      stock: 67,
      emoji: '🇻🇳'
    }
  ];

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, filters]);

  const loadData = async () => {
    try {
      // Check wallet connection
      const walletConnection = await checkWalletConnection();
      setWallet(walletConnection);

      // Simulate API call
      setTimeout(() => {
        setProducts(dummyProducts);
        setLoading(false);
      }, 1500);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Price filter
    if (filters.maxPrice) {
      filtered = filtered.filter(product => parseFloat(product.price_eth) <= parseFloat(filters.maxPrice));
    }

    // Sort
    switch (filters.sort) {
      case 'price-asc':
        filtered.sort((a, b) => parseFloat(a.price_eth) - parseFloat(b.price_eth));
        break;
      case 'price-desc':
        filtered.sort((a, b) => parseFloat(b.price_eth) - parseFloat(a.price_eth));
        break;
      case 'rating':
        // For demo, sort by stock (higher stock = more popular)
        filtered.sort((a, b) => b.stock - a.stock);
        break;
      case 'popular':
        filtered.sort((a, b) => b.stock - a.stock);
        break;
      default:
        // newest - keep original order
        break;
    }

    setFilteredProducts(filtered);
  };

  const handleProductPurchase = (product) => {
    if (!wallet) {
      alert('Silakan hubungkan wallet MetaMask terlebih dahulu');
      return;
    }
    setSelectedProduct(product);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (txHash) => {
    setShowPaymentModal(false);
    setSelectedProduct(null);
    // Show success message
    alert(`Pembayaran berhasil! Transaction Hash: ${txHash}`);
  };

  const handlePaymentClose = () => {
    setShowPaymentModal(false);
    setSelectedProduct(null);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-in-up">
          <h1 className="display-2 gradient-text mb-4">
            Koleksi Kopi Premium
          </h1>
          <p className="body-large text-neutral-600 max-w-2xl mx-auto">
            Temukan berbagai pilihan kopi berkualitas tinggi dari seluruh Indonesia.
            Setiap produk dipilih dengan teliti untuk memberikan pengalaman terbaik.
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar filters={filters} onFilterChange={handleFilterChange} />

        {/* Results Summary */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <span className="body-regular text-neutral-600">
                Menampilkan <span className="font-bold text-primary-700">{filteredProducts.length}</span> dari{' '}
                <span className="font-bold text-primary-700">{products.length}</span> produk
              </span>
            </div>
            {filteredProducts.length === 0 && !loading && (
              <div className="text-amber-600 font-medium flex items-center gap-2">
                <span className="text-xl">😔</span>
                <span>Tidak ada produk yang sesuai filter</span>
              </div>
            )}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="skeleton-card"></div>
                <div className="p-6">
                  <div className="skeleton-title mb-4"></div>
                  <div className="skeleton-text mb-2"></div>
                  <div className="skeleton-text w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard
                  product={product}
                  onPurchase={handleProductPurchase}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 animate-fade-in">
            <div className="text-8xl mb-6 opacity-50">🔍</div>
            <h3 className="heading-1 text-neutral-600 mb-4">
              Tidak Ada Produk Ditemukan
            </h3>
            <p className="body-large text-neutral-500 mb-8 max-w-md mx-auto">
              Coba ubah filter pencarian atau kategori untuk menemukan produk yang Anda cari.
            </p>
            <button
              onClick={() => setFilters({ search: '', category: '', maxPrice: '', sort: 'newest' })}
              className="btn-primary px-6 py-3"
              aria-label="Reset all filters"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Load More Button (for future pagination) */}
        {filteredProducts.length > 0 && filteredProducts.length >= 6 && (
          <div className="text-center mt-12 animate-fade-in">
            <button
              className="btn-secondary px-8 py-4 text-lg font-bold flex items-center gap-3 mx-auto group"
              aria-label="Load more products"
            >
              <span className="text-2xl">📚</span>
              <span>Muat Lebih Banyak</span>
              <span className="group-hover:translate-y-1 transition-transform">↓</span>
            </button>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedProduct && wallet && (
        <PaymentModal
          product={selectedProduct}
          wallet={wallet}
          onClose={handlePaymentClose}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 md:hidden animate-scale-in" style={{ animationDelay: '1s' }}>
        <button
          onClick={() => document.querySelector('.glass')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-14 h-14 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-strong hover:shadow-glow flex items-center justify-center text-white text-2xl focus-ring"
          aria-label="Scroll to filters"
        >
          🔍
        </button>
      </div>
    </div>
  );
}
