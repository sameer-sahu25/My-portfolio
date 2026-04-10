import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
  const [text, setText] = useState('');
  const [phase, setPhase] = useState(0);
  const messages = [
    "Loading developer environment...",
    "Connecting to portfolio server...",
    "Fetching assets...",
    "Initializing UI components...",
    "System ready."
  ];

  useEffect(() => {
    if (phase < messages.length) {
      let currentText = '';
      const targetText = messages[phase];
      let charIndex = 0;

      const typingInterval = setInterval(() => {
        if (charIndex < targetText.length) {
          currentText += targetText[charIndex];
          setText(currentText);
          charIndex++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => {
            setPhase(prev => prev + 1);
          }, 500);
        }
      }, 30);

      return () => clearInterval(typingInterval);
    } else {
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  }, [phase, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-[#121212] flex items-center justify-center font-mono p-4"
    >
      <div className="max-w-md w-full">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="text-primary font-black mt-1">{'>'}</span>
            <div className="flex flex-col gap-2">
              {messages.slice(0, phase).map((msg, i) => (
                <p key={i} className="text-white/40 text-sm md:text-base">
                  {msg} <span className="text-primary ml-2">DONE</span>
                </p>
              ))}
              {phase < messages.length && (
                <p className="text-white text-sm md:text-base border-l-2 border-primary pl-3 animate-pulse">
                  {text}<span className="inline-block w-2 h-5 bg-primary ml-1 align-middle"></span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-12 w-full h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(phase / messages.length) * 100}%` }}
            className="h-full bg-primary"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
