import { motion } from 'motion/react';
import Frame from '@/imports/Frame85-92-1232';

interface GHLabsCardCoverProps {
  isHovered: boolean;
  alt?: string;
}

export function GHLabsCardCover({ isHovered }: GHLabsCardCoverProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <motion.div
        className="w-full h-full"
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Frame />
      </motion.div>
      
      {/* Always visible overlay for unavailable project */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="text-white text-sm tracking-[0.3em] uppercase font-medium">Currently Uploading</span>
        <span className="text-white/60 text-xs tracking-[0.2em] uppercase">Not Available Yet</span>
      </div>
    </div>
  );
}