import { motion } from 'motion/react';
import { useInView } from '@/app/hooks/useInView';
import { useState, ReactNode } from 'react';
import { Link } from 'react-router';
import { ProjectCardCover } from '@/app/components/ProjectCardCover';
import { AnalysisCardCover } from '@/app/components/AnalysisCardCover';
import { NameEntitiesCardCover } from '@/app/components/NameEntitiesCardCover';
import { GHLabsCardCover } from '@/app/components/GHLabsCardCover';
import heroImage1 from 'figma:asset/2cb323ec61b760590d04a59347181df6edd79bde.png';
import heroImage2 from 'figma:asset/817322c2e9e8555d315ae14e661c4045f72ba42e.png';
import zenithCoverImage from 'figma:asset/a55573ea3e58ac7afb8ad2a38ffd6d2be688f6f6.png';
import pantryCoverImage from 'figma:asset/c66ef70f8929ece37351e27002437d4108516092.png';

interface Project {
  title: string;
  description: string;
  category: string;
  role: string;
  tags: string[];
  image: string | ReactNode;
  slug: string;
  customCover?: boolean;
}

const projects: Project[] = [
  {
    title: 'Clear Cohort Redesign',
    description: 'Comprehensive redesign of healthcare analytics reporting feature for PurpleLab\'s HealthNexus® platform, enabling dual cohort comparison and interactive data visualization.',
    category: 'HEALTH•NEXUS (Purple Lab)',
    role: 'Lead UX - Research - UI',
    tags: ['UX Research', 'UI Design', 'Healthcare Analytics'],
    image: heroImage1,
    slug: 'clear-cohort-reports-redesign'
  },
  {
    title: 'Zenith Design System',
    description: 'A comprehensive design system that consolidates existing components and introduces new ones to support the complete redesign of the HealthNexus platform.',
    category: 'HEALTH•NEXUS (PURPLE LAB)',
    role: 'Lead Visual Designer',
    tags: ['Design Systems', 'Visual Design', 'Component Library'],
    image: zenithCoverImage,
    slug: 'zenith-design-system'
  },
  {
    title: 'Pantry Design System',
    description: 'A comprehensive design system built to unify Instacart\'s product experience across platforms.',
    category: 'Instacart',
    role: 'Lead UI Designer',
    tags: ['Design Systems', 'Visual Design', 'Component Library'],
    image: pantryCoverImage,
    slug: 'pantry-design-system'
  },
  {
    title: 'Analysis • Query Creation',
    description: 'Comprehensive query builder and data analysis platform for energy sector professionals to create complex queries and visualize trends.',
    category: 'Shyftpower',
    role: 'Lead Product Designer',
    tags: ['Product Design', 'Data Visualization', 'Enterprise Software'],
    image: <AnalysisCardCover />,
    slug: 'analysis-query-creation',
    customCover: true
  },
  {
    title: 'Name Entities • Add Vendor',
    description: 'Enterprise vendor management system enabling seamless vendor onboarding and entity management for automotive dealership operations.',
    category: 'CDK',
    role: 'Lead Product Designer',
    tags: ['Product Design', 'Enterprise Software', 'B2B Solutions'],
    image: <NameEntitiesCardCover />,
    slug: 'name-entities-add-vendor',
    customCover: true
  },
  {
    title: 'GH Labs Robot',
    description: 'Advanced robotics interface for laboratory automation and experimental procedures in GH Labs environment.',
    category: 'GH Labs Experiment Robot',
    role: 'Lead Product Designer',
    tags: ['Product Design', 'Robotics', 'Lab Technology'],
    image: <GHLabsCardCover />,
    slug: 'ghlabs-robot',
    customCover: true
  }
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, isInView } = useInView({ threshold: 0.15 });
  const [isHovered, setIsHovered] = useState(false);
  
  // Use custom card cover for the first project only
  const useCustomCover = index === 0 || project.customCover;
  
  // Check if this is one of the last two projects (unavailable)
  const isUnavailable = index >= 5;
  
  const cardContent = (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`group ${isUnavailable ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'}`}
      onMouseEnter={() => !isUnavailable && setIsHovered(true)}
      onMouseLeave={() => !isUnavailable && setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-[3/4] mb-8 bg-black/5 dark:bg-white/5">
        {/* Border animation */}
        <motion.div
          className="absolute inset-0"
          animate={isHovered && !isUnavailable ? { 
            boxShadow: '0 0 0 3px white, 0 0 0 4px #d1d5db'
          } : { 
            boxShadow: '0 0 0 0px white, 0 0 0 0px #d1d5db'
          }}
          transition={{ duration: 0.3 }}
          style={{ pointerEvents: 'none', zIndex: 10 }}
        />
        
        {/* Image/Component with scale animation */}
        {useCustomCover ? (
          <ProjectCardCover isHovered={isHovered} image={project.image} alt={project.title} />
        ) : (
          <>
            <motion.img
              src={project.image as string}
              alt={project.title}
              className="w-full h-full object-cover"
              animate={isHovered && !isUnavailable ? { scale: 1.05 } : { scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            
            {/* Gradient overlay on hover - same as ProjectCardCover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-[#2B2A2C]/80 via-[#2B2A2C]/20 to-transparent"
              initial={{ opacity: 0 }}
              animate={isHovered && !isUnavailable ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4 }}
            />

            {/* Text overlay on hover */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={isHovered && !isUnavailable ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-white text-sm tracking-[0.3em] uppercase">View Project</span>
            </motion.div>

            {/* Subtle accent line */}
            <motion.div 
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#435670] to-transparent"
              animate={isHovered && !isUnavailable ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          </>
        )}
      </div>
      
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg tracking-tight text-[#2B2A2C] dark:text-[#f5f5f5]">{project.title}</h3>
        </div>
        
        <div className="text-xs tracking-[0.2em] uppercase text-black/40 dark:text-white/60 font-medium">
          {project.category}
        </div>
        
        <div className="text-xs text-black/70 dark:text-white/80 font-semibold">
          {project.role}
        </div>
        
        <p className="text-sm leading-relaxed text-black/60 dark:text-white/70 line-clamp-2">
          {project.description}
        </p>
      </div>
    </motion.div>
  );

  // Wrap with Link only if project is available
  return isUnavailable ? (
    <div>{cardContent}</div>
  ) : (
    <Link to={`/projects/${project.slug}`}>{cardContent}</Link>
  );
}

export function Projects() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="work" ref={ref} className="py-32 px-6 lg:px-16">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em] text-[#2B2A2C] dark:text-[#f5f5f5]">
                Selected
                <br />
                <span className="dark:text-[#f5f5f5]" style={{ fontFamily: 'var(--font-serif)', color: '#2B2A2C', fontWeight: 300, letterSpacing: '0.02em' }}>
                  Works
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <div className="flex items-baseline gap-4 mb-4">
                <div className="w-12 h-[1px] bg-[rgba(43,42,44,0.2)] dark:bg-white/30" />
                <span className="text-xs tracking-[0.2em] uppercase font-medium text-[rgba(43,42,44,0.4)] dark:text-white/60">
                  2014—2025
                </span>
              </div>
              <p className="text-lg text-black/60 dark:text-white/70 leading-relaxed">
                A curated selection of projects showcasing strategic thinking, 
                visual craft, and user-centered design.
              </p>
            </div>
          </div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-24">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}