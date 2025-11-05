export default function WinDisplay({ amount, multiplier }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="animate-scale-in">
        {/* Main Win Display */}
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-yellow-400 blur-3xl opacity-50 animate-pulse"></div>
          
          {/* Win Box */}
          <div className="relative bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-8 shadow-[0_0_80px_rgba(251,191,36,0.9)] border-4 border-yellow-200">
            {/* Decorative Elements */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="text-6xl animate-bounce">🏆</div>
            </div>

            {/* Win Text */}
            <div className="text-center">
              <div className="text-white text-3xl font-bold mb-2 animate-pulse">
                BIG WIN!
              </div>
              <div className="text-yellow-100 text-6xl font-bold mb-2 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]">
                Rp {amount.toLocaleString('id-ID')}
              </div>
              {multiplier > 1 && (
                <div className="text-white text-2xl font-semibold">
                  Multiplier: {multiplier}x
                </div>
              )}
            </div>

            {/* Sparkles */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-3xl pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full animate-ping"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${1 + Math.random()}s`
                  }}
                ></div>
              ))}
            </div>
          </div>

          {/* Lightning Bolts */}
          <div className="absolute -top-20 -left-20 text-6xl animate-bounce">⚡</div>
          <div className="absolute -top-20 -right-20 text-6xl animate-bounce delay-300">⚡</div>
          <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-6xl animate-bounce delay-500">⚡</div>
        </div>
      </div>
    </div>
  );
}
