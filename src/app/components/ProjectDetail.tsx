import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { useState, useRef, ReactNode } from 'react';
import { useInView } from 'motion/react';
import { ImageLightbox } from './ImageLightbox';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Frame65 from '@/imports/Frame65';
import resultsImage1 from 'figma:asset/6036c8b6251c60a7d7acda9ef5f9e53aa29fd837.png';
import resultsImage2 from 'figma:asset/6ee49fbd07b2e2b91fb5d6330d3fc7e2d4d3d322.png';
import resultsImage3 from 'figma:asset/83d02e78687bc464451cac1f290b061ebfa3fdd2.png';
import resultsImage4 from 'figma:asset/83bfd33ad3483f798fff93085b64b7981db558b8.png';
import resultsImage5 from 'figma:asset/da646db5ab2644deb198f210761cc4f1ada1e0d9.png';
import { 
  PlatformIssuesSection, 
  OtherIssuesSection, 
  InventorySection,
  ComponentImagesSection,
  RealScreensSections,
  ClosingTextSection
} from './ProjectDetailSections';

interface ProjectDetailProps {
  title: string;
  category: string;
  tags: string[];
  description: string;
  overview?: string;
  role?: string[][];
  challenge?: string;
  goal?: string;
  processImage?: string;
  empathizeData?: {
    objectives: string[];
    questions: string[];
    users: string[];
  };
  personasData?: {
    title: string;
    subtitle: string;
    personas: Array<{
      name: string;
      description: string;
    }>;
  };
  ideateImages?: string[];
  wireframesData?: {
    title: string;
    description: string;
    options: Array<{
      label: string;
      text: string;
      color: string;
      images?: string[];
    }>;
    image?: string;
  };
  reportCreationImages?: string[];
  resultsImages?: string[];
  platformIssuesImages?: string[];
  otherIssues?: string[];
  inventoryData?: {
    priority1: {
      label: string;
      color: string;
      items: Array<{ label: string; subitems: string[] }>;
    };
    priority2: {
      label: string;
      color: string;
      items: Array<{ label: string; subitems: string[] }>;
    };
    priority3: {
      label: string;
      color: string;
      items: Array<{ label: string; subitems: string[] }>;
    };
  };
  componentImages?: string[];
  realScreensSections?: Array<{
    title: string;
    images: string[];
  }>;
  closingText?: string;
  usabilityTestingData?: {
    csatResults: Array<{
      count: number;
      total: number;
      percentage: number;
      label: string;
      color: string;
    }>;
    npsResults: Array<{
      count: number;
      rating: number;
      description: string;
    }>;
  };
  solution?: string;
  outcome?: string;
  heroImage?: string;
  heroImages?: string[];
  heroImageGroup?: ReactNode;
  images?: string[];
  nextProject?: {
    title: string;
    slug: string;
  };
}

