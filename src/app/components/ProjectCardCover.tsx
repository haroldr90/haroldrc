import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ProjectCardCoverProps {
  isHovered?: boolean;
  image: string | ReactNode;
  alt?: string;
}

export function ProjectCardCover({ isHovered = false, image, alt = 'Project Cover' }: ProjectCardCoverProps) {
  const isComponent = typeof image !== 'string';
  
  return (
    <div className="relative w-full h-full bg-[#F8F9FA] overflow-hidden">
      {/* Main hero image or component */}
      <motion.div 
        className="absolute inset-0"
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {isComponent ? (
          <div className="w-full h-full flex items-center justify-center">
            {image}
          </div>
        ) : (
          <img
            src={image as string}
            alt={alt}
            className="w-full h-full object-cover object-center"
          />
        )}
      </motion.div>

      {/* Gradient overlay on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-[#2B2A2C]/80 via-[#2B2A2C]/20 to-transparent"
        initial={{ opacity: 0 }}
        animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Text overlay on hover */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, y: 10 }}
        animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="text-white text-sm tracking-[0.3em] uppercase">View Project</span>
      </motion.div>

      {/* Subtle accent line */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#435670] to-transparent"
        animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}