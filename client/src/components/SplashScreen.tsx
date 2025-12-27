import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { useEffect } from "react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 2.8 }}
      className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center z-50"
    >
      {/* Animated background gradient circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"
        />
      </div>

      {/* Money Rain Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: -100,
              x: Math.random() * window.innerWidth,
              opacity: 0,
              rotate: 0,
            }}
            animate={{
              y: window.innerHeight + 100,
              opacity: [0, 1, 1, 0],
              rotate: Math.random() > 0.5 ? 360 : -360,
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              delay: (i * 0.2) % 5,
              ease: "linear",
            }}
            className="absolute"
          >
            {i % 3 === 0 ? (
              // Dollar bill
              <div className="w-12 h-6 bg-gradient-to-r from-green-400 to-green-600 rounded-sm shadow-lg flex items-center justify-center text-white font-bold text-xs border border-green-300">
                $
              </div>
            ) : i % 3 === 1 ? (
              // Coin
              <div className="w-8 h-8 bg-gradient-to-br from-yellow-300 to-yellow-600 rounded-full shadow-lg flex items-center justify-center text-yellow-900 font-bold text-xs border-2 border-yellow-400">
                ¢
              </div>
            ) : (
              // Payment card
              <div className="w-10 h-6 bg-gradient-to-r from-blue-400 to-blue-600 rounded shadow-lg flex items-center justify-center text-white text-xs font-bold border border-blue-300">
                💳
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Logo section */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto shadow-2xl shadow-blue-500/50">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <TrendingUp className="text-white w-10 h-10" />
            </motion.div>
          </div>
        </motion.div>

        {/* Brand name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-5xl font-bold text-white mb-2 tracking-tight"
        >
          WealthFlow
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-xl text-blue-200 mb-12 font-light"
        >
          Financial Freedom Starts Here
        </motion.p>

        {/* Payment Provider Logos - Real Looking Money Cards */}
        <div className="flex justify-center gap-6 mb-12">
          {/* CashApp */}
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.7,
              ease: "easeOut",
            }}
            className="w-20 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl shadow-2xl shadow-green-500/50 flex flex-col items-center justify-center p-3 border border-green-300"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10 mb-2">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.37-2.84 3.11-3.21V4h2.67v1.95c1.47.33 2.62 1.21 2.91 3.09h-2.01c-.13-.91-.71-1.5-2.15-1.5-1.46 0-2.11.83-2.11 1.55 0 .78.5 1.33 2.47 1.76 2.87.62 4.38 1.63 4.38 3.82 0 2.05-1.6 3.09-3.15 3.42z"/>
            </svg>
            <span className="text-white text-xs font-bold">CashApp</span>
          </motion.div>

          {/* PayPal */}
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.85,
              ease: "easeOut",
            }}
            className="w-20 h-32 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl shadow-blue-500/50 flex flex-col items-center justify-center p-3 border border-blue-400"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10 mb-2">
              <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.946 5.05-4.336 6.794-9.02 6.794h-2.13c-.37 0-.687.26-.74.616l-.326 2.067c-.023.143-.047.287-.077.436l-.714 4.89zM19.16 5.854c.48-2.775-1.58-3.7-4.478-3.7H9.15c-.17 0-.315.124-.342.296L7.26 13.913l2.87-1.12c.07-.028.14-.042.21-.042h2.24c3.47 0 6.075-1.528 6.58-6.9z"/>
            </svg>
            <span className="text-white text-xs font-bold">PayPal</span>
          </motion.div>

          {/* Venmo */}
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 1.0,
              ease: "easeOut",
            }}
            className="w-20 h-32 bg-gradient-to-br from-sky-400 to-sky-600 rounded-2xl shadow-2xl shadow-sky-500/50 flex flex-col items-center justify-center p-3 border border-sky-300"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-10 h-10 mb-2">
              <path d="M18.84 2.89a20.08 20.08 0 0 0-4.06.41c-2.31.52-3.79 2.13-4.42 4.23L8.68 15.6l-2.9-10.4a.97.97 0 0 0-1.16-.71.98.98 0 0 0-.71 1.17l4.08 14.72c.24.87 1.03 1.48 1.94 1.48.91 0 1.68-.61 1.92-1.48l2.96-10.64c.25-1.07.97-1.74 1.83-1.99.78-.22 1.64.06 1.99.7l-3.37 12.13a.98.98 0 0 0 .71 1.17c.07.02.13.02.2.02.46 0 .88-.32.96-.8l4.08-14.71a.98.98 0 0 0-1.29-1.2z"/>
            </svg>
            <span className="text-white text-xs font-bold">Venmo</span>
          </motion.div>
        </div>

        {/* Loading bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="w-48 h-1 bg-white/20 rounded-full mx-auto overflow-hidden"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 4.2, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 rounded-full"
          />
        </motion.div>

        {/* Loading text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-white/60 text-sm mt-4 font-light"
        >
          Loading your wealth journey...
        </motion.p>
      </div>
    </motion.div>
  );
}
