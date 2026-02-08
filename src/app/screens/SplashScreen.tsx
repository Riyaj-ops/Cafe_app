import { motion } from 'motion/react';
import { Coffee } from 'lucide-react';
import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

export function SplashScreen() {
  const { navigateTo } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigateTo('onboarding');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigateTo]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden parchment-texture">
      {/* Background lighting effect */}
      <div className="absolute inset-0 candlelight" />
      
      {/* Heritage frame border */}
      <div className="absolute inset-4 border-2 border-amber-900/20 rounded-lg" />
      
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        {/* Vintage coffee cup with glow */}
        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          <div className="absolute inset-0 warm-glow rounded-full blur-xl" />
          <Coffee className="w-28 h-28 text-amber-900 relative z-10" strokeWidth={1.2} />
        </motion.div>
        
        {/* Enhanced steam animation with golden tint */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute -top-10 left-1/2 -translate-x-1/2 w-1.5 h-12 bg-gradient-to-t from-amber-700/30 via-amber-600/20 to-transparent rounded-full"
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 0.7, 0],
              y: [-25, -50],
              x: [0, i === 0 ? -8 : i === 1 ? 0 : 8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeOut"
            }}
          />
        ))}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-10 text-4xl tracking-wide text-amber-900 font-serif"
      >
        Heritage Café
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-4 text-amber-800/80 text-center px-8 font-serif-alt text-lg italic"
      >
        "Where time slows down ☕"
      </motion.p>

      {/* Vintage decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="mt-8 flex items-center gap-4"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "40px" }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="h-0.5 bg-gradient-to-r from-transparent to-amber-700/50"
        />
        <div className="w-2 h-2 bg-amber-700 rounded-full glow-pulse" />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "40px" }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="h-0.5 bg-gradient-to-l from-transparent to-amber-700/50"
        />
      </motion.div>

      {/* Subtle loading indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="absolute bottom-12 text-amber-700/60 text-sm font-serif-alt"
      >
        Est. 1892
      </motion.div>
    </div>
  );
}
