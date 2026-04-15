/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-dark-bg p-4">
      {/* App Shell */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-[1000px] h-[740px] bg-dark-surface border border-dark-border grid grid-cols-[650px_1fr] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden"
      >
        {/* Left Pane: Game Area */}
        <div className="p-10 border-r border-dark-border flex flex-col items-center relative">
          <SnakeGame onScoreChange={setScore} score={score} />
          
          <div className="absolute bottom-5 left-10 text-[9px] text-text-dim uppercase tracking-[1px] font-mono">
            System Active // Latency 14ms // Hardware Accelerated
          </div>
        </div>

        {/* Right Pane: Music Player Area */}
        <div className="p-[30px] flex flex-col bg-gradient-to-b from-[#121217] to-dark-surface">
          <div className="text-[10px] uppercase tracking-[2px] text-text-dim mb-6 font-sans font-bold">
            Audio Feed
          </div>
          
          <MusicPlayer />

          {/* Visualizer Placeholder */}
          <div className="h-[60px] flex items-end gap-[3px] mt-auto">
            {[40, 70, 90, 50, 30, 65, 80, 40, 20, 55, 75, 35].map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 4 }}
                animate={{ height: `${height}%` }}
                transition={{
                  repeat: Infinity,
                  repeatType: "reverse",
                  duration: 0.5 + Math.random() * 0.5,
                  delay: i * 0.05
                }}
                className="flex-1 bg-neon-magenta opacity-30 min-h-[4px]"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
