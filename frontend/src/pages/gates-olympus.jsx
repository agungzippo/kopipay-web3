import { useState, useEffect, useCallback } from 'react';
import SlotGrid from '../components/GatesOfOlympus/SlotGrid';
import ControlPanel from '../components/GatesOfOlympus/ControlPanel';
import WinDisplay from '../components/GatesOfOlympus/WinDisplay';
import MultiplierOrbs from '../components/GatesOfOlympus/MultiplierOrbs';

export default function GatesOfOlympus() {
  const [balance, setBalance] = useState(1000000);
  const [bet, setBet] = useState(1000);
  const [isSpinning, setIsSpinning] = useState(false);
  const [grid, setGrid] = useState([]);
  const [multiplier, setMultiplier] = useState(1);
  const [totalWin, setTotalWin] = useState(0);
  const [currentWin, setCurrentWin] = useState(0);
  const [showWin, setShowWin] = useState(false);
  const [orbMultipliers, setOrbMultipliers] = useState([]);
  const [autoSpin, setAutoSpin] = useState(false);
  const [spinCount, setSpinCount] = useState(0);

  // Initialize grid
  useEffect(() => {
    initializeGrid();
  }, []);

  const initializeGrid = () => {
    const newGrid = [];
    for (let row = 0; row < 5; row++) {
      const rowData = [];
      for (let col = 0; col < 6; col++) {
        rowData.push({
          id: `${row}-${col}-${Date.now()}`,
          symbol: getRandomSymbol(),
          row,
          col,
          isWinning: false,
          isNew: false
        });
      }
      newGrid.push(rowData);
    }
    setGrid(newGrid);
  };

  const getRandomSymbol = () => {
    const symbols = [
      { type: 'zeus', value: 50, weight: 5 },
      { type: 'lightning', value: 25, weight: 8 },
      { type: 'crown', value: 12, weight: 10 },
      { type: 'chalice', value: 8, weight: 12 },
      { type: 'ring', value: 5, weight: 15 },
      { type: 'gem-red', value: 2, weight: 20 },
      { type: 'gem-blue', value: 1.5, weight: 20 },
      { type: 'gem-green', value: 1.2, weight: 20 },
      { type: 'gem-purple', value: 1, weight: 20 },
      { type: 'gem-yellow', value: 0.8, weight: 20 }
    ];

    const totalWeight = symbols.reduce((sum, s) => sum + s.weight, 0);
    let random = Math.random() * totalWeight;

    for (const symbol of symbols) {
      random -= symbol.weight;
      if (random <= 0) {
        return symbol;
      }
    }
    return symbols[symbols.length - 1];
  };

  const handleSpin = async () => {
    if (isSpinning || balance < bet) return;

    setIsSpinning(true);
    setBalance(prev => prev - bet);
    setTotalWin(0);
    setCurrentWin(0);
    setMultiplier(1);
    setShowWin(false);
    setOrbMultipliers([]);

    // Generate new grid
    const newGrid = [];
    for (let row = 0; row < 5; row++) {
      const rowData = [];
      for (let col = 0; col < 6; col++) {
        rowData.push({
          id: `${row}-${col}-${Date.now()}-${Math.random()}`,
          symbol: getRandomSymbol(),
          row,
          col,
          isWinning: false,
          isNew: true
        });
      }
      newGrid.push(rowData);
    }
    setGrid(newGrid);

    // Random multiplier orbs
    if (Math.random() < 0.3) {
      const numOrbs = Math.floor(Math.random() * 4) + 1;
      const orbs = [];
      for (let i = 0; i < numOrbs; i++) {
        const multipliers = [2, 3, 5, 10, 15, 20, 50, 100, 500];
        orbs.push({
          id: `orb-${i}`,
          value: multipliers[Math.floor(Math.random() * multipliers.length)],
          x: Math.random() * 80 + 10,
          y: Math.random() * 60 + 20
        });
      }
      setOrbMultipliers(orbs);
    }

    // Wait for animation
    setTimeout(() => {
      checkWins(newGrid, 1);
    }, 1500);
  };

  const checkWins = (currentGrid, currentMultiplier) => {
    const symbolCounts = {};
    const winningPositions = new Set();

    // Count symbols
    currentGrid.forEach((row, rowIdx) => {
      row.forEach((cell, colIdx) => {
        const symbolType = cell.symbol.type;
        if (!symbolCounts[symbolType]) {
          symbolCounts[symbolType] = [];
        }
        symbolCounts[symbolType].push({ row: rowIdx, col: colIdx });
      });
    });

    // Check for wins (8+ matching symbols)
    let hasWin = false;
    let winAmount = 0;

    Object.entries(symbolCounts).forEach(([symbolType, positions]) => {
      if (positions.length >= 8) {
        hasWin = true;
        positions.forEach(pos => {
          winningPositions.add(`${pos.row}-${pos.col}`);
        });

        const symbolValue = currentGrid[positions[0].row][positions[0].col].symbol.value;
        winAmount += positions.length * symbolValue * bet * currentMultiplier;
      }
    });

    if (hasWin) {
      // Mark winning symbols
      const updatedGrid = currentGrid.map((row, rowIdx) =>
        row.map((cell, colIdx) => ({
          ...cell,
          isWinning: winningPositions.has(`${rowIdx}-${colIdx}`)
        }))
      );
      setGrid(updatedGrid);
      setCurrentWin(winAmount);
      setTotalWin(prev => prev + winAmount);

      // Apply multiplier from orbs
      const newMultiplier = currentMultiplier + orbMultipliers.reduce((sum, orb) => sum + orb.value, 0);
      setMultiplier(newMultiplier);

      // Tumble after delay
      setTimeout(() => {
        tumbleGrid(updatedGrid, newMultiplier);
      }, 1000);
    } else {
      // No more wins, end spin
      setIsSpinning(false);
      if (totalWin > 0) {
        setBalance(prev => prev + totalWin);
        setShowWin(true);
        setTimeout(() => setShowWin(false), 3000);
      }
    }
  };

  const tumbleGrid = (currentGrid, currentMultiplier) => {
    const newGrid = currentGrid.map(row => [...row]);

    // Remove winning symbols
    for (let col = 0; col < 6; col++) {
      let emptySpaces = 0;
      for (let row = 4; row >= 0; row--) {
        if (newGrid[row][col].isWinning) {
          emptySpaces++;
        } else if (emptySpaces > 0) {
          newGrid[row + emptySpaces][col] = {
            ...newGrid[row][col],
            row: row + emptySpaces,
            isWinning: false,
            isNew: false
          };
        }
      }

      // Fill empty spaces with new symbols
      for (let i = 0; i < emptySpaces; i++) {
        newGrid[i][col] = {
          id: `${i}-${col}-${Date.now()}-${Math.random()}`,
          symbol: getRandomSymbol(),
          row: i,
          col,
          isWinning: false,
          isNew: true
        };
      }
    }

    setGrid(newGrid);

    // Check for new wins
    setTimeout(() => {
      checkWins(newGrid, currentMultiplier);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-900 to-indigo-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('/olympus-bg.jpg')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      
      {/* Lightning Effects */}
      <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-yellow-400/30 to-transparent animate-pulse"></div>
      <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-blue-400/30 to-transparent animate-pulse delay-500"></div>

      {/* Stars - Fixed positions to avoid hydration error */}
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style={{
            top: `${(i * 17) % 100}%`,
            left: `${(i * 23) % 100}%`,
            animationDelay: `${(i % 3)}s`,
            opacity: 0.3 + ((i % 7) / 10)
          }}
        ></div>
      ))}

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400 mb-2 drop-shadow-[0_0_30px_rgba(250,204,21,0.5)] animate-pulse-glow">
            GATES OF OLYMPUS 1000
          </h1>
          <p className="text-yellow-200/80 text-lg">Kekuatan Zeus Menanti Anda</p>
        </div>

        {/* Balance Display */}
        <div className="flex justify-center gap-8 mb-6">
          <div className="bg-gradient-to-br from-yellow-600/30 to-yellow-800/30 backdrop-blur-sm border-2 border-yellow-400/50 rounded-lg px-6 py-3">
            <div className="text-yellow-200/70 text-sm">Balance</div>
            <div className="text-2xl font-bold text-yellow-300">
              Rp {balance.toLocaleString('id-ID')}
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-600/30 to-green-800/30 backdrop-blur-sm border-2 border-green-400/50 rounded-lg px-6 py-3">
            <div className="text-green-200/70 text-sm">Total Win</div>
            <div className="text-2xl font-bold text-green-300">
              Rp {totalWin.toLocaleString('id-ID')}
            </div>
          </div>
        </div>

        {/* Multiplier Orbs */}
        {orbMultipliers.length > 0 && (
          <MultiplierOrbs orbs={orbMultipliers} />
        )}

        {/* Main Game Area */}
        <div className="max-w-7xl mx-auto">
          <SlotGrid 
            grid={grid} 
            isSpinning={isSpinning}
            multiplier={multiplier}
          />

          {/* Win Display */}
          {showWin && totalWin > 0 && (
            <WinDisplay amount={totalWin} multiplier={multiplier} />
          )}

          {/* Control Panel */}
          <ControlPanel
            balance={balance}
            bet={bet}
            setBet={setBet}
            onSpin={handleSpin}
            isSpinning={isSpinning}
            autoSpin={autoSpin}
            setAutoSpin={setAutoSpin}
          />
        </div>

        {/* Footer Info */}
        <div className="text-center mt-8 text-yellow-200/50 text-sm">
          <p>Min Bet: Rp 200 | Max Bet: Rp 100,000</p>
          <p>Win dengan 8+ simbol yang sama | Multiplier hingga 500x</p>
        </div>
      </div>
    </div>
  );
}
