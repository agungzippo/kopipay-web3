import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { checkWalletConnection } from '../utils/web3';

export default function Dashboard() {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSpent: 0,
    totalTransactions: 0,
    favoriteCategory: '',
    lastPurchase: null
  });

  // Dummy transaction data
  const dummyTransactions = [
    {
      id: 1,
      product_name: 'Espresso Premium',
      amount_eth: '0.0025',
      amount_usd: '6.50',
      transaction_hash: '0x1234567890abcdef1234567890abcdef12345678',
      status: 'confirmed',
      created_at: '2025-01-15T10:30:00Z',
      category: 'Hot Coffee'
    },
    {
      id: 2,
      product_name: 'Caramel Latte',
      amount_eth: '0.003',
      amount_usd: '7.80',
      transaction_hash: '0xabcdef1234567890abcdef1234567890abcdef12',
      status: 'confirmed',
      created_at: '2025-01-14T14:20:00Z',
      category: 'Hot Coffee'
    },
    {
      id: 3,
      product_name: 'Cold Brew',
      amount_eth: '0.0028',
      amount_usd: '7.25',
      transaction_hash: '0x7890abcdef1234567890abcdef1234567890abcd',
      status: 'pending',
      created_at: '2025-01-13T09:15:00Z',
      category: 'Cold Coffee'
    }
  ];

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const walletConnection = await checkWalletConnection();
      if (!walletConnection) {
        // Redirect to home if not connected
        window.location.href = '/';
        return;
      }
      setWallet(walletConnection);

      // Simulate API call
      setTimeout(() => {
        setTransactions(dummyTransactions);
        calculateStats(dummyTransactions);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      setLoading(false);
    }
  };

  const calculateStats = (txns) => {
    const totalSpent = txns.reduce((sum, tx) => sum + parseFloat(tx.amount_eth), 0);
    const confirmedTxns = txns.filter(tx => tx.status === 'confirmed');

    // Calculate favorite category
    const categoryCount = {};
    txns.forEach(tx => {
      categoryCount[tx.category] = (categoryCount[tx.category] || 0) + 1;
    });
    const favoriteCategory = Object.keys(categoryCount).reduce((a, b) =>
      categoryCount[a] > categoryCount[b] ? a : b, '');

    setStats({
      totalSpent,
      totalTransactions: txns.length,
      favoriteCategory,
      lastPurchase: txns[0] || null
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="badge-success">✅ Confirmed</span>;
      case 'pending':
        return <span className="badge-warning">⏳ Pending</span>;
      case 'failed':
        return <span className="badge-error">❌ Failed</span>;
      default:
        return <span className="badge">Unknown</span>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="skeleton-title mb-8"></div>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="skeleton-card"></div>
              ))}
            </div>
            <div className="skeleton-title mb-4"></div>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton-card h-24"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 animate-slide-in-up">
          <h1 className="display-2 gradient-text mb-4">
            Dashboard KopiPay
          </h1>
          <p className="body-large text-neutral-600">
            Pantau aktivitas pembelian dan riwayat transaksi Anda
          </p>
        </div>

        {/* Wallet Info Card */}
        <div className="glass rounded-2xl p-6 mb-8 shadow-medium animate-slide-in-up">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-3xl font-bold">🦊</span>
              </div>
              <div>
                <h3 className="heading-2 text-white mb-1">MetaMask Wallet</h3>
                <p className="body-regular text-amber-200 font-mono">
                  {formatAddress(wallet.address)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white mb-1">
                Ξ {parseFloat(wallet.balance).toFixed(4)}
              </div>
              <div className="text-sm text-amber-200">
                {wallet.network}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {[
            {
              title: 'Total Dibelanjakan',
              value: `${stats.totalSpent.toFixed(4)} ETH`,
              subvalue: `≈ $${(stats.totalSpent * 2600).toFixed(2)}`,
              icon: '💰',
              color: 'from-green-400 to-green-500'
            },
            {
              title: 'Total Transaksi',
              value: stats.totalTransactions,
              subvalue: 'Pembelian berhasil',
              icon: '📊',
              color: 'from-blue-400 to-blue-500'
            },
            {
              title: 'Kategori Favorit',
              value: stats.favoriteCategory || 'Belum ada',
              subvalue: 'Berdasarkan pembelian',
              icon: '🏆',
              color: 'from-purple-400 to-purple-500'
            },
            {
              title: 'Pembelian Terakhir',
              value: stats.lastPurchase ? formatDate(stats.lastPurchase.created_at).split(',')[0] : 'Belum ada',
              subvalue: stats.lastPurchase ? stats.lastPurchase.product_name : 'Belum ada pembelian',
              icon: '🕒',
              color: 'from-orange-400 to-orange-500'
            }
          ].map((stat, index) => (
            <div
              key={stat.title}
              className="glass rounded-2xl p-6 shadow-medium hover:shadow-strong transition-all duration-300 animate-slide-in-up group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center shadow-lg group-hover:animate-pulse-glow`}>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
              </div>
              <div className="text-white">
                <h4 className="heading-3 mb-2">{stat.title}</h4>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-amber-200 opacity-75">{stat.subvalue}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Transaction History */}
        <div className="animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="heading-1 gradient-text flex items-center gap-3">
              <span className="text-3xl">📋</span>
              <span>Riwayat Transaksi</span>
            </h2>
            <button
              className="btn-secondary px-4 py-2 text-sm flex items-center gap-2"
              aria-label="Refresh transactions"
            >
              <span className="text-lg">🔄</span>
              <span>Refresh</span>
            </button>
          </div>

          {transactions.length > 0 ? (
            <div className="space-y-4">
              {transactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className="glass rounded-2xl p-6 shadow-medium hover:shadow-strong transition-all duration-300 animate-slide-in-left group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-400 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-2xl">☕</span>
                      </div>
                      <div className="text-white">
                        <h4 className="heading-3 mb-1">{transaction.product_name}</h4>
                        <div className="flex items-center gap-4 text-sm text-amber-200">
                          <span className="flex items-center gap-1">
                            <span>Ξ</span>
                            <span className="font-bold">{transaction.amount_eth}</span>
                          </span>
                          <span>•</span>
                          <span>${transaction.amount_usd}</span>
                          <span>•</span>
                          <span>{transaction.category}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="mb-2">
                        {getStatusBadge(transaction.status)}
                      </div>
                      <div className="text-sm text-amber-200 mb-3">
                        {formatDate(transaction.created_at)}
                      </div>
                      <a
                        href={`https://sepolia.etherscan.io/tx/${transaction.transaction_hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost text-xs px-3 py-1 hover:bg-white/10 transition-colors inline-flex items-center gap-1"
                        aria-label="View transaction on Etherscan"
                      >
                        <span>🔍</span>
                        <span>Etherscan</span>
                        <span className="text-xs">↗️</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 glass rounded-2xl shadow-medium animate-fade-in">
              <div className="text-8xl mb-6 opacity-50">📭</div>
              <h3 className="heading-1 text-neutral-600 mb-4">
                Belum Ada Transaksi
              </h3>
              <p className="body-large text-neutral-500 mb-8 max-w-md mx-auto">
                Anda belum melakukan pembelian apapun. Mulai berbelanja untuk melihat riwayat transaksi Anda di sini.
              </p>
              <button
                onClick={() => window.location.href = '/products'}
                className="btn-primary px-6 py-3"
                aria-label="Start shopping"
              >
                Mulai Berbelanja
              </button>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 animate-slide-in-up" style={{ animationDelay: '0.6s' }}>
          <h3 className="heading-2 gradient-text mb-6 flex items-center gap-3">
            <span className="text-2xl">⚡</span>
            <span>Aksi Cepat</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Belanja Lagi',
                description: 'Jelajahi produk kopi terbaru',
                icon: '🛍️',
                action: () => window.location.href = '/products',
                color: 'from-amber-400 to-orange-500'
              },
              {
                title: 'Lihat Produk Favorit',
                description: 'Temukan kopi favorit Anda',
                icon: '⭐',
                action: () => window.location.href = `/products?category=${stats.favoriteCategory}`,
                color: 'from-purple-400 to-purple-500'
              },
              {
                title: 'Bantuan & Dukungan',
                description: 'Butuh bantuan? Hubungi kami',
                icon: '💬',
                action: () => alert('Fitur dukungan akan segera hadir!'),
                color: 'from-blue-400 to-blue-500'
              }
            ].map((action, index) => (
              <button
                key={action.title}
                onClick={action.action}
                className="glass rounded-2xl p-6 text-left hover:shadow-strong transition-all duration-300 animate-scale-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-14 h-14 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center shadow-lg mb-4 group-hover:animate-pulse-glow`}>
                  <span className="text-2xl">{action.icon}</span>
                </div>
                <h4 className="heading-3 text-white mb-2">{action.title}</h4>
                <p className="body-small text-amber-200">{action.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
