import { useState, useEffect } from 'react';
import { X, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function DiscountBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set target time to 24 hours from now
    const endTime = new Date().getTime() + (24 * 60 * 60 * 1000);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.4 }}
          className="relative bg-black text-white py-3 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-sm sm:text-base"
              >
                🎉 <strong>Special Offer:</strong> Get 20% OFF on all products!
              </motion.span>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2"
              >
                <span className="text-sm">Ends in:</span>
                <div className="flex gap-2">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded min-w-[2.5rem] text-center"
                  >
                    <span className="text-sm sm:text-base">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                  </motion.div>
                  <span>:</span>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded min-w-[2.5rem] text-center"
                  >
                    <span className="text-sm sm:text-base">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                  </motion.div>
                  <span>:</span>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded min-w-[2.5rem] text-center"
                  >
                    <span className="text-sm sm:text-base">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
            <motion.button
              whileHover={{ scale: 1.2, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-white/20 p-1 rounded transition-colors"
              aria-label="Close banner"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
