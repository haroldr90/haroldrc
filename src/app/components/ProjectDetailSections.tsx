import { motion } from 'motion/react';
import { useState } from 'react';

interface PlatformIssuesSectionProps {
  platformIssuesImages: string[];
  setLightboxImage: (image: string) => void;
}

export function PlatformIssuesSection({ platformIssuesImages, setLightboxImage }: PlatformIssuesSectionProps) {
  return (
    <section className="py-32 px-6 lg:px-16 bg-black/[0.02]">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-[1200px] mx-auto"
        >
          <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
            Current Platform and Comps
          </h2>
          <p className="mb-12 leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
            Some basic examples of problems
          </p>

          <div className="grid gap-6">
            {platformIssuesImages.map((image, index) => (
              <motion.div
                key={index}
                className="rounded-lg overflow-hidden border cursor-pointer"
                style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => setLightboxImage(image)}
              >
                <img 
                  src={image}
                  alt={`Platform issue example ${index + 1}`}
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface OtherIssuesSectionProps {
  otherIssues: string[];
}

export function OtherIssuesSection({ otherIssues }: OtherIssuesSectionProps) {
  return (
    <section className="py-32 px-6 lg:px-16">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-[1000px] mx-auto"
        >
          <h2 className="mb-16 tracking-tight text-center" style={{ color: '#2B2A2C', fontSize: '20px' }}>
            Other Issues
          </h2>
          
          <div className="grid gap-4">
            {otherIssues.map((issue, index) => (
              <motion.div
                key={index}
                className="group relative p-6 rounded-lg border transition-all duration-300"
                style={{ 
                  borderColor: 'rgba(232, 78, 78, 0.15)',
                  backgroundColor: 'rgba(232, 78, 78, 0.02)'
                }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{
                  backgroundColor: 'rgba(232, 78, 78, 0.05)',
                  borderColor: 'rgba(232, 78, 78, 0.3)',
                  x: 4,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Issue Number */}
                <div className="flex items-start gap-4">
                  <div 
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-medium transition-colors duration-300"
                    style={{ 
                      backgroundColor: 'rgba(232, 78, 78, 0.1)',
                      color: '#E84E4E',
                      fontSize: '13px'
                    }}
                  >
                    {index + 1}
                  </div>
                  
                  {/* Issue Text */}
                  <p 
                    className="flex-1 leading-relaxed text-black/80 pt-1"
                    style={{ fontSize: '14px' }}
                  >
                    {issue}
                  </p>

                  {/* Decorative Element */}
                  <div 
                    className="flex-shrink-0 w-2 h-2 rounded-full mt-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: '#E84E4E' }}
                  />
                </div>

                {/* Subtle Gradient Overlay on Hover */}
                <div 
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, rgba(232, 78, 78, 0.03) 0%, transparent 100%)'
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Summary Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: otherIssues.length * 0.08 + 0.2 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border" style={{ 
              borderColor: 'rgba(232, 78, 78, 0.2)',
              backgroundColor: 'rgba(232, 78, 78, 0.05)'
            }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#E84E4E' }} />
              <span className="text-xs tracking-[0.15em] uppercase font-medium" style={{ color: '#E84E4E' }}>
                {otherIssues.length} Critical Issues Identified
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface InventoryData {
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
}

interface InventorySectionProps {
  inventoryData: InventoryData;
}

export function InventorySection({ inventoryData }: InventorySectionProps) {
  const priorities = [inventoryData.priority1, inventoryData.priority2, inventoryData.priority3];
  const priorityIcons = ['🔴', '🟠', '🟡'];
  const priorityDescriptions = [
    'Essential components for platform foundation',
    'Important components for core features',
    'Supporting components and utilities'
  ];

  return (
    <section className="py-32 px-6 lg:px-16 bg-black/[0.02]">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-[1200px] mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-20">
            <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
              THE PLAN
            </h3>
            <h2 className="mb-4 tracking-tight" style={{ color: '#2B2A2C', fontSize: '28px' }}>
              Inventory
            </h2>
            <p className="leading-relaxed text-black/70 max-w-[700px] mx-auto" style={{ fontSize: '14px' }}>
              Draw up an inventory that allows components to be categorised in order of priority.
            </p>
          </div>

          {/* Priority Cards Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {priorities.map((priority, priorityIndex) => (
              <motion.div
                key={priorityIndex}
                className="group relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: priorityIndex * 0.15 }}
              >
                {/* Priority Header Card */}
                <div 
                  className="relative bg-white rounded-t-xl p-6 border-t border-x transition-all duration-300"
                  style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
                >
                  {/* Colored Top Bar */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                    style={{ backgroundColor: priority.color }}
                  />
                  
                  {/* Priority Badge */}
                  <div className="flex items-center gap-3 mb-3 mt-2">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-transform duration-300 group-hover:scale-110"
                      style={{ 
                        backgroundColor: priority.color + '20',
                        color: priority.color,
                        fontSize: '18px'
                      }}
                    >
                      {priorityIndex + 1}
                    </div>
                    <div>
                      <h3 className="font-bold leading-tight" style={{ fontSize: '16px', color: '#2B2A2C' }}>
                        {priority.label}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p 
                    className="text-black/50 leading-relaxed mb-4" 
                    style={{ fontSize: '12px' }}
                  >
                    {priorityDescriptions[priorityIndex]}
                  </p>

                  {/* Component Count Badge */}
                  <div 
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                    style={{ 
                      backgroundColor: priority.color + '10',
                      border: `1px solid ${priority.color}30`
                    }}
                  >
                    <div 
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: priority.color }}
                    />
                    <span 
                      className="text-xs font-medium"
                      style={{ color: priority.color }}
                    >
                      {priority.items.reduce((acc, item) => acc + 1 + item.subitems.length, 0)} Components
                    </span>
                  </div>
                </div>

                {/* Items List */}
                <div 
                  className="bg-white rounded-b-xl border-x border-b p-6 transition-all duration-300"
                  style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
                >
                  <ul className="space-y-4">
                    {priority.items.map((item, index) => (
                      <motion.li 
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: priorityIndex * 0.15 + index * 0.05 }}
                      >
                        <div className="flex items-start gap-2.5">
                          {/* Bullet Point */}
                          <div 
                            className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: priority.color }}
                          />
                          
                          <div className="flex-1">
                            {/* Main Item */}
                            <p className="font-bold text-black/90 mb-1" style={{ fontSize: '13px' }}>
                              {item.label}
                            </p>
                            
                            {/* Subitems */}
                            {item.subitems.length > 0 && (
                              <ul className="space-y-1 mt-2">
                                {item.subitems.map((subitem, subIndex) => (
                                  <li key={subIndex} className="flex items-start gap-2 ml-1">
                                    <span 
                                      className="text-black/30 flex-shrink-0" 
                                      style={{ fontSize: '11px' }}
                                    >
                                      →
                                    </span>
                                    <span 
                                      className="text-black/60 leading-relaxed" 
                                      style={{ fontSize: '12px' }}
                                    >
                                      {subitem}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Hover Effect Border */}
                <div 
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    boxShadow: `0 0 0 2px ${priority.color}20`
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Summary Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-xl p-8 border"
            style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}
          >
            <div className="flex flex-wrap items-center justify-center gap-8">
              {priorities.map((priority, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div 
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: priority.color }}
                  />
                  <div className="text-center">
                    <div className="font-bold text-black/90" style={{ fontSize: '24px' }}>
                      {priority.items.reduce((acc, item) => acc + 1 + item.subitems.length, 0)}
                    </div>
                    <div className="text-black/50 text-xs">
                      Priority {index + 1}
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Total */}
              <div className="flex items-center gap-3 ml-4 pl-8 border-l" style={{ borderColor: 'rgba(0, 0, 0, 0.1)' }}>
                <div className="text-center">
                  <div className="font-bold" style={{ fontSize: '24px', color: '#2B2A2C' }}>
                    {priorities.reduce((total, priority) => 
                      total + priority.items.reduce((acc, item) => acc + 1 + item.subitems.length, 0), 0
                    )}
                  </div>
                  <div className="text-black/50 text-xs">
                    Total Components
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

interface ComponentImagesSectionProps {
  componentImages: string[];
  setLightboxImage: (image: string) => void;
}

export function ComponentImagesSection({ componentImages, setLightboxImage }: ComponentImagesSectionProps) {
  return (
    <section className="py-32 px-6 lg:px-16">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
            ZENITH DESIGN SYSTEM
          </h3>
          <h2 className="mb-16 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
            The Components
          </h2>

          <div className="grid gap-6">
            {/* First row - 2 columns */}
            <div className="grid lg:grid-cols-2 gap-6">
              {componentImages.slice(0, 2).map((image, index) => (
                <motion.div
                  key={index}
                  className="aspect-[611/610] bg-white rounded-lg overflow-hidden cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setLightboxImage(image)}
                >
                  <img 
                    src={image}
                    alt={`Design system component ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>

            {/* Second row - full width */}
            {componentImages[2] && (
              <motion.div
                className="aspect-[1240/610] bg-white rounded-lg overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => setLightboxImage(componentImages[2])}
              >
                <img 
                  src={componentImages[2]}
                  alt="Design system component 3"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}

            {/* Third row - 2 columns with different aspect ratios */}
            <div className="grid lg:grid-cols-[1fr_610px] gap-6">
              <motion.div
                className="aspect-[611/1242] bg-white rounded-lg overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => setLightboxImage(componentImages[5])}
              >
                <img 
                  src={componentImages[5]}
                  alt="Design system component 6"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="grid gap-6">
                {componentImages.slice(3, 5).map((image, index) => (
                  <motion.div
                    key={index}
                    className="aspect-[611/611] bg-white rounded-lg overflow-hidden cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setLightboxImage(image)}
                  >
                    <img 
                      src={image}
                      alt={`Design system component ${index + 4}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Remaining images */}
            {componentImages.slice(6).map((image, index) => (
              <motion.div
                key={index}
                className="aspect-[1240/610] bg-white rounded-lg overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                whileHover={{ scale: 1.01 }}
                onClick={() => setLightboxImage(image)}
              >
                <img 
                  src={image}
                  alt={`Design system component ${index + 7}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface RealScreensSection {
  title: string;
  images: string[];
}

interface RealScreensSectionProps {
  realScreensSections: RealScreensSection[];
  setLightboxImage: (image: string) => void;
}

export function RealScreensSections({ realScreensSections, setLightboxImage }: RealScreensSectionProps) {
  return (
    <>
      {realScreensSections.map((section, sectionIndex) => (
        <section key={sectionIndex} className={sectionIndex % 2 === 0 ? "py-32 px-6 lg:px-16 bg-black/[0.02]" : "py-32 px-6 lg:px-16"}>
          <div className="max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="mb-6 text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                ZDS APPLIED IN REAL SCREENS
              </h3>
              <h2 className="mb-16 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                {section.title}
              </h2>

              <div className="grid gap-6">
                {/* First image - full width if available */}
                {section.images[0] && (
                  <motion.div
                    className="aspect-[1240/817] bg-white rounded-lg overflow-hidden cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => setLightboxImage(section.images[0])}
                  >
                    <img 
                      src={section.images[0]}
                      alt={`${section.title} screen 1`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                )}

                {/* Remaining images in 2 columns */}
                {section.images.length > 1 && (
                  <div className="grid lg:grid-cols-2 gap-6">
                    {section.images.slice(1).map((image, index) => (
                      <motion.div
                        key={index}
                        className="aspect-[611/611] bg-white rounded-lg overflow-hidden cursor-pointer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setLightboxImage(image)}
                      >
                        <img 
                          src={image}
                          alt={`${section.title} screen ${index + 2}`}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}

interface ClosingTextSectionProps {
  closingText: string;
}

export function ClosingTextSection({ closingText }: ClosingTextSectionProps) {
  return (
    <section className="py-32 px-6 lg:px-16">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-[1100px] mx-auto text-center"
        >
          <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
            {closingText}
          </p>
        </motion.div>
      </div>
    </section>
  );
}