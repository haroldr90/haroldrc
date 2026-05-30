import { motion } from 'motion/react';
import Frame from '@/imports/Frame85-90-1136';

interface NameEntitiesCardCoverProps {
  isHovered: boolean;
  alt?: string;
}

export function NameEntitiesCardCover({ isHovered }: NameEntitiesCardCoverProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <motion.div
        className="w-full h-full"
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Frame />
      </motion.div>
    </div>
  );
}