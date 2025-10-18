import { useEffect } from "react";
import { Frown } from "lucide-react";
import { motion } from "framer-motion";

interface TieCelebrationProps {
  onComplete?: () => void;
}

export default function TieCelebration({ onComplete }: TieCelebrationProps) {
  useEffect(() => {
    // Play sad trumpet sound using Web Audio API
    const audioContext = new AudioContext();
    const playNote = (frequency: number, duration: number, startTime: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = 'sawtooth';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + startTime + duration);
      
      oscillator.start(audioContext.currentTime + startTime);
      oscillator.stop(audioContext.currentTime + startTime + duration);
    };

    // Sad trumpet melody
    playNote(349.23, 0.3, 0);    // F
    playNote(329.63, 0.3, 0.3);  // E
    playNote(293.66, 0.3, 0.6);  // D
    playNote(261.63, 0.8, 0.9);  // C (long)
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      data-testid="tie-celebration"
    >
      {/* Falling tears */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: `${20 + Math.random() * 60}vw`, 
            y: "-10vh",
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 1,
            delay: Math.random() * 0.5,
            ease: "linear",
          }}
          className="absolute w-2 h-6 bg-blue-400/50 rounded-full blur-sm"
        />
      ))}

      {/* Main content */}
      <motion.div
        initial={{ scale: 0, y: 100 }}
        animate={{ scale: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 12,
        }}
        className="relative z-10 text-center"
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Frown className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-6 text-muted-foreground" />
        </motion.div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
            It's a Tie!
          </h2>
          <p className="text-2xl sm:text-3xl text-muted-foreground">
            Better luck next time!
          </p>
        </motion.div>

        {/* Sad waves */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: [0.8, 2.2 + i * 0.3], 
              opacity: [0.4, 0] 
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeOut",
            }}
          >
            <div className="w-72 h-72 rounded-full border-4 border-muted-foreground/30" />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
