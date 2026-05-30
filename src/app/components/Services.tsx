import { motion } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';

const expertise = [
  {
    title: 'Product & UX Design',
    description: 'Research, usability testing, complex user flows, journey mapping, and high-fidelity prototyping',
  },
  {
    title: 'Design Systems & UI',
    description: 'Scalable design systems, atomic design, tokens, accessibility, and micro-interactions',
  },
  {
    title: 'AI-supported workflows',
    description: 'Improving speed, clarity, and decision-making across the design process',
  },
  {
    title: 'Collaboration & Leadership',
    description: 'Design sprints, workshops, stakeholder alignment, team leadership, and mentorship',
  },
];

const tools = [
  'Figma Suite',
  'AI Tools',
  'Notion',
  'After Effects',
  'Adobe XD',
  'Sketch',
  'Webflow',
  'HTML, CSS3, JS',
  'Miro',
  'Maze',
  'Useberry',
  'UserTesting',
  'Analytics',
];

export function Services() {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section id="services" ref={ref} className="py-32 px-6 lg:px-16 bg-white dark:bg-[#1a1a1a] transition-colors">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <div className="flex items-baseline gap-4 mb-8">
            <div className="w-12 h-[1px] bg-black/10 dark:bg-white/20" />
            <span className="text-xs tracking-[0.2em] uppercase text-black/40 dark:text-white/60 font-medium">
              Services
            </span>
          </div>
          
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.02em] max-w-5xl text-[#2B2A2C] dark:text-[#f5f5f5]">
            I help companies and individuals design, scale, and improve digital products through strategy-led product design, robust design systems, and user-centered UX.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-sm leading-relaxed text-black/60 dark:text-white/70">
              With 17 years of experience and 4+ years leading design teams, I work end-to-end—from discovery and research to high-fidelity execution and developer handoff—adapting my process to early-stage ideas, growing products, or mature platforms.
            </p>

            <div className="space-y-8 pt-8">
              <h3 className="text-xs tracking-[0.2em] uppercase text-black/40 dark:text-white/60 mb-6 font-medium">
                My Expertise Includes
              </h3>
              {expertise.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="border-l-2 border-black/10 dark:border-white/20 pl-6 hover:border-black/30 dark:hover:border-white/40 transition-colors duration-300"
                >
                  <h4 className="text-lg mb-2 text-[#2B2A2C] dark:text-[#f5f5f5]">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-black/60 dark:text-white/70">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="bg-black/[0.02] dark:bg-white/[0.03] p-8 rounded-sm">
              <h3 className="text-xs tracking-[0.2em] uppercase text-black/40 dark:text-white/60 mb-6 font-medium">
                Tools I Work With
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, i) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
                    className="px-4 py-2 border border-black/10 dark:border-white/20 text-sm rounded-full bg-white dark:bg-[#1a1a1a] hover:border-black/30 dark:hover:border-white/40 transition-colors duration-300 text-[#2B2A2C] dark:text-[#f5f5f5]"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pt-8"
            >
              <p className="text-sm leading-relaxed text-black/60 dark:text-white/70 italic">
                Whether you're a company building a scalable product or an individual launching an idea, I bring clarity, structure, and design quality that supports real business and user outcomes.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}