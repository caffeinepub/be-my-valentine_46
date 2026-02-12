import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

interface FloatingHeart {
  id: number;
  left: number;
  size: number;
  duration: number;
}

export default function App() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [accepted, setAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ left: '55%', top: '60%' });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const heartIdCounter = useRef(0);

  // Get name from URL query parameter, default to "Mansvi"
  const params = new URLSearchParams(window.location.search);
  const queryName = params.get('name');
  const displayName = queryName && queryName.trim() !== '' ? queryName : 'Mansvi';

  // Create floating hearts
  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart: FloatingHeart = {
        id: heartIdCounter.current++,
        left: Math.random() * 100,
        size: Math.random() * 20 + 10,
        duration: Math.random() * 3 + 3,
      };
      setHearts((prev) => [...prev, newHeart]);

      // Remove heart after animation completes
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, newHeart.duration * 1000);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // Attempt to play audio on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        // Autoplay blocked, silently fail
      });
    }
  }, []);

  const moveNoButton = () => {
    if (!noButtonRef.current) return;

    const buttonWidth = noButtonRef.current.offsetWidth;
    const buttonHeight = noButtonRef.current.offsetHeight;
    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    setNoButtonPos({
      left: `${randomX}px`,
      top: `${randomY}px`,
    });
  };

  const handleNoHover = () => {
    moveNoButton();
  };

  const handleNoTouch = (e: React.TouchEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-rose-400 via-pink-300 to-rose-200 overflow-hidden romantic-bg">
        <audio ref={audioRef} loop>
          <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
        </audio>
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart absolute text-white pointer-events-none"
            style={{
              left: `${heart.left}vw`,
              fontSize: `${heart.size}px`,
              animationDuration: `${heart.duration}s`,
            }}
          >
            ❤️
          </div>
        ))}
        <div className="text-center text-white px-8 max-w-2xl romantic-content">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 romantic-title">
            Yayyyyy! 🥰❤️
          </h1>
          <div className="space-y-4 text-lg md:text-2xl leading-relaxed romantic-text">
            <p className="font-semibold">
              {displayName}, you just made me the happiest person in the world!
            </p>
            <p>
              I can't believe you said yes! My heart is overflowing with joy and excitement. 
              This moment is everything I've been dreaming of, and I promise to cherish every 
              second we spend together.
            </p>
            <p>
              You are the most amazing person I know, and I can't wait to create beautiful 
              memories with you. Thank you for making this Valentine's Day absolutely perfect! 💕
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-pink-300 via-rose-200 to-amber-100 overflow-hidden romantic-bg">
      <audio ref={audioRef} loop>
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart absolute text-white pointer-events-none"
          style={{
            left: `${heart.left}vw`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Glass card */}
      <div className="glass-card-romantic backdrop-blur-xl bg-white/30 p-12 rounded-[32px] text-center shadow-romantic text-white max-w-md mx-4 romantic-content">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 romantic-title leading-tight">
          {displayName} ❤️
          <br />
          <span className="text-3xl md:text-4xl">Will you be my Valentine?</span>
        </h1>
      </div>

      {/* Yes button */}
      <button
        onClick={handleYesClick}
        className="fixed px-8 py-4 text-xl font-semibold rounded-full border-none cursor-pointer bg-rose-500 text-white hover:bg-rose-600 transition-all duration-300 shadow-romantic-button hover:shadow-romantic-button-hover hover:scale-105"
        style={{ left: '35%', top: '60%' }}
      >
        Yes 💖
      </button>

      {/* No button */}
      <button
        ref={noButtonRef}
        onMouseEnter={handleNoHover}
        onTouchStart={handleNoTouch}
        className="fixed px-8 py-4 text-xl font-semibold rounded-full border-none cursor-pointer bg-white/90 text-rose-500 hover:bg-white transition-all duration-300 shadow-romantic-button"
        style={noButtonPos}
      >
        No 😅
      </button>

      {/* Footer */}
      <footer className="fixed bottom-4 left-0 right-0 text-center text-white/90 text-sm">
        <p>
          © {new Date().getFullYear()} · Built with <Heart className="inline w-4 h-4 text-rose-400 fill-rose-400" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              window.location.hostname || 'valentine-app'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
