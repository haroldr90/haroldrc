import { motion } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';

const expertise = [
  'Product Design',
  'Leadership',
  'Design Management',
  'Design Systems',
  'User Research',
  'Prototyping',
];

export function About() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="about" ref={ref} className="py-32 px-6 lg:px-16 bg-black dark:bg-[#0a0a0a] text-white transition-colors">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <div className="flex items-baseline gap-4 mb-8">
            <div className="w-12 h-[1px] bg-white/30" />
            <span className="text-xs tracking-[0.2em] uppercase text-white/60 font-medium">
              About
            </span>
          </div>
          
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] tracking-[-0.03em] max-w-4xl text-[#f5f5f5]">
            Design is about understanding people and solving{' '}
            <span style={{ fontFamily: 'var(--font-serif)' }} className="italic font-light text-[#f5f5f5]">
              real problems
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-sm leading-relaxed text-white/80">
              I'm a Senior Product Designer with over a decade of experience designing complex web and mobile products for global teams and high-impact platforms. My work sits at the intersection of user-centered design, scalable design systems, and product strategy, with a strong focus on clarity, usability, and long-term maintainability.
            </p>
            
            <p className="text-sm leading-relaxed text-white/80">
              Throughout my career, I've led end-to-end design processes—from discovery and research to execution and delivery—working closely with product managers, engineers, and stakeholders. I've redesigned and scaled design systems from scratch, led design sprints and workshops, and delivered complex user flows for products with diverse user types and business needs.
            </p>

            <p className="text-sm leading-relaxed text-white/80">
              I've worked remotely with international teams across the US and Latin America, contributing to products in industries such as SaaS, e-commerce, and enterprise platforms. I'm especially passionate about design systems, interaction design, and solving complex problems through research-driven decisions, always balancing business goals with meaningful user experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-16"
          >
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-white/60 mb-6 font-medium">
                Top Expertise
              </h3>
              <div className="space-y-3">
                {expertise.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                    className="text-lg text-white/90"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}