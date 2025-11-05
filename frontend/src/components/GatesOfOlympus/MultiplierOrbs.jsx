export default function MultiplierOrbs({ orbs }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className="absolute animate-float"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            animationDuration: `${3 + Math.random() * 2}s`,
            animationDelay: `${Math.random()}s`
          }}
        >
          {/* Orb Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-2xl opacity-60 animate-pulse"></div>
          
          {/* Orb */}
          <div className="relative w-20 h-20 bg-gradient-to-br from-purple-400 via-pink-500 to-purple-600 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.8)] border-4 border-white/50 animate-pulse">
            {/* Inner Glow */}
            <div className="absolute inset-2 bg-gradient-to-br from-white/40 to-transparent rounded-full"></div>
            
            {/* Multiplier Value */}
            <div className="relative text-white font-bold text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              {orb.value}x
            </div>

            {/* Sparkle Effect */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping"></div>
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-yellow-300 rounded-full animate-ping delay-300"></div>
          </div>

          {/* Particle Trail */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full animate-ping"
                style={{
                  top: `${Math.cos((i * Math.PI * 2) / 8) * 30}px`,
                  left: `${Math.sin((i * Math.PI * 2) / 8) * 30}px`,
                  animationDelay: `${i * 0.1}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      ))}

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-20px) translateX(10px) rotate(5deg);
          }
          50% {
            transform: translateY(-10px) translateX(-10px) rotate(-5deg);
          }
          75% {
            transform: translateY(-30px) translateX(5px) rotate(3deg);
          }
        }
      `}</style>
    </div>
  );
}
