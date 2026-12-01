import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/** Intro video, shown once when the site first loads. */
const GlobalLoader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="global-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] bg-surface flex items-center justify-center pointer-events-none p-4"
        >
          <motion.video
            src="/images/loadingscreen.mp4"
            autoPlay
            muted
            playsInline
            onEnded={() => setIsLoading(false)}
            className="w-48 h-48 md:w-64 md:h-64 lg:w-96 lg:h-96 object-contain mix-blend-lighten"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GlobalLoader;
