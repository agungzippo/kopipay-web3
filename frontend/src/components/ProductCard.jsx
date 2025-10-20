import { useState } from 'react';

export default function ProductCard({ product, onPurchase }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handlePurchase = () => {
    if (onPurchase) {
      onPurchase(product);
    }
  };

  return (
    <div
      className="product-card group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePurchase}
      role="button"
      tabIndex={0}
      aria-label={`Purchase ${product.name} for ${product.price_eth} ETH`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handlePurchase();
        }
      }}
    >
      <div className="bg-white rounded-2xl shadow-medium overflow-hidden h-full transition-all duration-300 group-hover:shadow-strong group-hover:-translate-y-2">
        {/* Product Image */}
        <div className="relative aspect-square bg-gradient-to-br from-amber-50 to-orange-50 overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="skeleton-avatar w-16 h-16 rounded-full"></div>
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center text-8xl group-hover:scale-110 transition-transform duration-500">
            {product.emoji}
          </div>

          {/* Stock Badge */}
          {product.stock > 0 && product.stock <= 5 && (
            <div className="absolute top-3 left-3">
              <span className="badge-warning text-xs px-2 py-1">
                ⚡ Limited Stock
              </span>
            </div>
          )}

          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-bold text-lg bg-red-500 px-4 py-2 rounded-full">
                Out of Stock
              </span>
            </div>
          )}

          {/* Hover Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="absolute bottom-4 left-4 right-4">
              <button
                className="w-full btn-primary text-sm py-2 px-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePurchase();
                }}
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : `🛒 Buy for ${product.price_eth} ETH`}
              </button>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="heading-3 text-neutral-900 group-hover:text-primary-700 transition-colors duration-300 line-clamp-2">
                {product.name}
              </h3>
              <p className="text-sm text-neutral-600 mt-1 line-clamp-2">
                {product.description}
              </p>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold gradient-text">
                {product.price_eth} ETH
              </span>
              <span className="text-sm text-neutral-500">
                ≈ ${product.price_usd}
              </span>
            </div>
            <div className="text-right">
              <div className="text-xs text-neutral-500">Stock</div>
              <div className={`text-sm font-semibold ${
                product.stock > 10 ? 'text-green-600' :
                product.stock > 0 ? 'text-amber-600' : 'text-red-600'
              }`}>
                {product.stock > 0 ? `${product.stock} left` : 'Sold out'}
              </div>
            </div>
          </div>

          {/* Category Badge */}
          <div className="flex items-center justify-between">
            <span className="badge-primary text-xs">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-neutral-500">
              <span>⭐</span>
              <span>4.8</span>
              <span className="text-neutral-400">•</span>
              <span>120 reviews</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
