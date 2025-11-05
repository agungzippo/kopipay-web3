export default function ControlPanel({ balance, bet, setBet, onSpin, isSpinning, autoSpin, setAutoSpin }) {
  const betOptions = [200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000];

  const increaseBet = () => {
    const currentIndex = betOptions.indexOf(bet);
    if (currentIndex < betOptions.length - 1) {
      setBet(betOptions[currentIndex + 1]);
    }
  };

  const decreaseBet = () => {
    const currentIndex = betOptions.indexOf(bet);
    if (currentIndex > 0) {
      setBet(betOptions[currentIndex - 1]);
    }
  };

  const maxBet = () => {
    const maxAffordable = betOptions.filter(b => b <= balance).pop();
    if (maxAffordable) setBet(maxAffordable);
  };

  return (
    <div className="bg-gradient-to-br from-purple-900/60 to-indigo-900/60 backdrop-blur-md border-2 border-yellow-500/50 rounded-2xl p-6 shadow-[0_0_40px_rgba(234,179,8,0.2)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Bet Controls */}
        <div className="flex items-center gap-4">
          <div className="text-yellow-200 font-semibold">BET:</div>
          <div className="flex items-center gap-2">
            <button
              onClick={decreaseBet}
              disabled={isSpinning || bet <= betOptions[0]}
              className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 hover:from-red-400 hover:to-red-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 shadow-lg"
            >
              -
            </button>
            
            <div className="bg-black/40 border-2 border-yellow-400/50 rounded-lg px-6 py-2 min-w-[140px] text-center">
              <div className="text-yellow-300 font-bold text-lg">
                Rp {bet.toLocaleString('id-ID')}
              </div>
            </div>

            <button
              onClick={increaseBet}
              disabled={isSpinning || bet >= betOptions[betOptions.length - 1]}
              className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 hover:from-green-400 hover:to-green-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 shadow-lg"
            >
              +
            </button>

            <button
              onClick={maxBet}
              disabled={isSpinning}
              className="px-4 py-2 bg-gradient-to-br from-orange-500 to-orange-700 hover:from-orange-400 hover:to-orange-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
            >
              MAX
            </button>
          </div>
        </div>

        {/* Spin Button */}
        <button
          onClick={onSpin}
          disabled={isSpinning || balance < bet}
          className={`
            px-12 py-4 rounded-xl font-bold text-xl
            transition-all duration-300
            ${isSpinning 
              ? 'bg-gradient-to-br from-gray-500 to-gray-700 cursor-not-allowed' 
              : 'bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 hover:from-yellow-300 hover:via-yellow-400 hover:to-orange-400 shadow-[0_0_30px_rgba(251,191,36,0.6)] hover:shadow-[0_0_50px_rgba(251,191,36,0.8)] hover:scale-110 active:scale-95'
            }
            ${balance < bet ? 'opacity-50 cursor-not-allowed' : ''}
            text-white
          `}
        >
          {isSpinning ? (
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              SPINNING...
            </div>
          ) : (
            'SPIN'
          )}
        </button>

        {/* Auto Spin Toggle */}
        <div className="flex items-center gap-3">
          <label className="text-yellow-200 font-semibold">AUTO:</label>
          <button
            onClick={() => setAutoSpin(!autoSpin)}
            disabled={isSpinning}
            className={`
              relative w-16 h-8 rounded-full transition-all duration-300
              ${autoSpin 
                ? 'bg-gradient-to-r from-green-500 to-green-600' 
                : 'bg-gray-600'
              }
              ${isSpinning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <div
              className={`
                absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg
                transition-all duration-300
                ${autoSpin ? 'left-9' : 'left-1'}
              `}
            ></div>
          </button>
        </div>
      </div>

      {/* Quick Bet Buttons */}
      <div className="mt-4 flex flex-wrap gap-2">
        <div className="text-yellow-200/70 text-sm mr-2">Quick Bet:</div>
        {betOptions.slice(0, 6).map(amount => (
          <button
            key={amount}
            onClick={() => setBet(amount)}
            disabled={isSpinning || amount > balance}
            className={`
              px-3 py-1 rounded-lg text-sm font-semibold
              transition-all duration-200
              ${bet === amount
                ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-lg scale-105'
                : 'bg-purple-800/50 text-yellow-200 hover:bg-purple-700/50'
              }
              ${amount > balance ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105'}
              disabled:cursor-not-allowed
            `}
          >
            {amount >= 1000 ? `${amount / 1000}K` : amount}
          </button>
        ))}
      </div>

      {/* Warning */}
      {balance < bet && (
        <div className="mt-3 text-red-400 text-sm text-center font-semibold animate-pulse">
          ⚠️ Saldo tidak cukup untuk bet ini
        </div>
      )}
    </div>
  );
}
