import { motion } from 'motion/react';
import { Link } from 'react-router';
import { useState } from 'react';
import { useInView } from '@/app/hooks/useInView';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ArrowLeft } from 'lucide-react';
import Frame85 from '@/imports/Frame85-86-232';
import imgProcessDiagram from 'figma:asset/504b25e5d425faa7e9da7d46bbece313ee8b76ff.png';
import imgOriginalFeature from 'figma:asset/c2ca6b64d4f71f6a583a412cc3f286ba755dfdc4.png';
import {
  imgImage26,
  imgImage22,
  imgImage35,
  imgImage24,
  imgImage30,
  imgImage31,
  imgImage32,
  imgImage33,
  imgImage34,
  imgImage41,
  imgImage36,
  imgImage39,
  imgImage37,
  imgImage38,
  imgImage40,
  imgImage25,
  imgImage27,
  imgImage28,
  imgImage21
} from '@/imports/AnalysisCaseStudyAssets';

// Section Component for consistent styling
function CaseStudySection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function AnalysisQueryCreation() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  const designScreens = [
    { src: imgImage36, alt: 'Final design 1' },
    { src: imgImage37, alt: 'Final design 2' },
    { src: imgImage38, alt: 'Final design 3' },
    { src: imgImage39, alt: 'Final design 4' }
  ];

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
                SHYFTPOWER
              </span>
            </div>
            
            <h1 className="text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-[-0.04em] mb-12" style={{ color: '#2B2A2C' }}>
              Analysis • Query Creation
            </h1>

            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  Redesigning an energy data analytics platform to empower managers with intuitive query building, 
                  customizable visualizations, and efficient data presentation capabilities for clean energy initiatives.
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xs tracking-[0.2em] uppercase mb-4 font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Role
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#2B2A2C' }}>
                      Lead UX Designer
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs tracking-[0.2em] uppercase mb-4 font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Expertise
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {['Product Design', 'UX Research', 'Data Visualization', 'Enterprise Software'].map((tag) => (
                        <span 
                          key={tag}
                          className="px-3 py-1 border rounded-full text-xs"
                          style={{ color: '#2B2A2C', borderColor: 'rgba(43, 42, 44, 0.2)' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full mt-16"
          >
            <div className="relative w-full overflow-hidden rounded-sm" style={{ height: '600px' }}>
              <Frame85 />
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Client */}
      <section className="py-24 px-6 lg:px-16 bg-[#f8fcff]">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <div className="mb-12">
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                The Client
              </h2>
            </div>
            <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
              Shyft Power is an innovative company developing IoT technology to transform the way we use energy. 
              They use data-driven approaches and a connected platform to support the integration of solar and 
              storage systems, enabling a clean, reliable, and affordable energy transition. Their mission is to 
              accelerate the adoption of renewable energy by providing intelligent monitoring and management 
              solutions for distributed energy resources across residential, commercial, and utility-scale installations.
            </p>
          </CaseStudySection>
        </div>
      </section>

      {/* The Context */}
      <section className="py-24 px-6 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <div className="mb-12">
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                The Context
              </h2>
            </div>
            <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
              Shyft Managers, responsible for promoting clean energy generators, require a feature that can easily 
              present and explain data on integrated generators across the country. The feature must be customizable, 
              allowing for easy manipulation and tailoring of presentations to specific audiences. In order to 
              effectively market their generators to other companies and governmental entities, it is crucial that 
              Shyft Managers have access to a user-friendly feature that can quickly display and interpret data insights. 
              This feature plays a significant role in Shyft's overall strategy for promoting clean energy initiatives 
              and driving adoption of their platform. Without it, they risk being unable to effectively communicate 
              their data insights and losing out on valuable partnership opportunities with utilities and energy providers.
            </p>
          </CaseStudySection>
        </div>
      </section>

      {/* Problem & Goal */}
      <section className="py-24 px-6 lg:px-16 bg-[#f8fcff]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <CaseStudySection>
              <div className="mb-12">
                <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                  The Problem
                </h2>
              </div>
              <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                The current user experience is subpar, as it is not only visually unappealing but also difficult 
                to navigate. The lack of usability makes it time-consuming for users to create and explain queries. 
                Additionally, accessibility is a concern due to the absence of clear distinctions between data in graphs. 
                Ultimately, user frustrations stem from a variety of factors, including a lack of efficiency, usability, 
                accessibility, and comprehension of the query process. Addressing these issues is critical to improving 
                the overall user experience and ensuring that users can easily and quickly perform the necessary tasks 
                with the application.
              </p>
            </CaseStudySection>

            <CaseStudySection delay={0.2}>
              <div className="mb-12">
                <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                  The Goal
                </h2>
              </div>
              <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                One of the biggest challenges facing the platform is its lack of user-friendliness, making it 
                difficult for managers to understand and utilize its features effectively. To address this issue, 
                a new function must be developed that allows managers to easily manipulate graphs, customize data, 
                and export it in various formats. By giving managers the flexibility to tailor data and graphs to 
                their specific needs, the function will enable them to differentiate and interpret data in an accessible 
                and usable way. Additionally, the function must be designed for quick and efficient use, ensuring that 
                users can complete tasks in a short amount of time.
              </p>
            </CaseStudySection>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-24 px-6 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <div className="mb-12">
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                The Process
              </h2>
            </div>
            <p className="leading-relaxed text-black/70 max-w-[800px] mb-16" style={{ fontSize: '14px' }}>
              We needed to identify what exactly were the most important inconveniences across the whole flow. 
              Our research process involved comprehensive user interviews, usability testing sessions, and 
              competitive analysis to understand pain points and opportunities for improvement.
            </p>
            
            {/* Process Diagram */}
            <div className="relative w-full mb-16">
              <div 
                className="relative rounded-lg overflow-hidden cursor-pointer group transition-transform duration-300 hover:scale-[1.02] shadow-md"
                onClick={() => setSelectedImage({ src: imgProcessDiagram, alt: 'Design Process Diagram' })}
              >
                <img 
                  src={imgProcessDiagram} 
                  alt="Design Process Diagram" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3 backdrop-blur-sm">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 3H21V9M9 21H3V15M21 3L13.5 10.5M3 21L10.5 13.5" stroke="#2B2A2C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </CaseStudySection>

          {/* Original Feature */}
          <CaseStudySection delay={0.2}>
            <div className="mb-12">
              <h3 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Original Feature
              </h3>
              <p className="leading-relaxed text-black/70 max-w-[800px]" style={{ fontSize: '14px' }}>
                The image of the previous version shows the shortcomings mentioned in the context of the problem.
              </p>
            </div>
            
            {/* Old Version Screenshot */}
            <div className="relative rounded-lg overflow-hidden border shadow-md" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
              <img src={imgOriginalFeature} alt="Original feature full interface" className="w-full h-auto" />
            </div>
          </CaseStudySection>

          {/* Stakeholder Requirements */}
          <CaseStudySection delay={0.2}>
            <div className="mb-12 mt-24">
              <h3 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Stakeholder Requirements
              </h3>
              <p className="leading-relaxed text-black/70 max-w-[800px]" style={{ fontSize: '14px' }}>
                The initial requirements from Shyft stakeholders outlined the core functionality needed to support 
                energy managers in their daily workflows and client presentations.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Data Query & Analysis */}
              <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="bg-gradient-to-r from-[#2176FF]/5 to-[#2176FF]/10 px-6 py-4 border-b" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2176FF' }}>
                      <span className="text-white text-xs font-medium">1</span>
                    </div>
                    <h4 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>Data Query & Analysis</h4>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Select multiple data sources (solar, wind, storage systems)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Filter by region, generator type, and date ranges
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Compare performance metrics across different time periods
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Real-time data aggregation from 1,000+ generators nationwide
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Data Visualization */}
              <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="bg-gradient-to-r from-[#2176FF]/5 to-[#2176FF]/10 px-6 py-4 border-b" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2176FF' }}>
                      <span className="text-white text-xs font-medium">2</span>
                    </div>
                    <h4 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>Data Visualization</h4>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Multiple chart types (bar, line, pie, area graphs)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Color customization for different data series
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Toggle between graph and table views instantly
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Interactive tooltips showing detailed metrics on hover
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Customization Controls */}
              <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="bg-gradient-to-r from-[#2176FF]/5 to-[#2176FF]/10 px-6 py-4 border-b" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2176FF' }}>
                      <span className="text-white text-xs font-medium">3</span>
                    </div>
                    <h4 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>Customization Controls</h4>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Modify axis labels, titles, and legends
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Adjust scale, units, and measurement types
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Show/hide specific data series dynamically
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Brand-compliant color palettes for client presentations
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Export & Sharing */}
              <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="bg-gradient-to-r from-[#2176FF]/5 to-[#2176FF]/10 px-6 py-4 border-b" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2176FF' }}>
                      <span className="text-white text-xs font-medium">4</span>
                    </div>
                    <h4 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>Export & Sharing</h4>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Export to PDF, PNG, SVG for presentations
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Export raw data to CSV and Excel formats
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Save and share query templates with team members
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Schedule automated reports for recurring analyses
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="bg-gradient-to-r from-[#2176FF]/5 to-[#2176FF]/10 px-6 py-4 border-b" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2176FF' }}>
                      <span className="text-white text-xs font-medium">5</span>
                    </div>
                    <h4 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>Performance Metrics</h4>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Energy output tracking (kWh, MWh)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Efficiency ratings and capacity factors
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Carbon offset calculations and environmental impact
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Cost savings and ROI projections
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* User Experience */}
              <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="bg-gradient-to-r from-[#2176FF]/5 to-[#2176FF]/10 px-6 py-4 border-b" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2176FF' }}>
                      <span className="text-white text-xs font-medium">6</span>
                    </div>
                    <h4 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>User Experience</h4>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Intuitive interface requiring minimal training
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Complete query creation in under 5 minutes
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Accessible design meeting WCAG 2.1 AA standards
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Responsive design for desktop and tablet use
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Priority Note */}
            <div className="mt-8 p-6 rounded-lg bg-gradient-to-br from-[#2176FF]/5 to-[#2176FF]/10 border" style={{ borderColor: 'rgba(33, 118, 255, 0.2)' }}>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: '#2176FF' }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 3V7M7 9.5V10M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="mb-2 tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Stakeholder Priority
                  </h4>
                  <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                    The highest priority requirements were <strong>speed of query creation</strong> and <strong>flexibility 
                    in data presentation</strong>. Managers needed to generate client-ready reports quickly while maintaining 
                    the ability to customize visualizations for different audiences (utilities, government agencies, investors).
                  </p>
                </div>
              </div>
            </div>
          </CaseStudySection>

          {/* Usability Testing */}
          <CaseStudySection delay={0.3}>
            <div className="mb-12 mt-24">
              <h3 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Usability Testing
              </h3>
              <p className="leading-relaxed text-black/70 max-w-[800px] mb-6" style={{ fontSize: '14px' }}>
                In order to identify the main needs of users, their pain points and possible improvements, a usability 
                testing process was initiated with three types of users: Old user, Low knowledge user and New user.
              </p>
              <a 
                href="https://docs.google.com/spreadsheets/d/1WQVGQ3QYASBkAtKFj7i3kYFsTlqg21cBnMvjMCWZG00/edit?gid=0#gid=0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm hover:opacity-60 transition-opacity"
                style={{ color: '#2176FF' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M14 9V13C14 13.5304 13.7893 14.0391 13.4142 14.4142C13.0391 14.7893 12.5304 15 12 15H3C2.46957 15 1.96086 14.7893 1.58579 14.4142C1.21071 14.0391 1 13.5304 1 13V4C1 3.46957 1.21071 2.96086 1.58579 2.58579C1.96086 2.21071 2.46957 2 3 2H7M11 1H15M15 1V5M15 1L7 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                View UT Matrix Script
              </a>
            </div>

            {/* User Types */}
            <div className="mb-8 grid grid-cols-3 gap-4 max-w-[600px]">
                  <div className="p-4 rounded-lg bg-gradient-to-br from-[#2176FF]/5 to-[#2176FF]/10 border text-center" style={{ borderColor: 'rgba(33, 118, 255, 0.2)' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: '#2176FF' }}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 11C12.7614 11 15 8.76142 15 6C15 3.23858 12.7614 1 10 1C7.23858 1 5 3.23858 5 6C5 8.76142 7.23858 11 10 11Z" stroke="white" strokeWidth="1.5"/>
                        <path d="M2 19C2 15.134 5.13401 12 9 12H11C14.866 12 18 15.134 18 19" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <p className="text-xs font-medium tracking-wide" style={{ color: '#2B2A2C' }}>Old User</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-br from-[#2176FF]/5 to-[#2176FF]/10 border text-center" style={{ borderColor: 'rgba(33, 118, 255, 0.2)' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: '#2176FF' }}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 11C12.7614 11 15 8.76142 15 6C15 3.23858 12.7614 1 10 1C7.23858 1 5 3.23858 5 6C5 8.76142 7.23858 11 10 11Z" stroke="white" strokeWidth="1.5"/>
                        <path d="M2 19C2 15.134 5.13401 12 9 12H11C14.866 12 18 15.134 18 19" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <p className="text-xs font-medium tracking-wide" style={{ color: '#2B2A2C' }}>Low Knowledge</p>
                  </div>
                  <div className="p-4 rounded-lg bg-gradient-to-br from-[#2176FF]/5 to-[#2176FF]/10 border text-center" style={{ borderColor: 'rgba(33, 118, 255, 0.2)' }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: '#2176FF' }}>
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 11C12.7614 11 15 8.76142 15 6C15 3.23858 12.7614 1 10 1C7.23858 1 5 3.23858 5 6C5 8.76142 7.23858 11 10 11Z" stroke="white" strokeWidth="1.5"/>
                        <path d="M2 19C2 15.134 5.13401 12 9 12H11C14.866 12 18 15.134 18 19" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  <p className="text-xs font-medium tracking-wide" style={{ color: '#2B2A2C' }}>New User</p>
              </div>
            </div>

            {/* Findings Header */}
            <div className="mb-8 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-gradient-to-r from-[#2176FF] to-transparent" />
              <h4 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                💡 Findings
              </h4>
            </div>

            <p className="leading-relaxed text-black/70 mb-8 max-w-[800px]" style={{ fontSize: '14px' }}>
              After conducting usability testing with almost 20 users, we were able to identify serious 
              inconsistencies and issues that were impacting productivity.
            </p>

            {/* Findings Grid - 2 columns */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Query Creation Time Chart */}
              <div className="p-6 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  <h4 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Query Creation Time Distribution
                  </h4>
                  
                  {/* Custom Bar Chart */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs tracking-wide" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>Under 7 min</span>
                        <span className="text-xs font-medium" style={{ color: '#2B2A2C' }}>0%</span>
                      </div>
                      <div className="h-8 rounded-full bg-gray-100 relative overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#FF4757] to-[#FF6B7A]" style={{ width: '0%' }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs tracking-wide" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>7-10 min</span>
                        <span className="text-xs font-medium" style={{ color: '#2B2A2C' }}>49%</span>
                      </div>
                      <div className="h-8 rounded-full bg-gray-100 relative overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#FFA502] to-[#FFB830]" style={{ width: '49%' }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs tracking-wide" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>10-12 min</span>
                        <span className="text-xs font-medium" style={{ color: '#2B2A2C' }}>21%</span>
                      </div>
                      <div className="h-8 rounded-full bg-gray-100 relative overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#FFA502] to-[#FFB830]" style={{ width: '21%' }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs tracking-wide" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>Over 12 min</span>
                        <span className="text-xs font-medium" style={{ color: '#2B2A2C' }}>30%</span>
                      </div>
                      <div className="h-8 rounded-full bg-gray-100 relative overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-[#FF4757] to-[#FF6B7A]" style={{ width: '30%' }} />
                      </div>
                    </div>
                  </div>

              {/* Key Stats */}
              <div className="mt-6 pt-6 border-t grid grid-cols-2 gap-4" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div>
                  <div className="text-2xl font-light mb-1" style={{ color: '#FF4757' }}>100%</div>
                  <p className="text-xs leading-relaxed text-black/60">Failed to complete under 7 minutes</p>
                </div>
                <div>
                  <div className="text-2xl font-light mb-1" style={{ color: '#FF4757' }}>51%</div>
                  <p className="text-xs leading-relaxed text-black/60">Took over 10 minutes</p>
                </div>
              </div>
            </div>

            {/* Behavioral Findings */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-red-50 to-orange-50 border" style={{ borderColor: 'rgba(255, 71, 87, 0.2)' }}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#FF4757' }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 1V9M9 13V14M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="mb-2 tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Behavioral Patterns
                  </h4>
                  <p className="leading-relaxed text-black/70 mb-4" style={{ fontSize: '14px' }}>
                    Most users showed traits of frustration and confusion while completing the task and constantly 
                    mentioned the phrase:
                  </p>
                  <div className="p-4 rounded-lg bg-white/80 border-l-4" style={{ borderColor: '#FF4757' }}>
                    <p className="text-lg italic" style={{ color: '#2B2A2C' }}>
                      "How do I..."
                    </p>
                    <p className="text-xs mt-2 text-black/60">
                      Reflecting the lack of understanding and digestion of the interface by itself.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Lack of Usability */}
            <div className="p-6 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#FFA502' }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 5V9L11.5 11.5M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="mb-3 tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Lack of Usability
                  </h4>
                  <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                    All users mentioned that it was difficult for them to manipulate the results they wanted to be 
                    reflected in the graph with respect to the dates. They mentioned that it was difficult to 
                    visualize data in a certain time range as there was no such option—everything was manual and 
                    there were no tools to visualize differently the different types of units in the graph, which 
                    made it even more difficult for them to explain and expose this to final customers who were 
                    interested in the product.
                  </p>
                </div>
              </div>
            </div>

            {/* UI Inconsistencies */}
            <div className="p-6 rounded-lg bg-gradient-to-br from-[#FF4757]/5 to-[#FF6B7A]/10 border" style={{ borderColor: 'rgba(255, 71, 87, 0.2)' }}>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: '#FF4757' }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M8 2H3C1.89543 2 1 2.89543 1 4V14C1 15.1046 1.89543 16 3 16H13C14.1046 16 15 15.1046 15 14V10M11 1H17M17 1V7M17 1L8 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="mb-3 tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    UI Inconsistencies
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#FF4757' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        After being asked about the problems in completing the task, all pointed to the user interface 
                        as a major factor
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#FF4757' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Poor context and lack of user interface elements made navigation confusing
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#FF4757' }} />
                      <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                        Accessibility were weak points for users across the board
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            </div>
          </CaseStudySection>
        </div>
      </section>

      {/* Sketching Ideas */}
      <section className="py-24 px-6 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <h2 className="mb-12 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
              Sketching Ideas
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="relative aspect-square rounded-lg overflow-hidden border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <img src={imgImage30} alt="Sketch 1" className="w-full h-full object-cover" />
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <img src={imgImage31} alt="Sketch 2" className="w-full h-full object-cover" />
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <img src={imgImage32} alt="Sketch 3" className="w-full h-full object-cover" />
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden border col-span-2" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <img src={imgImage33} alt="Sketch 4" className="w-full h-full object-cover" />
              </div>
              <div className="relative aspect-square rounded-lg overflow-hidden border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <img src={imgImage34} alt="Sketch 5" className="w-full h-full object-cover" />
              </div>
            </div>
          </CaseStudySection>
        </div>
      </section>

      {/* Insights & Solution */}
      <section className="py-24 px-6 lg:px-16 bg-[#f8fcff]">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <div className="mb-12">
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Insights
              </h2>
            </div>
            <p className="leading-relaxed text-black/70 max-w-[800px] mb-12" style={{ fontSize: '14px' }}>
              After putting forward ideas and voting for the solutions that were thought to be best for users, 
              patterns were identified that allowed for constant visibility of elements that would facilitate \n              interaction and the creation of queries:
            </p>
            
            {/* Insights Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Step-by-Step Onboarding
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Guided onboarding that walks users through query creation with contextual tips and examples, 
                  with the ability to disable for experienced users.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Persistent Side Panel
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Always-visible side panel providing quick access to saved queries, templates, and recent analyses 
                  without losing context.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Flexible Visualizations
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Toggle between graph and table views to accommodate different analysis preferences and 
                  presentation needs.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Advanced Customization
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Full control over graph elements, colors, labels, and data series to create presentation-ready 
                  visualizations.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Smart Time Ranges
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Intuitive date and time-range selectors with preset options and custom range capabilities for 
                  precise data filtering.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Export Flexibility
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Multiple export formats including PDF, PNG, CSV, and Excel for seamless integration with 
                  external tools and presentations.
                </p>
              </div>
            </div>
          </CaseStudySection>
        </div>
      </section>

      {/* Design Solution */}
      <section className="py-24 px-6 lg:px-16">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <div className="mb-16">
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Design Solution
              </h2>
              <p className="leading-relaxed text-black/70 max-w-[800px]" style={{ fontSize: '14px' }}>
                Based on our research findings and ideation sessions, we developed a comprehensive redesign that 
                addresses all major pain points while introducing new capabilities for data manipulation and presentation.
              </p>
              
              {/* Prototype Link */}
              <a 
                href="https://www.figma.com/proto/yhieAy3BIL9jARDPWcIqlZ/Shyft?page-id=1%3A31741&node-id=874-149276&viewport=-301%2C1093%2C0.05&t=5CMZfIJ57haK3A9i-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=874%3A149276"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 border-2 rounded-lg transition-all duration-300 hover:bg-black/5"
                style={{ 
                  borderColor: '#2B2A2C',
                  color: '#2B2A2C',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 5L10 15M10 15L15 10M10 15L5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="font-medium tracking-wide" style={{ fontSize: '14px' }}>View Interactive Prototype</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 8.66667V12.6667C12 13.0203 11.8595 13.3594 11.6095 13.6095C11.3594 13.8595 11.0203 14 10.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V5.33333C2 4.97971 2.14048 4.64057 2.39052 4.39052C2.64057 4.14048 2.97971 4 3.33333 4H7.33333M10 2H14M14 2V6M14 2L6.66667 9.33333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </CaseStudySection>

          <CaseStudySection delay={0.2}>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {designScreens.slice(0, 2).map((screen, index) => (
                <div 
                  key={index}
                  className="relative rounded-lg overflow-hidden shadow-lg cursor-pointer group transition-transform duration-300 hover:scale-[1.02]"
                  onClick={() => setSelectedImage(screen)}
                >
                  <img src={screen.src} alt={screen.alt} className="w-full h-auto" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3 backdrop-blur-sm">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="#2B2A2C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10 7V13M7 10H13" stroke="#2B2A2C" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {designScreens.slice(2, 4).map((screen, index) => (
                <div 
                  key={index + 2}
                  className="relative rounded-lg overflow-hidden shadow-lg cursor-pointer group transition-transform duration-300 hover:scale-[1.02]"
                  onClick={() => setSelectedImage(screen)}
                >
                  <img src={screen.src} alt={screen.alt} className="w-full h-auto" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3 backdrop-blur-sm">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="#2B2A2C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10 7V13M7 10H13" stroke="#2B2A2C" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CaseStudySection>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 px-6 lg:px-16 bg-[#f8fcff]">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <div className="mb-12">
              <h2 className="mb-6 tracking-tight" style={{ color: '#2B2A2C', fontSize: '20px' }}>
                Results & Impact
              </h2>
            </div>
            <p className="leading-relaxed text-black/70 max-w-[800px] mb-16" style={{ fontSize: '14px' }}>
              After testing the redesigned feature with users, the results were noticeably better than those obtained 
              with the previous version:
            </p>
            
            {/* Before/After Comparison Chart */}
            <div className="mb-16 p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
              <h3 className="mb-8 tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                Query Creation Time: Before vs After
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { name: 'Old User', before: 14, after: 3.5 },
                    { name: 'Low Knowledge', before: 16, after: 4.5 },
                    { name: 'New User', before: 18, after: 4 }
                  ]}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(43, 42, 44, 0.1)" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: '#2B2A2C', fontSize: 14 }}
                    axisLine={{ stroke: 'rgba(43, 42, 44, 0.2)' }}
                  />
                  <YAxis 
                    label={{ value: 'Minutes', angle: -90, position: 'insideLeft', fill: '#2B2A2C' }}
                    tick={{ fill: '#2B2A2C', fontSize: 14 }}
                    axisLine={{ stroke: 'rgba(43, 42, 44, 0.2)' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid rgba(43, 42, 44, 0.1)',
                      borderRadius: '8px',
                      padding: '12px'
                    }}
                    labelStyle={{ color: '#2B2A2C', fontWeight: 500 }}
                  />
                  <Bar dataKey="before" fill="#FF4757" name="Before Redesign" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="after" fill="#2176FF" name="After Redesign" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-6 flex items-center justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#FF4757' }} />
                  <span className="text-sm text-black/70">Before Redesign (avg: 16 min)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#2176FF' }} />
                  <span className="text-sm text-black/70">After Redesign (avg: 4 min)</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="p-10 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="mb-6">
                  <div className="text-6xl font-light mb-2" style={{ color: '#2176FF' }}>75%</div>
                  <div className="h-1 w-16 rounded-full" style={{ backgroundColor: '#2176FF' }} />
                </div>
                <h3 className="text-xs tracking-[0.15em] uppercase font-medium mb-3" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Time Reduction
                </h3>
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  Query creation time reduced from 16 to 4 minutes on average
                </p>
              </div>

              <div className="p-10 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="mb-6">
                  <div className="text-6xl font-light mb-2" style={{ color: '#2176FF' }}>95%</div>
                  <div className="h-1 w-16 rounded-full" style={{ backgroundColor: '#2176FF' }} />
                </div>
                <h3 className="text-xs tracking-[0.15em] uppercase font-medium mb-3" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Satisfaction Score
                </h3>
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  All users involved in testing gave positive feedback
                </p>
              </div>

              <div className="p-10 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="mb-6">
                  <div className="text-6xl font-light mb-2" style={{ color: '#2176FF' }}>20</div>
                  <div className="h-1 w-16 rounded-full" style={{ backgroundColor: '#2176FF' }} />
                </div>
                <h3 className="text-xs tracking-[0.15em] uppercase font-medium mb-3" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Users Tested
                </h3>
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  Across energy managers, analysts, and business teams
                </p>
              </div>
            </div>

            {/* Qualitative Feedback */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Improved Usability
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  The process was much faster and significantly more user-friendly with intuitive navigation and 
                  clear visual hierarchy that guided users through complex workflows.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Positive Reception
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Overall user reception of this new tool was very positive in both quantitative metrics and 
                  qualitative feedback sessions with stakeholders.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Increased Adoption
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Platform adoption increased by 40% in the first quarter after launch, with users creating 
                  3x more queries than before the redesign.
                </p>
              </div>

              <div className="p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor: '#2176FF' }} />
                  <h3 className="tracking-tight" style={{ color: '#2B2A2C', fontSize: '16px' }}>
                    Business Impact
                  </h3>
                </div>
                <p className="leading-relaxed text-black/70 pl-6" style={{ fontSize: '14px' }}>
                  Sales teams reported closing deals 25% faster with the improved data presentation capabilities 
                  and export functionality.
                </p>
              </div>
            </div>
          </CaseStudySection>

          {/* Adoption & Usage Growth Chart */}
          <CaseStudySection delay={0.2}>
            <div className="mt-16 mb-16 p-8 rounded-lg bg-white border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
              <h3 className="mb-8 tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                Platform Adoption & Query Volume Growth
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart
                  data={[
                    { month: 'Launch', adoption: 100, queries: 100 },
                    { month: 'Month 1', adoption: 120, queries: 180 },
                    { month: 'Month 2', adoption: 135, queries: 250 },
                    { month: 'Month 3', adoption: 140, queries: 300 }
                  ]}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(43, 42, 44, 0.1)" />
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: '#2B2A2C', fontSize: 14 }}
                    axisLine={{ stroke: 'rgba(43, 42, 44, 0.2)' }}
                  />
                  <YAxis 
                    label={{ value: 'Growth (%)', angle: -90, position: 'insideLeft', fill: '#2B2A2C' }}
                    tick={{ fill: '#2B2A2C', fontSize: 14 }}
                    axisLine={{ stroke: 'rgba(43, 42, 44, 0.2)' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid rgba(43, 42, 44, 0.1)',
                      borderRadius: '8px',
                      padding: '12px'
                    }}
                    labelStyle={{ color: '#2B2A2C', fontWeight: 500 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="adoption" 
                    stroke="#2176FF" 
                    strokeWidth={3}
                    name="User Adoption"
                    dot={{ fill: '#2176FF', r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="queries" 
                    stroke="#00D9A5" 
                    strokeWidth={3}
                    name="Query Volume"
                    dot={{ fill: '#00D9A5', r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-6 flex items-center justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#2176FF' }} />
                  <span className="text-sm text-black/70">User Adoption (+40%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: '#00D9A5' }} />
                  <span className="text-sm text-black/70">Query Volume (3x increase)</span>
                </div>
              </div>
            </div>
          </CaseStudySection>

          <CaseStudySection delay={0.3}>
            <div className="mt-16 relative rounded-lg overflow-hidden shadow-lg">
              <img src={imgImage40} alt="Final implementation" className="w-full h-auto" />
            </div>
          </CaseStudySection>
        </div>
      </section>

      {/* Key Learnings */}
      <section className="py-24 px-6 lg:px-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-[1200px] mx-auto">
          <CaseStudySection>
            <h2 className="mb-16 tracking-tight text-center" style={{ color: '#2B2A2C', fontSize: '20px' }}>
              Key Learnings
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Learning 1 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-[#2176FF] to-[#00D9A5] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                <div className="relative p-8 rounded-2xl bg-white border h-full flex flex-col" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  {/* Number Badge */}
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-[#2176FF] to-[#4B96FF]">
                    <span className="text-2xl font-light text-white">01</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="mb-6">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M24 4L24 24M24 24L24 44M24 24L44 24M24 24L4 24" stroke="#2176FF" strokeWidth="2" strokeLinecap="round"/>
                      <circle cx="24" cy="24" r="6" fill="#2176FF" fillOpacity="0.2" stroke="#2176FF" strokeWidth="2"/>
                    </svg>
                  </div>
                  
                  <h3 className="mb-4 tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                    Simplicity Over Complexity
                  </h3>
                  <p className="leading-relaxed text-black/70 flex-1" style={{ fontSize: '14px' }}>
                    While energy data is inherently complex, we learned that the interface doesn't need to mirror that 
                    complexity. Progressive disclosure and intelligent defaults helped users focus on their goals without 
                    feeling overwhelmed.
                  </p>
                  
                  {/* Decorative Element */}
                  <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-[#2176FF] to-transparent opacity-50" />
                </div>
              </div>

              {/* Learning 2 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-[#00D9A5] to-[#2176FF] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                <div className="relative p-8 rounded-2xl bg-white border h-full flex flex-col" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  {/* Number Badge */}
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-[#00D9A5] to-[#00E5B0]">
                    <span className="text-2xl font-light text-white">02</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="mb-6">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="6" y="6" width="16" height="16" rx="2" stroke="#00D9A5" strokeWidth="2" fill="#00D9A5" fillOpacity="0.2"/>
                      <rect x="26" y="6" width="16" height="16" rx="2" stroke="#00D9A5" strokeWidth="2" fill="none"/>
                      <rect x="6" y="26" width="16" height="16" rx="2" stroke="#00D9A5" strokeWidth="2" fill="none"/>
                      <rect x="26" y="26" width="16" height="16" rx="2" stroke="#00D9A5" strokeWidth="2" fill="#00D9A5" fillOpacity="0.2"/>
                    </svg>
                  </div>
                  
                  <h3 className="mb-4 tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                    Customization as a Core Feature
                  </h3>
                  <p className="leading-relaxed text-black/70 flex-1" style={{ fontSize: '14px' }}>
                    Different stakeholders needed different views of the same data. Building flexible customization 
                    options early in the design process proved essential for meeting diverse user needs.
                  </p>
                  
                  {/* Decorative Element */}
                  <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-[#00D9A5] to-transparent opacity-50" />
                </div>
              </div>

              {/* Learning 3 */}
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-[#FFA502] to-[#FF4757] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                <div className="relative p-8 rounded-2xl bg-white border h-full flex flex-col" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                  {/* Number Badge */}
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mb-6 bg-gradient-to-br from-[#FFA502] to-[#FFB830]">
                    <span className="text-2xl font-light text-white">03</span>
                  </div>
                  
                  {/* Icon */}
                  <div className="mb-6">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 24L20 36L40 12" stroke="#FFA502" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M24 4C24 4 32 8 32 16C32 24 24 28 24 28C24 28 16 24 16 16C16 8 24 4 24 4Z" stroke="#FFA502" strokeWidth="2" fill="#FFA502" fillOpacity="0.2"/>
                    </svg>
                  </div>
                  
                  <h3 className="mb-4 tracking-tight" style={{ color: '#2B2A2C', fontSize: '18px' }}>
                    Onboarding That Scales
                  </h3>
                  <p className="leading-relaxed text-black/70 flex-1" style={{ fontSize: '14px' }}>
                    Creating an adaptive onboarding system that could be disabled by power users while remaining available 
                    for new users was crucial. This approach reduced friction for both user groups.
                  </p>
                  
                  {/* Decorative Element */}
                  <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-[#FFA502] to-transparent opacity-50" />
                </div>
              </div>
            </div>
          </CaseStudySection>
        </div>
      </section>

      {/* Next Project */}
      <section className="py-32 px-6 lg:px-16 border-t" style={{ borderColor: 'rgba(43, 42, 44, 0.05)' }}>
        <div className="max-w-[1600px] mx-auto">
          <Link to="/projects/name-entities-add-vendor" className="group">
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
              Name Entities • Add Vendor
            </h2>
          </Link>
        </div>
      </section>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 group"
            aria-label="Close lightbox"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="relative max-w-7xl w-full max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[90vh] w-auto h-auto rounded-lg shadow-2xl"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
              <p className="text-white text-sm font-medium tracking-wide">{selectedImage.alt}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}