import React, { useState, useEffect } from 'react';
import { Sparkles, RotateCcw, Trophy, Clock, Target } from 'lucide-react';

const MemoryGame = () => {
  const emojis = ['🎮', '🎲', '🎯', '🎨', '🎭', '🎪', '🎸', '🎺'];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [bestScore, setBestScore] = useState(localStorage.getItem('memoryGameBest') || null);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    let interval;
    if (isRunning && !gameWon) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, gameWon]);

  useEffect(() => {
    if (matched.length === 16 && matched.length > 0) {
      setGameWon(true);
      setIsRunning(false);
      const score = moves * 1000 + time;
      if (!bestScore || score < parseInt(bestScore)) {
        setBestScore(score);
        localStorage.setItem('memoryGameBest', score.toString());
      }
    }
  }, [matched]);

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, matched: false }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTime(0);
    setIsRunning(false);
    setGameWon(false);
  };

  const handleCardClick = (index) => {
    if (!isRunning) setIsRunning(true);
    if (flipped.length === 2) return;
    if (flipped.includes(index) || matched.includes(index)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          setMatched(prev => [...prev, first, second]);
          setFlipped([]);
        }, 600);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 p-4 md:p-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 20px 20px, #fb923c 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-7xl font-black mb-2 tracking-tight"
            style={{ fontFamily: '"Fredoka", "Righteous", sans-serif' }}>
            <span className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
              Memory Match
            </span>
          </h1>
          <p className="text-orange-700 text-lg font-medium" style={{ fontFamily: '"Nunito", sans-serif' }}>
            Find all the pairs to win!
          </p>
        </div>

        {/* Stats Bar */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-4 mb-6 border-4 border-orange-200">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-orange-600 mb-1">
                <Target className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider" style={{ fontFamily: '"Nunito", sans-serif' }}>Moves</span>
              </div>
              <div className="text-3xl font-black text-orange-700" style={{ fontFamily: '"Fredoka", sans-serif' }}>{moves}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-pink-600 mb-1">
                <Clock className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider" style={{ fontFamily: '"Nunito", sans-serif' }}>Time</span>
              </div>
              <div className="text-3xl font-black text-pink-700" style={{ fontFamily: '"Fredoka", sans-serif' }}>{formatTime(time)}</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-purple-600 mb-1">
                <Trophy className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider" style={{ fontFamily: '"Nunito", sans-serif' }}>Best</span>
              </div>
              <div className="text-3xl font-black text-purple-700" style={{ fontFamily: '"Fredoka", sans-serif' }}>
                {bestScore ? Math.floor(bestScore / 1000) : '-'}
              </div>
            </div>
          </div>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-4 gap-3 md:gap-4 mb-6">
          {cards.map((card, index) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(index)}
              className="aspect-square cursor-pointer perspective-1000"
              style={{
                animation: `slideIn 0.4s ease-out ${index * 0.03}s backwards`
              }}
            >
              <div
                className={`relative w-full h-full transition-all duration-500 transform-style-3d ${
                  flipped.includes(index) || matched.includes(index) ? 'rotate-y-180' : ''
                }`}
              >
                {/* Card Back */}
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 shadow-lg border-4 border-white/50 flex items-center justify-center hover:scale-105 transition-transform">
                  <div className="text-white/30 text-4xl">
                    <Sparkles className="w-8 h-8 md:w-12 md:h-12 animate-pulse" />
                  </div>
                </div>
                
                {/* Card Front */}
                <div className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl shadow-lg border-4 flex items-center justify-center text-5xl md:text-6xl ${
                  matched.includes(index) 
                    ? 'bg-gradient-to-br from-green-300 to-emerald-400 border-green-400 animate-bounce-subtle' 
                    : 'bg-white border-orange-200'
                }`}>
                  {card.emoji}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reset Button */}
        <button
          onClick={initializeGame}
          className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-black py-4 px-8 rounded-2xl shadow-lg transform hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 text-lg border-4 border-orange-200"
          style={{ fontFamily: '"Fredoka", sans-serif' }}
        >
          <RotateCcw className="w-6 h-6" />
          NEW GAME
        </button>

        {/* Win Modal */}
        {gameWon && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full border-4 border-orange-300 animate-scale-in">
              <div className="text-center">
                <div className="text-6xl mb-4 animate-bounce">🎉</div>
                <h2 className="text-4xl font-black mb-2 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent"
                  style={{ fontFamily: '"Fredoka", sans-serif' }}>
                  You Won!
                </h2>
                <p className="text-gray-600 mb-6 text-lg" style={{ fontFamily: '"Nunito", sans-serif' }}>
                  Congratulations on matching all the pairs!
                </p>
                <div className="bg-orange-50 rounded-2xl p-4 mb-6 border-2 border-orange-200">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-orange-600 text-sm font-bold mb-1">MOVES</div>
                      <div className="text-3xl font-black text-orange-700" style={{ fontFamily: '"Fredoka", sans-serif' }}>{moves}</div>
                    </div>
                    <div>
                      <div className="text-pink-600 text-sm font-bold mb-1">TIME</div>
                      <div className="text-3xl font-black text-pink-700" style={{ fontFamily: '"Fredoka", sans-serif' }}>{formatTime(time)}</div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={initializeGame}
                  className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-black py-3 px-6 rounded-xl shadow-lg transform hover:scale-105 active:scale-95 transition-all"
                  style={{ fontFamily: '"Fredoka", sans-serif' }}
                >
                  PLAY AGAIN
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800;900&family=Righteous&display=swap');
        
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        
        .backface-hidden {
          backface-visibility: hidden;
        }
        
        .rotate-y-180 {
          transform: rotateY(180deg);
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }

        .animate-bounce-subtle {
          animation: bounce-subtle 0.5s ease-out;
        }

        @keyframes bounce-subtle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};

export default MemoryGame;