import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface WinnerCelebrationProps {
  winner: "X" | "O";
  onComplete?: () => void;
}

interface Confetti {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
  delay: number;
}

export default function WinnerCelebration({ winner, onComplete }: WinnerCelebrationProps) {
  const [confetti, setConfetti] = useState<Confetti[]>([]);

  useEffect(() => {
    const colors = winner === "X" 
      ? ["#ff4d9a", "#ff6bb5", "#ff8ac9", "#ffa8dd"]
      : ["#33b5e5", "#4fc3f7", "#6dd5fa", "#81e4ff"];

    const particles: Confetti[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        id: i,
        x: Math.random() * 100,
        y: -20,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
      });
    }
    setConfetti(particles);

    // Play celebration sound using Web Audio API
    const audioContext = new AudioContext();
    const playNote = (frequency: number, duration: number, startTime: number, volume: number = 0.3) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(volume, audioContext.currentTime + startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + startTime + duration);
      
      oscillator.start(audioContext.currentTime + startTime);
      oscillator.stop(audioContext.currentTime + startTime + duration);
    };

    // Victory fanfare melody
    playNote(523.25, 0.15, 0);     // C5
    playNote(659.25, 0.15, 0.15);  // E5
    playNote(783.99, 0.15, 0.3);   // G5
    playNote(1046.50, 0.4, 0.45);  // C6 (long)
  }, [winner]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      data-testid="winner-celebration"
    >
      {/* Confetti */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {confetti.map((piece) => (
          <motion.div
            key={piece.id}
            initial={{ 
              x: `${piece.x}vw`, 
              y: `${piece.y}vh`,
              rotate: piece.rotation,
              scale: 0,
            }}
            animate={{
              y: "120vh",
              rotate: piece.rotation + 720,
              scale: piece.scale,
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: piece.delay,
              ease: "easeIn",
            }}
            className="absolute w-3 h-3 rounded-sm"
            style={{ backgroundColor: piece.color }}
          />
        ))}
      </div>

      {/* Winner Announcement */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15,
          duration: 0.8,
        }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Trophy 
            className={cn(
              "w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-6",
              winner === "X" ? "text-game-player-x" : "text-game-player-o"
            )}
          />
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
            Victory!
          </h2>
          <p 
            className={cn(
              "text-3xl sm:text-4xl lg:text-5xl font-bold",
              winner === "X" ? "text-game-player-x" : "text-game-player-o"
            )}
          >
            Player {winner} Wins!
          </p>
        </motion.div>

        {/* Pulsing rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          <div 
            className={cn(
              "w-64 h-64 rounded-full border-4",
              winner === "X" ? "border-game-player-x" : "border-game-player-o"
            )}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
