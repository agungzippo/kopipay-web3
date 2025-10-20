import { useState, useEffect } from 'react';
import { connectWallet, checkWalletConnection, disconnectWallet } from '../utils/web3';

export default function Navbar() {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    checkConnection();

    // Listen untuk perubahan akun
    if (typeof window.ethereum !== 'undefined') {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', () => window.location.reload());
    }

    return () => {
      if (typeof window.ethereum !== 'undefined') {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  const checkConnection = async () => {
    const connection = await checkWalletConnection();
    setWallet(connection);
  };

  const handleAccountsChanged = async (accounts) => {
    if (accounts.length === 0) {
      setWallet(null);
      disconnectWallet();
    } else {
      checkConnection();
    }
  };

  const handleConnect = async () => {
    setLoading(true);
    try {
      const connection = await connectWallet();
      setWallet(connection);
      // Show success notification instead of alert
      showNotification(`🎉 Terhubung ke wallet!`, 'success');
    } catch (error) {
      showNotification(`❌ ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    setWallet(null);
    showNotification('👋 Wallet terputus', 'info');
  };

  const showNotification = (message, type) => {
    // Professional notification system
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-4 rounded-2xl shadow-strong text-white font-semibold animate-scale-in ${
      type === 'success' ? 'bg-green-500' :
      type === 'error' ? 'bg-red-500' : 'bg-blue-500'
    }`;
    notification.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="text-2xl">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
        <span>${message}</span>
        <button class="ml-4 text-white/80 hover:text-white transition-colors" onclick="this.parentElement.parentElement.remove()">×</button>
      </div>
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 5000);
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <nav className="navbar-glass sticky top-0 z-40 animate-slide-in-down" role="navigation" aria-label="Main navigation">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.location.href = '/'}>
            <div className="relative">
              <span className="text-4xl animate-float group-hover:animate-pulse-glow transition-all duration-300">☕</span>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full animate-pulse shadow-glow"></div>
            </div>
            <div>
              <h1 className="text-2xl font-black gradient-text group-hover:scale-105 transition-transform duration-300">KopiPay</h1>
              <p className="text-xs text-amber-200 opacity-75 group-hover:opacity-100 transition-opacity">Web3 Coffee Shop</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="/"
              className="relative text-white hover:text-amber-200 transition-all duration-300 font-medium group px-3 py-2 rounded-lg hover:bg-white/10"
              aria-label="Go to home page"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-lg">🏠</span>
                <span>Home</span>
              </span>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 group-hover:w-full transition-all duration-300"></div>
            </a>
            <a
              href="/products"
              className="relative text-white hover:text-amber-200 transition-all duration-300 font-medium group px-3 py-2 rounded-lg hover:bg-white/10"
              aria-label="Browse products"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-lg">🛍️</span>
                <span>Produk</span>
              </span>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 group-hover:w-full transition-all duration-300"></div>
            </a>
            {wallet && (
              <a
                href="/dashboard"
                className="relative text-white hover:text-amber-200 transition-all duration-300 font-medium group px-3 py-2 rounded-lg hover:bg-white/10"
                aria-label="View dashboard"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-lg">📊</span>
                  <span>Dashboard</span>
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400 group-hover:w-full transition-all duration-300"></div>
              </a>
            )}
          </div>

          {/* Wallet Section */}
          <div className="flex items-center space-x-4">
            {wallet ? (
              <div className="hidden md:flex items-center space-x-4">
                {/* Wallet Info Card */}
                <div className="glass px-4 py-3 rounded-2xl shadow-medium hover:shadow-strong transition-all duration-300 group">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-sm font-bold">🦊</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-white group-hover:text-amber-100 transition-colors">
                        {formatAddress(wallet.address)}
                      </div>
                      <div className="text-xs text-amber-200 flex items-center gap-1">
                        <span className="font-medium">Ξ</span>
                        <span className="font-bold">{parseFloat(wallet.balance).toFixed(4)}</span>
                        <span className="text-green-400 font-bold">•</span>
                        <span className="capitalize font-medium">{wallet.network}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleDisconnect}
                  className="btn-secondary text-sm px-4 py-2 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-300 focus-ring"
                  aria-label="Disconnect wallet"
                >
                  🚪 Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={handleConnect}
                disabled={loading}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 focus-ring"
                aria-label="Connect MetaMask wallet"
              >
                {loading ? (
                  <>
                    <div className="spinner-sm"></div>
                    <span>Connecting...</span>
                  </>
                ) : (
                  <>
                    <span className="text-lg">🦊</span>
                    <span>Connect MetaMask</span>
                  </>
                )}
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white hover:text-amber-200 transition-colors p-2 rounded-lg hover:bg-white/10 focus-ring"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <span className="text-2xl transition-transform duration-300" style={{ transform: isMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                {isMenuOpen ? '✕' : '☰'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden mt-4 pb-4 border-t border-white/20 pt-4 transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'
        }`}>
          <div className="flex flex-col space-y-4">
            <a
              href="/"
              className="text-white hover:text-amber-200 transition-colors py-3 flex items-center gap-3 px-3 rounded-lg hover:bg-white/10"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-lg">🏠</span>
              <span>Home</span>
            </a>
            <a
              href="/products"
              className="text-white hover:text-amber-200 transition-colors py-3 flex items-center gap-3 px-3 rounded-lg hover:bg-white/10"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="text-lg">🛍️</span>
              <span>Produk</span>
            </a>
            {wallet && (
              <a
                href="/dashboard"
                className="text-white hover:text-amber-200 transition-colors py-3 flex items-center gap-3 px-3 rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="text-lg">📊</span>
                <span>Dashboard</span>
              </a>
            )}

            {/* Mobile Wallet Info */}
            {wallet && (
              <div className="glass p-4 rounded-2xl mt-4 shadow-medium">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">🦊</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{formatAddress(wallet.address)}</div>
                      <div className="text-xs text-amber-200">
                        Ξ {parseFloat(wallet.balance).toFixed(4)} • {wallet.network}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      handleDisconnect();
                      setIsMenuOpen(false);
                    }}
                    className="text-red-400 hover:text-red-300 text-sm px-3 py-1 rounded-lg hover:bg-red-500/20 transition-all"
                  >
                    Disconnect
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