export function ProjectDetail({
  title,
  category,
  tags,
  description,
  overview,
  role,
  challenge,
  goal,
  processImage,
  empathizeData,
  personasData,
  ideateImages,
  wireframesData,
  reportCreationImages,
  resultsImages,
  platformIssuesImages,
  otherIssues,
  inventoryData,
  componentImages,
  realScreensSections,
  closingText,
  usabilityTestingData,
  solution,
  outcome,
  heroImage,
  heroImages,
  heroImageGroup,
  images,
  nextProject
}: ProjectDetailProps) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const contentRef = useRef(null);
  const contentInView = useInView(contentRef);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-16 py-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 transition-all duration-300 hover:gap-3"
            style={{ color: '#2B2A2C' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateX(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm tracking-[0.15em] uppercase font-medium">Back to Home</span>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 lg:px-16">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-baseline gap-4 mb-8">
              <div className="w-12 h-[1px]" style={{ backgroundColor: 'rgba(43, 42, 44, 0.2)' }} />
              <span className="text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                {category}
              </span>
            </div>
            
            <h1 className="text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-[-0.04em] mb-12" style={{ color: '#2B2A2C' }}>
              {title}
            </h1>

            <div className="grid lg:grid-cols-12 gap-12 mb-16">
              <div className="lg:col-span-7">
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  {description}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xs tracking-[0.2em] uppercase mb-4 font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Expertise
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {tags.map((tag) => (
                        <motion.span 
                          key={tag}
                          className="px-3 py-1 border rounded-full cursor-default"
                          style={{ 
                            borderColor: 'rgba(43, 42, 44, 0.2)',
                            color: '#2B2A2C',
                            transformStyle: 'preserve-3d',
                            fontSize: '12px'
                          }}
                          whileHover={{ 
                            scale: 1.05,
                            rotateX: -5,
                            rotateY: 5,
                            translateZ: 10,
                            borderColor: 'rgba(67, 86, 112, 0.4)',
                            transition: { duration: 0.3 }
                          }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {heroImageGroup ? (
              heroImageGroup
            ) : heroImages ? (
              <div className="aspect-[16/9] overflow-hidden bg-black/5">
                <HeroCarousel images={heroImages} />
              </div>
            ) : (
              <div className="aspect-[16/9] overflow-hidden bg-black/5">
                <ImageWithFallback src={heroImage} alt={title} className="w-full h-full object-cover" />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Project Overview & Role Section */}
      {(overview || role) && (
        <section className="py-24 px-6 lg:px-16 bg-black/[0.02]">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid lg:grid-cols-10 gap-16">
              {/* Left Section - Project Overview (70%) */}
              {overview && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="lg:col-span-7"
                >
                  <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                    Project Overview
                  </h2>
                  <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                    {overview}
                  </p>
                </motion.div>
              )}

              {/* Right Section - Role (30%) */}
              {role && (
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="lg:col-span-3"
                >
                  <h3 className="text-xs tracking-[0.2em] uppercase mb-6 font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Role
                  </h3>
                  <ul className="space-y-3">
                    {role.map((item, index) => (
                      <motion.li 
                        key={index}
                        className="flex items-start gap-3"
                        style={{ 
                          color: '#2B2A2C', 
                          fontSize: '14px',
                          transformStyle: 'preserve-3d'
                        }}
                        whileHover={{ 
                          x: 8,
                          scale: 1.02,
                          translateZ: 5,
                          transition: { duration: 0.3 }
                        }}
                      >
                        {index !== 0 && (
                          <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#2B2A2C' }} />
                        )}
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* The Challenge Section */}
      {challenge && (
        <section ref={contentRef} className="py-32 px-6 lg:px-16">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={contentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8 }}
              className="max-w-[1200px] mx-auto"
            >
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                The Problem
              </h2>
              <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                {challenge}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* The Goal Section */}
      {goal && (
        <section className="py-32 px-6 lg:px-16">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-[1200px] mx-auto"
            >
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                The Goal
              </h2>
              <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                {goal}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Platform Issues Section */}
      {platformIssuesImages && platformIssuesImages.length > 0 && (
        <PlatformIssuesSection 
          platformIssuesImages={platformIssuesImages} 
          setLightboxImage={setLightboxImage} 
        />
      )}

      {/* Other Issues Section */}
      {otherIssues && otherIssues.length > 0 && (
        <OtherIssuesSection otherIssues={otherIssues} />
      )}

      {/* Inventory Section */}
      {inventoryData && (
        <InventorySection inventoryData={inventoryData} />
      )}

      {/* Component Images Section */}
      {componentImages && componentImages.length > 0 && (
        <ComponentImagesSection 
          componentImages={componentImages} 
          setLightboxImage={setLightboxImage} 
        />
      )}

      {/* Real Screens Sections */}
      {realScreensSections && realScreensSections.length > 0 && (
        <RealScreensSections 
          realScreensSections={realScreensSections} 
          setLightboxImage={setLightboxImage} 
        />
      )}

      {/* Closing Text */}
      {closingText && (
        <ClosingTextSection closingText={closingText} />
      )}

      {/* Process Section */}
      {processImage && (
        <section className="py-32 px-6 lg:px-16">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h2 className="mb-12 tracking-tight text-center" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Process
              </h2>
              <div className="w-full overflow-hidden">
                <img src={processImage} alt="Process diagram" className="w-full h-auto" />
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Empathize Data Section */}
      {empathizeData && (
        <section className="py-32 px-6 lg:px-16 bg-black/[0.02]">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-[1200px]"
            >
              {/* Empathize Label */}
              <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                EMPATHIZE
              </h3>

              {/* Main Title */}
              <h2 className="mb-16 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Research Plan + Interviews
              </h2>

              {/* Three Column Grid */}
              <div className="grid lg:grid-cols-3 gap-12 text-left">
                {/* Research Objectives */}
                <div>
                  <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Research Objectives
                  </h3>
                  <ul className="space-y-4 text-black/70" style={{ fontSize: '14px' }}>
                    {empathizeData.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-2 flex-shrink-0">•</span>
                        <span className="leading-relaxed">{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interview Questions */}
                <div>
                  <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Interview Questions
                  </h3>
                  <ul className="space-y-4 text-black/70" style={{ fontSize: '14px' }}>
                    {empathizeData.questions.map((question, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-2 flex-shrink-0">•</span>
                        <span className="leading-relaxed">{question}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Users */}
                <div>
                  <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Users
                  </h3>
                  <ul className="space-y-4 text-black/70" style={{ fontSize: '14px' }}>
                    {empathizeData.users.map((user, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-2 flex-shrink-0">•</span>
                        <span className="leading-relaxed">{user}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Interview Findings Section */}
      {empathizeData && (
        <section className="py-32 px-6 lg:px-16">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-[1200px]"
            >
              {/* Define Label */}
              <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                DEFINE
              </h3>

              {/* Main Title */}
              <h2 className="mb-16 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Interview Findings
              </h2>

              {/* Findings Grid - 4x2 */}
              <div className="grid lg:grid-cols-4 gap-6">
                {[
                  "Users find the platform outdated, as it is based on tables.",
                  "80% of users (24), both new and old, believe that report creation could be significantly improved.",
                  "100% of users consider that the architecture information has flaws and therefore reading and digesting the information can be slower than normal.",
                  "100% of users say that being able to create separate search groups and compare them could exponentially improve the user experience and therefore sales of the feature.",
                  "90% of users mention that they would like the creation process to be more intuitive than the table and raise this as a problem if they want to create search groups.",
                  "100% of users believe that the results lack vital information such as SDDH metrics and payer mix.",
                  "When users were asked what they would add to the feature to take it to the next level, they all agreed that they would like to be able to compare results easily.",
                  "All users would like to have much more visual and clear results that they can manipulate and customise, since current graphics are static and do not allow interaction."
                ].map((finding, index) => (
                  <motion.div
                    key={index}
                    className="p-6 rounded-lg"
                    style={{ backgroundColor: '#F5EFDB' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <p className="text-black/80 leading-relaxed" style={{ fontSize: '14px' }}>
                      {finding}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Personas Data Section */}
      {personasData && (
        <section className="py-32 px-6 lg:px-16 bg-black/[0.02]">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-[1200px]"
            >
              {/* Personas Label */}
              <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                PERSONAS
              </h3>

              {/* Main Title */}
              <h2 className="mb-16 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                {personasData.title}
              </h2>

              {/* Subtitle */}
              <p className="mb-12 leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                {personasData.subtitle}
              </p>

              {/* Personas Grid */}
              <div className="grid lg:grid-cols-3 gap-12 text-left">
                {personasData.personas.map((persona, index) => (
                  <div key={index}>
                    <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      {persona.name}
                    </h3>
                    <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                      {persona.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Ideate Section */}
      {ideateImages && ideateImages.length > 0 && (
        <section className="py-32 px-6 lg:px-16">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-[1200px]"
            >
              {/* Ideate Label */}
              <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                IDEATE
              </h3>

              {/* Main Title */}
              <h2 className="mb-4 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Ideation
              </h2>

              {/* Description */}
              <p className="mb-16 text-black/70" style={{ fontSize: '14px' }}>
                Start ideating layouts and structure
              </p>

              {/* Images Grid */}
              <div className="grid lg:grid-cols-3 gap-6">
                {ideateImages.map((image, index) => (
                  <motion.div
                    key={index}
                    className="rounded-lg overflow-hidden"
                    style={{ backgroundColor: '#F5EFDB' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    whileHover={{ 
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <img 
                      src={image} 
                      alt={`Ideation sketch ${index + 1}`}
                      className="w-full h-auto object-cover"
                      onClick={() => setLightboxImage(image)}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Wireframes Section */}
      {wireframesData && (
        <section className="py-32 px-6 lg:px-16">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-[1200px]"
            >
              {/* Wireframes Label */}
              <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                WIREFRAMES
              </h3>

              {/* Main Title */}
              <h2 className="mb-4 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                {wireframesData.title}
              </h2>

              {/* Description */}
              <p className="mb-16 text-black/70" style={{ fontSize: '14px' }}>
                {wireframesData.description}
              </p>

              {/* Options Grid */}
              <div className="grid gap-6">
                {wireframesData.options.map((option, index) => (
                  <motion.div
                    key={index}
                    className="p-8 rounded-lg border"
                    style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <h3 className="mb-4 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      {option.label}
                    </h3>
                    <p className="text-black/80 leading-relaxed mb-8" style={{ fontSize: '14px' }}>
                      {option.text}
                    </p>
                    
                    {/* Option Images */}
                    {option.images && option.images.length > 0 && (
                      <div className="grid lg:grid-cols-2 gap-6">
                        {option.images.map((image, imgIndex) => (
                          <motion.div
                            key={imgIndex}
                            className="rounded-lg overflow-hidden border cursor-pointer"
                            style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: (index * 0.05) + (imgIndex * 0.1) }}
                            whileHover={{ scale: 1.02 }}
                          >
                            <img 
                              src={image} 
                              alt={`${option.label} wireframe ${imgIndex + 1}`}
                              className="w-full h-auto object-cover cursor-pointer"
                              onClick={() => setLightboxImage(image)}
                            />
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* A/B Testing Result */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6"
              >
                <Frame65 />
              </motion.div>

              {/* Increasing Quality Wireframes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-16"
              >
                <h3 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                  Increasing Quality Wireframes
                </h3>
                
                <p className="mb-6 leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  After several rounds of iterations, we were able to settle on a final design to run usability tests with users.
                </p>

                <p className="mb-8 leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  This design integrated the new Zenith Design System, allowing us to include key navigation components, buttons, icons, cards, and other elements that took both report creation and the visualisation and comparison of results to the next level. The entire interface you will see below is new. The platform was redesigned from scratch using design patterns provided by ZDS
                </p>

                <div className="p-6 rounded-2xl border" style={{ 
                  borderColor: '#6B9BD1', 
                  backgroundColor: 'rgba(107, 155, 209, 0.05)'
                }}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: '#6B9BD1' }}>
                        <span className="text-white text-sm font-bold">i</span>
                      </div>
                    </div>
                    <p className="leading-relaxed text-black/80" style={{ fontSize: '14px' }}>
                      As this is a new visualisation with new components, it is normal for users to feel a little overwhelmed. That is why, initially, users will be guided through the report creation process, focusing on each element of the interface so that they are aware of what they are doing and become familiar with the new interface in a practical way.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* HQ Mockups Section */}
      {(reportCreationImages || resultsImages) && (
        <section className="py-32 px-6 lg:px-16">
          <div className="max-w-[1600px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-12"
              >
                {/* Section Label */}
                <span className="text-xs tracking-[0.2em] uppercase font-medium mb-6 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Prototype
                </span>

                {/* Title */}
                <h2 className="mb-12 tracking-tight" style={{ color: '#2B2A2C', fontSize: '32px' }}>
                  HQ Mockups
                </h2>

                {/* Report Creation Subsection */}
                {reportCreationImages && reportCreationImages.length > 0 && (
                  <div className="mb-8">
                    <h3 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                      Report Creation
                    </h3>
                    
                    <p className="mb-8 leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                      Shows the new interface with the walkthrough guiding the user across the new functionalities and components. It also shows a compact view of the cards which would be the steps translated into this new interface. Also, an expanded view of the board for user convenience.
                    </p>

                    <>
                      {/* Report Creation Images - 2x2 Grid */}
                      <div className="grid lg:grid-cols-2 gap-6 mb-6">
                        {reportCreationImages.slice(0, 4).map((image, index) => (
                          <motion.div
                            key={index}
                            className="rounded-lg overflow-hidden border cursor-pointer"
                            style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => setLightboxImage(image)}
                          >
                            <img 
                              src={image}
                              alt={`Report creation interface ${index + 1}`}
                              className="w-full h-auto object-cover"
                            />
                          </motion.div>
                        ))}
                      </div>

                      {/* Images 5 and 6 - side by side */}
                      {reportCreationImages.length > 4 && (
                        <div className="grid lg:grid-cols-2 gap-6">
                          {reportCreationImages.slice(4, 6).map((image, index) => (
                            <motion.div
                              key={index + 4}
                              className="rounded-lg overflow-hidden border cursor-pointer"
                              style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: (index + 4) * 0.1 }}
                              whileHover={{ scale: 1.02 }}
                              onClick={() => setLightboxImage(image)}
                            >
                              <img 
                                src={image}
                                alt={`Report creation interface ${index + 5}`}
                                className="w-full h-auto object-cover"
                              />
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </>
                  </div>
                )}

                {/* Results Subsection */}
                {resultsImages && resultsImages.length > 0 && (
                  <div className="mb-8">
                    <h3 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                      Results
                    </h3>
                    
                    <p className="mb-8 leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                      It displays the results reflected in a funnel, which summarises the steps as they are added. It also shows the options within the funnel, their interaction and, finally, a comparative view of the results by cohorts.
                    </p>

                    {/* Results Images */}
                    <div className="space-y-6">
                      {[resultsImage1, resultsImage2, resultsImage3, resultsImage4, resultsImage5].map((image, index) => (
                        <motion.div
                          key={index}
                          className="overflow-hidden cursor-pointer"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setLightboxImage(image)}
                        >
                          <img 
                            src={image}
                            alt={`Results visualization ${index + 1}`}
                            className="w-full h-auto object-cover"
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Usability Testing Results Section */}
      {usabilityTestingData && (
        <section className="py-32 px-6 lg:px-16 bg-black/[0.02]">
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mx-auto max-w-[1200px]"
            >
              {/* TEST Label */}
              <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                TEST
              </h3>

              {/* Main Title */}
              <h2 className="mb-12 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Usability Testing Results
              </h2>

              {/* Introduction Text */}
              <div className="mb-16 space-y-6">
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  After obtaining several rounds of feedback and iterating on it, the final usability test was conducted with users other than the initial ones to limit knowledge bias in the process and obtain a genuine surprise reaction.
                </p>
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  At the end of the test, we send out CSAT and NPS surveys to obtain real metrics that generate results that are very close to reality.
                </p>
              </div>

              {/* Results Grid - Two Columns */}
              <div className="grid lg:grid-cols-2 gap-16 mb-16">
                {/* CSAT Results */}
                <div>
                  <h3 className="mb-8 tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                    CSAT Results
                  </h3>
                  
                  <div className="space-y-8">
                    {usabilityTestingData.csatResults.map((result, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-black/80" style={{ fontSize: '14px' }}>{result.count} of {result.total}</span>
                          <span className="text-black/50" style={{ fontSize: '12px' }}>({result.percentage}%)</span>
                        </div>
                        <p className="leading-relaxed text-black/70 mb-4" style={{ fontSize: '14px' }}>
                          {result.label}
                        </p>
                        <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full rounded-full"
                            style={{ backgroundColor: result.color }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${result.percentage}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* NPS Results */}
                <div>
                  <h3 className="mb-8 tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                    NPS Results
                  </h3>
                  
                  <div className="space-y-6">
                    {usabilityTestingData.npsResults.map((result, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        className="flex items-center gap-4"
                      >
                        <div className="flex-shrink-0 flex items-center gap-2">
                          <span className="text-black/80" style={{ fontSize: '14px' }}>
                            {result.count} of 30
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                            {result.description}
                          </p>
                        </div>
                        <div 
                          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-medium"
                          style={{ 
                            backgroundColor: result.rating >= 9 ? '#7FB069' : result.rating >= 7 ? '#F4D35E' : '#E07A5F',
                            color: '#2B2A2C',
                            fontSize: '16px'
                          }}
                        >
                          {result.rating}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="p-8 rounded-lg"
                style={{ backgroundColor: 'rgba(127, 176, 105, 0.1)' }}
              >
                <p className="leading-relaxed text-black/80" style={{ fontSize: '14px' }}>
                  Overall, the results obtained were very positive, and the vast majority of users stated that this would add significant value to the feature, making it more desirable to potential customers.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Next Project */}
      {nextProject && (
        <section className="py-32 px-6 lg:px-16 border-t border-black/5">
          <div className="max-w-[1600px] mx-auto">
            <Link to={`/projects/${nextProject.slug}`} className="group">
              <div className="flex items-baseline gap-4 mb-8">
                <div className="w-12 h-[1px]" style={{ backgroundColor: 'rgba(43, 42, 44, 0.2)' }} />
                <span className="text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Next Project
                </span>
              </div>
              <h2 
                className="text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.04em] transition-colors"
                style={{ color: '#2B2A2C' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#435670')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#2B2A2C')}
              >
                {nextProject.title}
              </h2>
            </Link>
          </div>
        </section>
      )}

      {/* Image Lightbox */}
      <ImageLightbox
        isOpen={lightboxImage !== null}
        imageSrc={lightboxImage || ''}
        imageAlt="Wireframe preview"
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}