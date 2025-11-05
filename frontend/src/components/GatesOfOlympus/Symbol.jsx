export default function Symbol({ symbol, isWinning, isSpinning }) {
  const getSymbolDisplay = (type) => {
    const symbols = {
      'zeus': { text: 'Z', emoji: '⚡', bg: 'from-yellow-400 to-orange-500', glow: 'shadow-[0_0_20px_rgba(251,191,36,0.8)]' },
      'lightning': { text: 'L', emoji: '⚡', bg: 'from-blue-400 to-purple-500', glow: 'shadow-[0_0_20px_rgba(147,197,253,0.8)]' },
      'crown': { text: 'C', emoji: '👑', bg: 'from-yellow-300 to-yellow-600', glow: 'shadow-[0_0_20px_rgba(253,224,71,0.8)]' },
      'chalice': { text: 'H', emoji: '🏆', bg: 'from-amber-400 to-orange-600', glow: 'shadow-[0_0_20px_rgba(251,146,60,0.8)]' },
      'ring': { text: 'R', emoji: '💍', bg: 'from-pink-400 to-purple-600', glow: 'shadow-[0_0_20px_rgba(244,114,182,0.8)]' },
      'gem-red': { text: '♦', emoji: '♦', bg: 'from-red-500 to-red-700', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.6)]' },
      'gem-blue': { text: '♦', emoji: '♦', bg: 'from-blue-500 to-blue-700', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.6)]' },
      'gem-green': { text: '♦', emoji: '♦', bg: 'from-green-500 to-green-700', glow: 'shadow-[0_0_15px_rgba(34,197,94,0.6)]' },
      'gem-purple': { text: '♦', emoji: '♦', bg: 'from-purple-500 to-purple-700', glow: 'shadow-[0_0_15px_rgba(168,85,247,0.6)]' },
      'gem-yellow': { text: '♦', emoji: '♦', bg: 'from-yellow-500 to-yellow-700', glow: 'shadow-[0_0_15px_rgba(234,179,8,0.6)]' }
    };

    return symbols[type] || symbols['gem-yellow'];
  };

  const symbolData = getSymbolDisplay(symbol.type);

  return (
    <div
      className={`
        relative w-full h-full rounded-xl
        bg-gradient-to-br ${symbolData.bg}
        border-2 border-white/30
        flex items-center justify-center
        transition-all duration-300
        ${isWinning ? `${symbolData.glow} scale-110 animate-pulse border-white` : ''}
        ${isSpinning ? 'animate-spin' : ''}
        hover:scale-105
      `}
    >
      {/* Symbol */}
      <div className={`text-6xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] ${isWinning ? 'animate-bounce' : ''}`}>
        {symbolData.text}
      </div>

      {/* Winning Effect */}
      {isWinning && (
        <>
          <div className="absolute inset-0 bg-white/30 rounded-xl animate-pulse"></div>
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-white to-yellow-400 rounded-xl opacity-50 blur-sm animate-pulse"></div>
        </>
      )}

      {/* Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent rounded-xl opacity-60"></div>
      
      {/* Value Badge for High Value Symbols */}
      {symbol.value >= 5 && (
        <div className="absolute -top-1 -right-1 bg-yellow-400 text-purple-900 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
          {symbol.value}x
        </div>
      )}
    </div>
  );
}
