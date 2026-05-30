import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 lg:px-16 relative">
      <div className="max-w-[1600px] w-full py-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          {/* Centered Name */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <motion.h1
              className="text-[clamp(4rem,12vw,10rem)] leading-[0.9] tracking-[-0.02em] uppercase cursor-pointer transition-all duration-1000 ease-in-out hover:blur-[8px] relative"
              style={{ 
                fontFamily: "'Yeseva One', serif",
                fontWeight: 700,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textFillColor: 'transparent',
              }}
              animate={{
                backgroundImage: [
                  'linear-gradient(135deg, #2B2A2C 0%, #435670 25%, #6B7A8F 50%, #435670 75%, #2B2A2C 100%)',
                  'linear-gradient(135deg, #6B7A8F 0%, #2B2A2C 25%, #435670 50%, #2B2A2C 75%, #6B7A8F 100%)',
                  'linear-gradient(135deg, #435670 0%, #6B7A8F 25%, #2B2A2C 50%, #6B7A8F 75%, #435670 100%)',
                  'linear-gradient(135deg, #2B2A2C 0%, #6B7A8F 25%, #435670 50%, #6B7A8F 75%, #2B2A2C 100%)',
                  'linear-gradient(135deg, #2B2A2C 0%, #435670 25%, #6B7A8F 50%, #435670 75%, #2B2A2C 100%)',
                ],
              }}
              transition={{
                duration: 10,
                ease: 'linear',
                repeat: Infinity,
              }}
            >
              HAROLD
              <br />
              RAMIREZ
            </motion.h1>
          </motion.div>

          {/* Description - Centered */}
          <div className="w-full flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-baseline gap-3 justify-center">
                  <div className="w-8 h-[1px] bg-[rgba(43,42,44,0.2)] dark:bg-white/30" />
                  <span className="text-xs tracking-[0.2em] uppercase font-medium text-[rgba(43,42,44,0.5)] dark:text-white/70">
                    Lead / Senior Product Designer
                  </span>
                </div>
                
                <p className="text-[14px] leading-relaxed text-black/70 dark:text-white/80 text-center">
                  15+ years crafting meaningful digital experiences.
                  Passionate about solving complex problems through
                  elegant design systems and user-centered thinking.
                </p>
              </div>

              <div className="flex gap-6 justify-center">
                <div className="text-center">
                  <div className="text-2xl tracking-tight mb-1 text-[#2B2A2C] dark:text-[#f5f5f5]">15+</div>
                  <div className="text-xs tracking-[0.15em] uppercase text-black/40 dark:text-white/60 font-medium">Years</div>
                </div>
                <div className="w-[1px] bg-black/10 dark:bg-white/20" />
                <div className="text-center">
                  <div className="text-2xl tracking-tight mb-1 text-[#2B2A2C] dark:text-[#f5f5f5]">80+</div>
                  <div className="text-xs tracking-[0.15em] uppercase text-black/40 dark:text-white/60 font-medium">Projects</div>
                </div>
                <div className="w-[1px] bg-black/10 dark:bg-white/20" />
                <div className="text-center">
                  <div className="text-2xl tracking-tight mb-1 text-[#2B2A2C] dark:text-[#f5f5f5]">30+</div>
                  <div className="text-xs tracking-[0.15em] uppercase text-black/40 dark:text-white/60 font-medium">Clients</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection('work')}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-colors group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <span className="text-xs tracking-[0.2em] uppercase text-black/40 dark:text-white/60 font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-[#2B2A2C] dark:text-[#f5f5f5] group-hover:text-[#435670] dark:group-hover:text-[#7a9bc4]"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}