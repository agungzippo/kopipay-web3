import Symbol from './Symbol';

export default function SlotGrid({ grid, isSpinning, multiplier }) {
  return (
    <div className="relative mb-8">
      {/* Multiplier Display */}
      {multiplier > 1 && (
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full text-4xl font-bold shadow-[0_0_40px_rgba(251,191,36,0.8)] animate-bounce">
            {multiplier}x
          </div>
        </div>
      )}

      {/* Grid Container */}
      <div className="relative bg-gradient-to-br from-purple-900/40 to-indigo-900/40 backdrop-blur-md border-4 border-yellow-500/50 rounded-2xl p-6 shadow-[0_0_60px_rgba(234,179,8,0.3)]">
        {/* Decorative Corners */}
        <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-yellow-400 rounded-tl-lg"></div>
        <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-yellow-400 rounded-tr-lg"></div>
        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-yellow-400 rounded-bl-lg"></div>
        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-yellow-400 rounded-br-lg"></div>

        {/* Grid */}
        <div className="grid grid-cols-6 gap-3">
          {grid.map((row, rowIdx) =>
            row.map((cell, colIdx) => (
              <div
                key={cell.id}
                className="aspect-square"
                style={{
                  animation: cell.isNew ? `slideDown 0.5s ease-out ${colIdx * 0.05}s` : 'none'
                }}
              >
                <Symbol
                  symbol={cell.symbol}
                  isWinning={cell.isWinning}
                  isSpinning={isSpinning}
                />
              </div>
            ))
          )}
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 to-transparent rounded-2xl pointer-events-none"></div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
