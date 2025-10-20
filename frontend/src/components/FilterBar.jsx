import { useState } from 'react';

export default function FilterBar({ filters, onFilterChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const clearAllFilters = () => {
    onFilterChange({
      search: '',
      category: '',
      maxPrice: '',
      sort: 'newest'
    });
  };

  const activeFiltersCount = [filters.search, filters.category, filters.maxPrice].filter(Boolean).length;

  return (
    <div className="glass rounded-2xl shadow-glow p-6 mb-12 animate-slide-in-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-lg">
            <span className="text-2xl">🔍</span>
          </div>
          <div>
            <h2 className="heading-2 gradient-text flex items-center gap-2">
              <span>Filter & Cari Produk</span>
              {activeFiltersCount > 0 && (
                <span className="badge-info text-xs px-2 py-1">
                  {activeFiltersCount} aktif
                </span>
              )}
            </h2>
            <p className="text-sm text-neutral-600 mt-1">
              Temukan kopi favoritmu dengan mudah
            </p>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="md:hidden btn-secondary text-sm px-4 py-2 flex items-center gap-2"
          aria-label={isExpanded ? 'Hide filters' : 'Show filters'}
          aria-expanded={isExpanded}
        >
          <span>{isExpanded ? '🔽' : '🔼'}</span>
          <span>{isExpanded ? 'Sembunyikan' : 'Tampilkan'}</span>
        </button>
      </div>

      <div className={`grid md:grid-cols-4 gap-6 transition-all duration-300 ${
        isExpanded ? 'block' : 'hidden md:grid'
      }`}>
        {/* Search */}
        <div className="group">
          <label className="block text-sm font-bold text-primary-700 mb-3 flex items-center gap-2">
            <span className="text-lg">🔍</span>
            <span>Cari Produk</span>
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Ketik nama kopi..."
              value={filters.search}
              onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
              className="input-styled w-full pl-12 pr-4 py-3 text-neutral-800 placeholder-neutral-400 focus-ring"
              aria-label="Search products"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-500">
              <span className="text-lg">🔍</span>
            </div>
          </div>
        </div>

        {/* Category */}
        <div className="group">
          <label className="block text-sm font-bold text-primary-700 mb-3 flex items-center gap-2">
            <span className="text-lg">🏷️</span>
            <span>Kategori</span>
          </label>
          <div className="relative">
            <select
              value={filters.category}
              onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
              className="select-styled w-full pr-10 py-3 text-neutral-800 focus-ring appearance-none cursor-pointer"
              aria-label="Filter by category"
            >
              <option value="">🌟 Semua Kategori</option>
              <option value="Hot Coffee">☕ Hot Coffee</option>
              <option value="Cold Coffee">🧊 Cold Coffee</option>
              <option value="Specialty">✨ Specialty</option>
              <option value="Tea">🍵 Tea</option>
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-primary-500 pointer-events-none">
              <span className="text-sm">▼</span>
            </div>
          </div>
        </div>

        {/* Price Range */}
        <div className="group">
          <label className="block text-sm font-bold text-primary-700 mb-3 flex items-center gap-2">
            <span className="text-lg">💰</span>
            <span>Harga Max (ETH)</span>
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.001"
              placeholder="0.010"
              value={filters.maxPrice}
              onChange={(e) => onFilterChange({ ...filters, maxPrice: e.target.value })}
              className="input-styled w-full pl-12 pr-4 py-3 text-neutral-800 placeholder-neutral-400 focus-ring"
              aria-label="Maximum price in ETH"
              min="0"
              max="10"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-500 font-bold">
              Ξ
            </div>
          </div>
        </div>

        {/* Sort */}
        <div className="group">
          <label className="block text-sm font-bold text-primary-700 mb-3 flex items-center gap-2">
            <span className="text-lg">📊</span>
            <span>Urutkan</span>
          </label>
          <div className="relative">
            <select
              value={filters.sort}
              onChange={(e) => onFilterChange({ ...filters, sort: e.target.value })}
              className="select-styled w-full pr-10 py-3 text-neutral-800 focus-ring appearance-none cursor-pointer"
              aria-label="Sort products"
            >
              <option value="newest">🕒 Terbaru</option>
              <option value="price-asc">💰 Harga: Rendah → Tinggi</option>
              <option value="price-desc">💰 Harga: Tinggi → Rendah</option>
              <option value="rating">⭐ Rating Tertinggi</option>
              <option value="popular">🔥 Terpopuler</option>
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-primary-500 pointer-events-none">
              <span className="text-sm">▼</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {(filters.search || filters.category || filters.maxPrice) && (
        <div className="mt-6 pt-6 border-t border-primary-200 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <span>🎯</span>
              <span className="font-medium">Filter Aktif:</span>
            </div>
            <button
              onClick={clearAllFilters}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium hover:underline transition-colors"
              aria-label="Clear all filters"
            >
              Hapus Semua
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.search && (
              <span className="badge badge-info flex items-center gap-1 animate-scale-in">
                <span>🔍</span>
                <span>"{filters.search}"</span>
                <button
                  onClick={() => onFilterChange({ ...filters, search: '' })}
                  className="ml-1 hover:text-red-600 transition-colors"
                  aria-label="Remove search filter"
                >
                  ✕
                </button>
              </span>
            )}
            {filters.category && (
              <span className="badge badge-success flex items-center gap-1 animate-scale-in">
                <span>🏷️</span>
                <span>{filters.category}</span>
                <button
                  onClick={() => onFilterChange({ ...filters, category: '' })}
                  className="ml-1 hover:text-red-600 transition-colors"
                  aria-label="Remove category filter"
                >
                  ✕
                </button>
              </span>
            )}
            {filters.maxPrice && (
              <span className="badge badge-warning flex items-center gap-1 animate-scale-in">
                <span>💰</span>
                <span>Max: {filters.maxPrice} ETH</span>
                <button
                  onClick={() => onFilterChange({ ...filters, maxPrice: '' })}
                  className="ml-1 hover:text-red-600 transition-colors"
                  aria-label="Remove price filter"
                >
                  ✕
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
