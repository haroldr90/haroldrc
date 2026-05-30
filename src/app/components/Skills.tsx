import { motion } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';

const skillCategories = [
  {
    title: 'Product & UX Design',
    skills: [
      'Lead End-to-end product design (discovery to delivery)',
      'AI Tools and Workflow support',
      'User research & user interviews',
      'Usability testing (moderated & unmoderated)',
      'Task analysis & journey mapping',
      'Information architecture & complex user flows',
      'Wireframes, mockups, and high-fidelity prototypes',
    ],
  },
  {
    title: 'Design Systems & UI',
    skills: [
      'Design systems & pattern libraries',
      'Atomic Design & design tokens',
      'Scalable components & documentation',
      'Style guides & accessibility standards',
      'Interaction design & micro-interactions',
      'Motion design (After Effects → dev handoff)',
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      'Figma',
      'Sketch',
      'Adobe Illustrator',
      'After Effects',
      'Maze (testing & analysis)',
      'HTML, CSS, CSS3, basic JavaScript',
      'Bootstrap',
    ],
  },
  {
    title: 'Collaboration & Process',
    skills: [
      'Design sprints & workshops',
      'Agile product teams',
      'Cross-functional collaboration',
      'Stakeholder communication',
      'Design critique & mentorship',
      'Roadmapping & product strategy',
    ],
  },
];

export function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.15 });

  return (
    <section id="skills" ref={ref} className="py-32 px-6 lg:px-16 bg-white dark:bg-[#1a1a1a] transition-colors">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <div className="flex items-baseline gap-4 mb-8">
            <div className="w-12 h-[1px] bg-[rgba(43,42,44,0.2)] dark:bg-white/30" />
            <span className="text-xs tracking-[0.2em] uppercase text-[rgba(43,42,44,0.4)] dark:text-white/60">
              Capabilities
            </span>
          </div>
          
          <h2 className="text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] text-[#2B2A2C] dark:text-[#f5f5f5]">
            Skills &{' '}
            <span style={{ fontFamily: 'var(--font-serif)' }} className="italic font-light text-[#2B2A2C] dark:text-[#f5f5f5]">
              Expertise
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-x-24 lg:gap-y-20">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-xl tracking-tight mb-8 text-[#2B2A2C] dark:text-[#f5f5f5]">
                {category.title}
              </h3>
              
              <ul className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skillIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.4, delay: 0.3 + categoryIndex * 0.1 + skillIndex * 0.03 }}
                    className="flex items-start gap-3 text-base leading-relaxed text-black/70 dark:text-white/80"
                  >
                    <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0 bg-[#2B2A2C] dark:bg-[#f5f5f5]" />
                    <span>{skill}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}