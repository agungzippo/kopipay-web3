import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dummy featured products
  const dummyFeaturedProducts = [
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
    {
      id: 3,
      name: 'Cold Brew',
      description: 'Kopi dingin yang diseduh selama 24 jam untuk cita rasa yang smooth dan tidak pahit',
      price_eth: '0.0028',
      price_usd: '7.25',
      category: 'Cold Coffee',
      stock: 42,
      emoji: '🧊'
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setFeaturedProducts(dummyFeaturedProducts);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleProductPurchase = (product) => {
    router.push(`/checkout?productId=${product.id}`);
  };

  const stats = [
    { label: 'Happy Customers', value: '10,000+', icon: '😊' },
    { label: 'Products Sold', value: '50,000+', icon: '📦' },
    { label: 'ETH Processed', value: '250+', icon: 'Ξ' },
    { label: 'Avg Rating', value: '4.9/5', icon: '⭐' }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-bg text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>
        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-slide-in-up">
            <div className="text-8xl mb-8 animate-float">☕</div>
            <h1 className="display-1 mb-6 animate-fade-in">
              Selamat Datang di <span className="gradient-text">KopiPay</span>
            </h1>
            <p className="body-large mb-8 max-w-2xl mx-auto animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
              Nikmati pengalaman berbelanja kopi premium dengan teknologi Web3.
              Bayar dengan Ethereum, dapatkan produk berkualitas tinggi, dan rasakan kemudahan transaksi blockchain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
              <button
                onClick={() => router.push('/products')}
                className="btn-primary px-8 py-4 text-lg font-bold flex items-center justify-center gap-3 group"
                aria-label="Browse coffee products"
              >
                <span className="text-2xl">🛍️</span>
                <span>Jelajahi Produk</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button
                onClick={() => document.getElementById('featured').scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary px-8 py-4 text-lg font-bold flex items-center justify-center gap-3"
                aria-label="Learn more about KopiPay"
              >
                <span className="text-2xl">ℹ️</span>
                <span>Pelajari Lebih Lanjut</span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: '1s' }}>
          <div className="text-4xl opacity-20">☕</div>
        </div>
        <div className="absolute bottom-20 right-10 animate-float" style={{ animationDelay: '2s' }}>
          <div className="text-4xl opacity-20">🧊</div>
        </div>
        <div className="absolute top-1/2 right-20 animate-float" style={{ animationDelay: '1.5s' }}>
          <div className="text-4xl opacity-20">🥤</div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-slide-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">{stat.icon}</div>
                <div className="heading-2 gradient-text mb-2">{stat.value}</div>
                <div className="body-small text-neutral-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="featured" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-in-up">
            <h2 className="display-2 gradient-text mb-4">
              Produk Unggulan
            </h2>
            <p className="body-large text-neutral-600 max-w-2xl mx-auto">
              Temukan koleksi kopi premium kami yang dipilih dengan teliti untuk memberikan pengalaman terbaik
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="skeleton-card"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <ProductCard
                    product={product}
                    onPurchase={handleProductPurchase}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <button
              onClick={() => router.push('/products')}
              className="btn-primary px-8 py-4 text-lg font-bold flex items-center gap-3 mx-auto group"
              aria-label="View all products"
            >
              <span className="text-2xl">📚</span>
              <span>Lihat Semua Produk</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-in-up">
            <h2 className="display-2 gradient-text mb-4">
              Mengapa Memilih KopiPay?
            </h2>
            <p className="body-large text-neutral-600 max-w-2xl mx-auto">
              Kami menggabungkan kecintaan pada kopi berkualitas dengan inovasi teknologi blockchain
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔒',
                title: 'Transaksi Aman',
                description: 'Setiap pembayaran dilindungi oleh teknologi blockchain Ethereum yang tidak dapat dimanipulasi'
              },
              {
                icon: '⚡',
                title: 'Pembayaran Cepat',
                description: 'Proses pembayaran instan dengan MetaMask. Tidak perlu menunggu transfer bank'
              },
              {
                icon: '🌱',
                title: 'Kopi Berkualitas',
                description: 'Hanya kopi premium dari petani lokal yang dipilih dengan standar tinggi'
              }
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="glass p-8 rounded-2xl text-center shadow-medium hover:shadow-strong transition-all duration-300 animate-slide-in-up group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-6xl mb-6 group-hover:animate-bounce">{feature.icon}</div>
                <h3 className="heading-2 text-primary-700 mb-4">{feature.title}</h3>
                <p className="body-regular text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-bg text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-slide-in-up">
            <h2 className="display-2 mb-6">
              Siap untuk Pengalaman Baru?
            </h2>
            <p className="body-large mb-8 opacity-90">
              Bergabunglah dengan ribuan pelanggan yang telah merasakan kemudahan berbelanja kopi dengan Web3
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push('/products')}
                className="btn-primary px-8 py-4 text-lg font-bold flex items-center justify-center gap-3 group"
                aria-label="Start shopping now"
              >
                <span className="text-2xl">🚀</span>
                <span>Mulai Berbelanja</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button
                onClick={() => window.open('https://metamask.io', '_blank')}
                className="btn-secondary px-8 py-4 text-lg font-bold flex items-center justify-center gap-3"
                aria-label="Download MetaMask"
              >
                <span className="text-2xl">🦊</span>
                <span>Install MetaMask</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">☕</span>
                <span className="text-2xl font-black gradient-text">KopiPay</span>
              </div>
              <p className="body-regular text-neutral-300 mb-4">
                Platform e-commerce kopi pertama di Indonesia yang menggunakan teknologi Web3 dan pembayaran Ethereum.
              </p>
              <div className="flex gap-4">
                {['🐦', '📘', '📷', '💼'].map((icon, index) => (
                  <button
                    key={index}
                    className="w-10 h-10 bg-neutral-800 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors"
                    aria-label={`Social media link ${index + 1}`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="heading-3 mb-4">Produk</h4>
              <ul className="space-y-2 body-small text-neutral-300">
                <li><a href="/products" className="hover:text-white transition-colors">Semua Produk</a></li>
                <li><a href="/products?category=espresso" className="hover:text-white transition-colors">Espresso</a></li>
                <li><a href="/products?category=latte" className="hover:text-white transition-colors">Latte</a></li>
                <li><a href="/products?category=cold" className="hover:text-white transition-colors">Cold Brew</a></li>
              </ul>
            </div>

            <div>
              <h4 className="heading-3 mb-4">Dukungan</h4>
              <ul className="space-y-2 body-small text-neutral-300">
                <li><a href="#" className="hover:text-white transition-colors">Bantuan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kontak</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-8 text-center">
            <p className="body-small text-neutral-400">
              © 2025 KopiPay Web3 - Powered by Ethereum • Made with ❤️ in Indonesia
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
