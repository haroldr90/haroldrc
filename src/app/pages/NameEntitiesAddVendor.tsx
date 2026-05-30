import { motion } from 'motion/react';
import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import { useInView } from '@/app/hooks/useInView';
import { ArrowLeft, Search, Clock, AlertTriangle, TrendingDown, TrendingUp, Camera, FileText, X } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import heroImage from 'figma:asset/0fb069accccb1fecb0a81016a8944faa95adf5e3.png';
import solutionOverviewImage from 'figma:asset/99beaa8ad06407019d7dafb4ff0441a06a7638c8.png';
import landingPageImage from 'figma:asset/26fc8b400626b4b13665002dd5867e76cc504ad1.png';
import searchResultsImage from 'figma:asset/acebef4ec3ba2abc6ccb0e0b503a6f11059c83f8.png';
import vendorDetailImage from 'figma:asset/279c8dd0aafe6637a31b4809f18bbdd2aa3d0624.png';
import quickAddImage from 'figma:asset/e2731750d3243e0afe18256f9511b9bee7db363f.png';
import uploadFileImage from 'figma:asset/dfec295b15fd4635fb311c4fe305e6bf0407640a.png';
import mobileScanImage from 'figma:asset/a0f29b2b36d1265a84366bbbb8595d6b5df968e3.png';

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

export default function NameEntitiesAddVendor() {
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isLandingPageModalOpen, setIsLandingPageModalOpen] = useState(false);
  const [isSearchResultsModalOpen, setIsSearchResultsModalOpen] = useState(false);
  const [isVendorDetailModalOpen, setIsVendorDetailModalOpen] = useState(false);
  const [isQuickAddModalOpen, setIsQuickAddModalOpen] = useState(false);
  const [isUploadFileModalOpen, setIsUploadFileModalOpen] = useState(false);
  const [isMobileScanModalOpen, setIsMobileScanModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Close modal on ESC key press
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (isImageModalOpen || isLandingPageModalOpen || isSearchResultsModalOpen || isVendorDetailModalOpen || isQuickAddModalOpen || isUploadFileModalOpen || isMobileScanModalOpen)) {
        setIsImageModalOpen(false);
        setIsLandingPageModalOpen(false);
        setIsSearchResultsModalOpen(false);
        setIsVendorDetailModalOpen(false);
        setIsQuickAddModalOpen(false);
        setIsUploadFileModalOpen(false);
        setIsMobileScanModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isImageModalOpen, isLandingPageModalOpen, isSearchResultsModalOpen, isVendorDetailModalOpen, isQuickAddModalOpen, isUploadFileModalOpen, isMobileScanModalOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isImageModalOpen || isLandingPageModalOpen || isSearchResultsModalOpen || isVendorDetailModalOpen || isQuickAddModalOpen || isUploadFileModalOpen || isMobileScanModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isImageModalOpen, isLandingPageModalOpen, isSearchResultsModalOpen, isVendorDetailModalOpen, isQuickAddModalOpen, isUploadFileModalOpen, isMobileScanModalOpen]);

  // Data for user pain points
  const userPainData = [
    { name: 'Difficulty finding vendors', value: 78 },
    { name: 'Manual data entry time', value: 85 },
    { name: 'Duplicate vendor issues', value: 62 },
    { name: 'Missing historical data', value: 71 },
    { name: 'Lack of collaboration', value: 54 }
  ];

  // Data for duplicate reduction over time
  const duplicateReduction = [
    { month: 'Jan', duplicates: 145 },
    { month: 'Feb', duplicates: 132 },
    { month: 'Mar', duplicates: 108 },
    { month: 'Apr', duplicates: 87 },
    { month: 'May', duplicates: 52 },
    { month: 'Jun', duplicates: 28 }
  ];

  // User confidence metrics
  const confidenceData = [
    { name: 'Before', value: 42 },
    { name: 'After', value: 91 }
  ];

  const keyMetrics = [
    { 
      label: 'Reduction in vendor search time', 
      value: '75%', 
      icon: TrendingDown,
      color: '#10b981'
    },
    { 
      label: 'Increase in data completeness', 
      value: '89%', 
      icon: TrendingUp,
      color: '#10b981'
    },
    { 
      label: 'Decrease in duplicate vendors', 
      value: '81%', 
      icon: TrendingDown,
      color: '#10b981'
    },
    { 
      label: 'Time saved per vendor added', 
      value: '11 min', 
      icon: Clock,
      color: '#2B2A2C'
    }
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
                CDK GLOBAL
              </span>
            </div>
            
            <h1 className="text-[clamp(3rem,10vw,8rem)] leading-[0.9] tracking-[-0.04em] mb-12" style={{ color: '#2B2A2C' }}>
              Adding Vendors to Name Entities
            </h1>

            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <p className="text-xl leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                  Improving Data Integrity & Usability in Financial Statements
                </p>
                <p className="text-lg leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                  Name Entities is a core capability within the Financial Statements experience, responsible for managing vendors 
                  and other financial entities. Over time, this feature became difficult to use, incomplete, and unreliable, 
                  impacting both user productivity and trust in the system.
                </p>
              </div>

              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase font-medium mb-4" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Role
                  </h3>
                  <p className="text-base" style={{ color: '#2B2A2C' }}>
                    Lead Product Designer
                  </p>
                </div>

                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase font-medium mb-4" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Product Area
                  </h3>
                  <p className="text-base" style={{ color: '#2B2A2C' }}>
                    Financial Statements (Core Feature)
                  </p>
                </div>

                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase font-medium mb-4" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Focus Areas
                  </h3>
                  <p className="text-base" style={{ color: '#2B2A2C' }}>
                    UX/UI Design, Information Architecture, User Flows
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-24">
          <div className="max-w-[1600px] mx-auto">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100">
              <ImageWithFallback
                src={heroImage}
                alt="Financial statements dashboard"
                className="w-full h-full object-cover"
                onClick={() => setIsImageModalOpen(true)}
              />
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Problem Statement */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  The Problem
                </h2>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-4xl leading-tight mb-8" style={{ color: '#2B2A2C' }}>
                  Critical gaps in vendor management were eroding trust and efficiency
                </h3>
                <p className="text-lg leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                  The Product Manager identified several critical issues within the existing Name Entities system that 
                  directly impacted user productivity and confidence in the platform:
                </p>
                <div className="space-y-6 mb-12">
                  <div className="flex gap-4">
                    <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#ef4444' }} />
                    <div>
                      <h4 className="text-lg font-medium mb-2" style={{ color: '#2B2A2C' }}>
                        Poor User Experience
                      </h4>
                      <p className="text-base leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                        Users struggled to navigate the system, often spending excessive time on simple tasks like finding or adding vendors.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#ef4444' }} />
                    <div>
                      <h4 className="text-lg font-medium mb-2" style={{ color: '#2B2A2C' }}>
                        Fragmented Vendor Data
                      </h4>
                      <p className="text-base leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                        Duplicate records and inconsistent information created confusion and reduced data reliability.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#ef4444' }} />
                    <div>
                      <h4 className="text-lg font-medium mb-2" style={{ color: '#2B2A2C' }}>
                        Missing Historical Records
                      </h4>
                      <p className="text-base leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                        Critical vendor information spanning up to 20 years was absent, limiting historical analysis and compliance.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-1" style={{ color: '#ef4444' }} />
                    <div>
                      <h4 className="text-lg font-medium mb-2" style={{ color: '#2B2A2C' }}>
                        Inefficient Workflows
                      </h4>
                      <p className="text-base leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                        Adding, reviewing, and updating vendors required too many steps and manual interventions.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', borderLeft: '4px solid #ef4444' }}>
                  <p className="text-base leading-relaxed" style={{ color: '#2B2A2C' }}>
                    <strong>Business Impact:</strong> These issues directly affected the ability of users to confidently generate 
                    and analyze financial statements, highlighting an urgent need for a complete system overhaul.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* User Pain Points with Chart */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  User Pain Points
                </h2>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-4xl leading-tight mb-8" style={{ color: '#2B2A2C' }}>
                  Understanding the challenges users faced daily
                </h3>
                <p className="text-lg leading-relaxed mb-12" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                  Through stakeholder input and product analysis, I identified key challenges that were significantly 
                  impacting user productivity and satisfaction:
                </p>

                <div className="mb-16 p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                  <h4 className="text-sm tracking-[0.15em] uppercase font-medium mb-8" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>
                    User Frustration Index (% of users affected)
                  </h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={userPainData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(43, 42, 44, 0.1)" />
                      <XAxis type="number" stroke="rgba(43, 42, 44, 0.4)" />
                      <YAxis dataKey="name" type="category" width={200} stroke="rgba(43, 42, 44, 0.4)" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '1px solid rgba(43, 42, 44, 0.1)',
                          borderRadius: '8px'
                        }} 
                      />
                      <Bar dataKey="value" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-6">
                  <div className="p-6 rounded-lg border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                    <h4 className="text-lg font-medium mb-2" style={{ color: '#2B2A2C' }}>
                      "I never know if a vendor already exists in the system"
                    </h4>
                    <p className="text-base" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Users struggled to find existing vendors, often creating duplicates unknowingly.
                    </p>
                  </div>
                  <div className="p-6 rounded-lg border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                    <h4 className="text-lg font-medium mb-2" style={{ color: '#2B2A2C' }}>
                      "Adding a new vendor takes forever and requires entering the same data multiple times"
                    </h4>
                    <p className="text-base" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Repetitive manual data entry was slow and error-prone.
                    </p>
                  </div>
                  <div className="p-6 rounded-lg border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                    <h4 className="text-lg font-medium mb-2" style={{ color: '#2B2A2C' }}>
                      "There's no way to add notes or context to vendor records"
                    </h4>
                    <p className="text-base" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Lack of collaboration features prevented teams from sharing critical information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Design Goals */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Design Goals
                </h2>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-4xl leading-tight mb-12" style={{ color: '#2B2A2C' }}>
                  Defining clear objectives to guide the solution
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <Search className="w-6 h-6" style={{ color: '#2B2A2C' }} />
                      <span className="text-xl" style={{ color: '#2B2A2C' }}>01</span>
                    </div>
                    <h4 className="text-lg font-medium mb-3" style={{ color: '#2B2A2C' }}>
                      Fast & Intuitive Discovery
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      Make vendor discovery fast and intuitive with powerful search capabilities
                    </p>
                  </div>

                  <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="w-6 h-6" style={{ color: '#2B2A2C' }} />
                      <span className="text-xl" style={{ color: '#2B2A2C' }}>02</span>
                    </div>
                    <h4 className="text-lg font-medium mb-3" style={{ color: '#2B2A2C' }}>
                      Reduced Friction
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      Reduce friction when adding new vendors through smart workflows
                    </p>
                  </div>

                  <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <AlertTriangle className="w-6 h-6" style={{ color: '#2B2A2C' }} />
                      <span className="text-xl" style={{ color: '#2B2A2C' }}>03</span>
                    </div>
                    <h4 className="text-lg font-medium mb-3" style={{ color: '#2B2A2C' }}>
                      Proactive Prevention
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      Prevent and manage duplicate vendors proactively
                    </p>
                  </div>

                  <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <FileText className="w-6 h-6" style={{ color: '#2B2A2C' }} />
                      <span className="text-xl" style={{ color: '#2B2A2C' }}>04</span>
                    </div>
                    <h4 className="text-lg font-medium mb-3" style={{ color: '#2B2A2C' }}>
                      Single Source of Truth
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      Provide a clear, detailed, and reliable vendor profile system
                    </p>
                  </div>

                  <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <Camera className="w-6 h-6" style={{ color: '#2B2A2C' }} />
                      <span className="text-xl" style={{ color: '#2B2A2C' }}>05</span>
                    </div>
                    <h4 className="text-lg font-medium mb-3" style={{ color: '#2B2A2C' }}>
                      Modern Workflows
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      Support modern capture methods like business cards and QR codes
                    </p>
                  </div>

                  <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="w-6 h-6" style={{ color: '#2B2A2C' }} />
                      <span className="text-xl" style={{ color: '#2B2A2C' }}>06</span>
                    </div>
                    <h4 className="text-lg font-medium mb-3" style={{ color: '#2B2A2C' }}>
                      Scalable Architecture
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      Ensure the solution scales with historical and future data needs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* User Flows */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  User Flows
                </h2>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-4xl leading-tight mb-8" style={{ color: '#2B2A2C' }}>
                  Mapping journeys to identify friction points
                </h3>
                <p className="text-lg leading-relaxed mb-12" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                  I mapped the core user journeys to understand where friction existed and where the system needed to 
                  support speed versus control.
                </p>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm tracking-[0.15em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>
                      Primary Flows
                    </h4>
                    <div className="space-y-4">
                      {['Search for an existing vendor', 'Review vendor details', 'Edit vendor information', 'Add a new vendor', 'Detect and resolve duplicate vendors'].map((flow, index) => (
                        <div key={index} className="flex items-center gap-4 p-4 rounded-lg border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" 
                               style={{ backgroundColor: 'rgba(43, 42, 44, 0.1)' }}>
                            <span className="text-sm" style={{ color: '#2B2A2C' }}>{index + 1}</span>
                          </div>
                          <span className="text-base" style={{ color: '#2B2A2C' }}>{flow}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm tracking-[0.15em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>
                      Secondary Flows
                    </h4>
                    <div className="space-y-4">
                      {['Add comments to vendor records', 'Quickly add vendors via camera or upload'].map((flow, index) => (
                        <div key={index} className="flex items-center gap-4 p-4 rounded-lg border" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
                          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" 
                               style={{ backgroundColor: 'rgba(43, 42, 44, 0.05)' }}>
                            <span className="text-sm" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>{index + 1}</span>
                          </div>
                          <span className="text-base" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>{flow}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Solution Architecture */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1600px] mx-auto">
            <div className="mb-16">
              <div className="max-w-[1200px]">
                <div className="grid lg:grid-cols-12 gap-16">
                  <div className="lg:col-span-4">
                    <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Solution Overview
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <h3 className="text-4xl leading-tight mb-8" style={{ color: '#2B2A2C' }}>
                      A centralized, intuitive Name Entities experience
                    </h3>
                    <p className="text-lg leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      The solution introduces a comprehensive vendor management system built around clarity, speed, and trust. 
                      Each screen was designed to solve a specific user problem while maintaining consistency within the 
                      Financial Statements ecosystem.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div 
              className="aspect-video rounded-2xl overflow-hidden bg-gray-100 cursor-pointer group relative"
              onClick={() => setIsImageModalOpen(true)}
            >
              <motion.div
                className="w-full h-full"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <ImageWithFallback
                  src={solutionOverviewImage}
                  alt="Solution architecture overview"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white text-sm tracking-[0.2em] uppercase font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Click to enlarge
                </span>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Image Modal */}
      {isImageModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setIsImageModalOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setIsImageModalOpen(false)}
            className="absolute top-6 right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            style={{ color: 'white' }}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative max-w-[95vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={solutionOverviewImage}
              alt="Solution architecture overview - Full size"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Landing Page Modal */}
      {isLandingPageModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setIsLandingPageModalOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setIsLandingPageModalOpen(false)}
            className="absolute top-6 right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            style={{ color: 'white' }}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative max-w-[95vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={landingPageImage}
              alt="Landing page design - Full size"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Search Results Modal */}
      {isSearchResultsModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setIsSearchResultsModalOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setIsSearchResultsModalOpen(false)}
            className="absolute top-6 right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            style={{ color: 'white' }}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative max-w-[95vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={searchResultsImage}
              alt="Search results table - Full size"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Vendor Detail Modal */}
      {isVendorDetailModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setIsVendorDetailModalOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setIsVendorDetailModalOpen(false)}
            className="absolute top-6 right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            style={{ color: 'white' }}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative max-w-[95vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={vendorDetailImage}
              alt="Vendor detail screen - Full size"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Quick Add Modal */}
      {isQuickAddModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setIsQuickAddModalOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setIsQuickAddModalOpen(false)}
            className="absolute top-6 right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            style={{ color: 'white' }}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Images Grid */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative max-w-[95vw] max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 gap-6 p-4">
              <img
                src={quickAddImage}
                alt="Add vendor form - Full size"
                className="w-full object-contain rounded-lg"
              />
              <img
                src={uploadFileImage}
                alt="Upload file dialog - Full size"
                className="w-full object-contain rounded-lg"
              />
              <img
                src={mobileScanImage}
                alt="Mobile scanning flow - Full size"
                className="w-full object-contain rounded-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Upload File Modal */}
      {isUploadFileModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setIsUploadFileModalOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setIsUploadFileModalOpen(false)}
            className="absolute top-6 right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            style={{ color: 'white' }}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative max-w-[95vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={uploadFileImage}
              alt="File upload dialog - Full size"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Mobile Scan Modal */}
      {isMobileScanModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90"
          onClick={() => setIsMobileScanModalOpen(false)}
        >
          {/* Close button */}
          <button
            onClick={() => setIsMobileScanModalOpen(false)}
            className="absolute top-6 right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            style={{ color: 'white' }}
          >
            <X className="w-6 h-6" />
          </button>
          
          {/* Image */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative max-w-[95vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={mobileScanImage}
              alt="Mobile scanning flow - Full size"
              className="w-full h-full object-contain rounded-lg"
            />
          </motion.div>
        </motion.div>
      )}

      {/* Key Screens */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="space-y-32">
              {/* Landing Page */}
              <div className="grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                  <div className="sticky top-32">
                    <span className="text-xs tracking-[0.2em] uppercase font-medium mb-4 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Screen 01
                    </span>
                    <h3 className="text-3xl leading-tight mb-6" style={{ color: '#2B2A2C' }}>
                      Name Entities Landing Page
                    </h3>
                    <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      The primary entry point for managing vendors, designed for immediate clarity and action.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Key Features</h4>
                        <ul className="space-y-2 text-sm" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          <li>• Prominent search bar</li>
                          <li>• Clear add vendor CTA</li>
                          <li>• Helpful empty states</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Design Rationale</h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          Users should immediately understand what they can do: search or add. No cognitive load, no secondary decisions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <motion.div 
                    className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 cursor-pointer" 
                    style={{ boxShadow: '0 4px 20px rgba(43, 42, 44, 0.08)' }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setIsLandingPageModalOpen(true)}
                  >
                    <ImageWithFallback
                      src={landingPageImage}
                      alt="Landing page design"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Search Results Table */}
              <div className="grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                  <div className="sticky top-32">
                    <span className="text-xs tracking-[0.2em] uppercase font-medium mb-4 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Screen 02
                    </span>
                    <h3 className="text-3xl leading-tight mb-6" style={{ color: '#2B2A2C' }}>
                      Vendor Search Results
                    </h3>
                    <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Structured, scannable results that allow users to quickly find and act on vendor data.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Key Features</h4>
                        <ul className="space-y-2 text-sm" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          <li>• Tabular layout for scanning</li>
                          <li>• Inline action menus</li>
                          <li>• Duplicate indicators</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Design Rationale</h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          Finance users are comfortable with tables. This format allows scanning large datasets while keeping actions close to the data.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <motion.div 
                    className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 cursor-pointer" 
                    style={{ boxShadow: '0 4px 20px rgba(43, 42, 44, 0.08)' }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setIsSearchResultsModalOpen(true)}
                  >
                    <ImageWithFallback
                      src={searchResultsImage}
                      alt="Search results table"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Vendor Detail Screen */}
              <div className="grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                  <div className="sticky top-32">
                    <span className="text-xs tracking-[0.2em] uppercase font-medium mb-4 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Screen 03
                    </span>
                    <h3 className="text-3xl leading-tight mb-6" style={{ color: '#2B2A2C' }}>
                      Vendor Detail Screen
                    </h3>
                    <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      A single source of truth for each vendor, building trust through transparency and context.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Key Features</h4>
                        <ul className="space-y-2 text-sm" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          <li>• Complete vendor information</li>
                          <li>• Comments section</li>
                          <li>• Related financial records</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Design Rationale</h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          This screen builds trust. Users should feel confident that the vendor data is accurate, contextual, and auditable.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <motion.div 
                    className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 cursor-pointer" 
                    style={{ boxShadow: '0 4px 20px rgba(43, 42, 44, 0.08)' }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setIsVendorDetailModalOpen(true)}
                  >
                    <ImageWithFallback
                      src={vendorDetailImage}
                      alt="Vendor detail screen"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Quick Add Vendor */}
              <div className="grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                  <div className="sticky top-32">
                    <span className="text-xs tracking-[0.2em] uppercase font-medium mb-4 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Screen 04
                    </span>
                    <h3 className="text-3xl leading-tight mb-6" style={{ color: '#2B2A2C' }}>
                      Quick Add Vendor Flow
                    </h3>
                    <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Modern workflows that support real-world vendor data capture methods.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Key Features</h4>
                        <ul className="space-y-2 text-sm" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          <li>• Business card upload</li>
                          <li>• Camera scanning</li>
                          <li>• Auto-extracted fields</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Design Rationale</h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          This supports real-world workflows where vendor data often starts offline. Speed is critical, but users remain in control.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <motion.div 
                    className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 cursor-pointer" 
                    style={{ boxShadow: '0 4px 20px rgba(43, 42, 44, 0.08)' }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setIsQuickAddModalOpen(true)}
                  >
                    <ImageWithFallback
                      src={quickAddImage}
                      alt="Quick add vendor flow"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              {/* File Upload Dialog */}
              <div className="grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                  <div className="sticky top-32">
                    <span className="text-xs tracking-[0.2em] uppercase font-medium mb-4 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Screen 05
                    </span>
                    <h3 className="text-3xl leading-tight mb-6" style={{ color: '#2B2A2C' }}>
                      File Upload Dialog
                    </h3>
                    <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Simple, user-friendly file upload experience with real-time progress feedback.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Key Features</h4>
                        <ul className="space-y-2 text-sm" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          <li>• Drag-and-drop support</li>
                          <li>• Multiple file format support</li>
                          <li>• Progress indicator</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Design Rationale</h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          Clear visual feedback builds confidence. Users need to know their data is uploading successfully.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <motion.div 
                    className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 cursor-pointer" 
                    style={{ boxShadow: '0 4px 20px rgba(43, 42, 44, 0.08)' }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setIsUploadFileModalOpen(true)}
                  >
                    <ImageWithFallback
                      src={uploadFileImage}
                      alt="File upload dialog"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Mobile Scanning Flow */}
              <div className="grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                  <div className="sticky top-32">
                    <span className="text-xs tracking-[0.2em] uppercase font-medium mb-4 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Screen 06
                    </span>
                    <h3 className="text-3xl leading-tight mb-6" style={{ color: '#2B2A2C' }}>
                      Mobile Scanning Flow
                    </h3>
                    <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Native mobile experience for capturing business card data on-the-go.
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Key Features</h4>
                        <ul className="space-y-2 text-sm" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          <li>• Camera integration</li>
                          <li>• Real-time card detection</li>
                          <li>• Automatic data extraction</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Design Rationale</h4>
                        <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                          Mobile-first design for real-world scenarios. Users capture vendor data at conferences, meetings, and in the field.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <motion.div 
                    className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 cursor-pointer" 
                    style={{ boxShadow: '0 4px 20px rgba(43, 42, 44, 0.08)' }}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setIsMobileScanModalOpen(true)}
                  >
                    <ImageWithFallback
                      src={mobileScanImage}
                      alt="Mobile scanning flow"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Duplicate Detection */}
              <div>
                <span className="text-xs tracking-[0.2em] uppercase font-medium mb-4 block" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Screen 07
                </span>
                <h3 className="text-3xl leading-tight mb-6" style={{ color: '#2B2A2C' }}>
                  Duplicate Vendor Detection
                </h3>
                <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                  Proactive duplicate management to maintain clean, trustworthy data.
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Key Features</h4>
                    <ul className="space-y-2 text-sm" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      <li>• Automatic detection</li>
                      <li>• Clear comparison views</li>
                      <li>• Merge/keep actions</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium mb-2" style={{ color: '#2B2A2C' }}>Design Rationale</h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                      Duplicates are inevitable, but unmanaged duplicates erode trust. The system helps users make informed decisions without blocking progress.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Duplicate Reduction Chart */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Data Quality
                </h2>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-4xl leading-tight mb-8" style={{ color: '#2B2A2C' }}>
                  Duplicate vendors reduced by 81% over 6 months
                </h3>
                <p className="text-lg leading-relaxed mb-12" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                  The proactive duplicate detection system significantly improved data quality and user confidence 
                  in the accuracy of financial records.
                </p>

                <div className="p-8 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={duplicateReduction}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(43, 42, 44, 0.1)" />
                      <XAxis dataKey="month" stroke="rgba(43, 42, 44, 0.4)" />
                      <YAxis stroke="rgba(43, 42, 44, 0.4)" label={{ value: 'Duplicate Records', angle: -90, position: 'insideLeft' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '1px solid rgba(43, 42, 44, 0.1)',
                          borderRadius: '8px'
                        }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="duplicates" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        dot={{ fill: '#10b981', r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Impact & Results */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16 mb-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Impact & Results
                </h2>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-4xl leading-tight mb-8" style={{ color: '#2B2A2C' }}>
                  Measurable improvements across all key metrics
                </h3>
                <p className="text-lg leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.7)' }}>
                  The redesigned Name Entities experience delivered significant improvements in efficiency, accuracy, 
                  and user satisfaction across the organization.
                </p>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {keyMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="p-8 rounded-xl border"
                    style={{ 
                      backgroundColor: 'rgba(43, 42, 44, 0.02)',
                      borderColor: 'rgba(43, 42, 44, 0.1)'
                    }}
                  >
                    <Icon className="w-8 h-8 mb-6" style={{ color: metric.color, opacity: 0.6 }} />
                    <h4 className="text-5xl font-light mb-3" style={{ color: '#2B2A2C' }}>
                      {metric.value}
                    </h4>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      {metric.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Confidence Comparison */}
            <div className="p-12 rounded-xl" style={{ backgroundColor: 'rgba(43, 42, 44, 0.02)' }}>
              <h4 className="text-2xl mb-8 text-center" style={{ color: '#2B2A2C' }}>
                User Confidence in Data Accuracy
              </h4>
              <div className="grid md:grid-cols-2 gap-12 max-w-[600px] mx-auto">
                <div className="text-center">
                  <p className="text-sm tracking-[0.15em] uppercase font-medium mb-4" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>
                    Before
                  </p>
                  <p className="text-6xl font-light mb-2" style={{ color: '#ef4444' }}>42%</p>
                  <p className="text-sm" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                    Low confidence
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm tracking-[0.15em] uppercase font-medium mb-4" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>
                    After
                  </p>
                  <p className="text-6xl font-light mb-2" style={{ color: '#10b981' }}>91%</p>
                  <p className="text-sm" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                    High confidence
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Key Learnings */}
      <CaseStudySection>
        <section className="px-6 lg:px-16 mb-32">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-4">
                <h2 className="text-xs tracking-[0.2em] uppercase font-medium mb-6" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Key Learnings
                </h2>
              </div>
              <div className="lg:col-span-8">
                <h3 className="text-4xl leading-tight mb-16" style={{ color: '#2B2A2C' }}>
                  Insights that shaped the design approach
                </h3>
                <div className="space-y-12">
                  <div>
                    <div className="flex items-start gap-8 mb-6">
                      <span className="text-7xl font-light" style={{ color: 'rgba(43, 42, 44, 0.1)', lineHeight: 1 }}>01</span>
                      <h4 className="text-2xl leading-tight pt-4" style={{ color: '#2B2A2C' }}>
                        Internal tools deserve the same UX rigor as consumer products
                      </h4>
                    </div>
                    <p className="text-base leading-relaxed pl-28" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      The impact of well-designed internal tools compounds over time. Every hour saved, every error prevented, 
                      and every frustration eliminated multiplies across hundreds of users and thousands of tasks.
                    </p>
                  </div>
                  
                  <div className="border-t pt-12" style={{ borderColor: 'rgba(43, 42, 44, 0.06)' }}>
                    <div className="flex items-start gap-8 mb-6">
                      <span className="text-7xl font-light" style={{ color: 'rgba(43, 42, 44, 0.1)', lineHeight: 1 }}>02</span>
                      <h4 className="text-2xl leading-tight pt-4" style={{ color: '#2B2A2C' }}>
                        Designing for edge cases prevents larger system issues
                      </h4>
                    </div>
                    <p className="text-base leading-relaxed pl-28" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Proactively addressing scenarios like duplicate detection and historical data recovery built trust 
                      and prevented data integrity issues from compounding over time.
                    </p>
                  </div>
                  
                  <div className="border-t pt-12" style={{ borderColor: 'rgba(43, 42, 44, 0.06)' }}>
                    <div className="flex items-start gap-8 mb-6">
                      <span className="text-7xl font-light" style={{ color: 'rgba(43, 42, 44, 0.1)', lineHeight: 1 }}>03</span>
                      <h4 className="text-2xl leading-tight pt-4" style={{ color: '#2B2A2C' }}>
                        Speed and accuracy aren't mutually exclusive
                      </h4>
                    </div>
                    <p className="text-base leading-relaxed pl-28" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      Features like quick add via camera scanning and auto-extracted fields proved that you can 
                      dramatically reduce time while maintaining (and even improving) data accuracy through smart validation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CaseStudySection>

      {/* Next Project Footer */}
      <section className="border-t" style={{ borderColor: 'rgba(43, 42, 44, 0.1)' }}>
        <Link 
          to="/projects/ghlabs-robot"
          className="block group"
        >
          <div className="px-6 lg:px-16 py-24 transition-colors duration-500"
               style={{ backgroundColor: 'transparent' }}
               onMouseEnter={(e) => {
                 e.currentTarget.style.backgroundColor = 'rgba(43, 42, 44, 0.02)';
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.backgroundColor = 'transparent';
               }}
          >
            <div className="max-w-[1600px] mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase font-medium mb-4" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Next Project
                  </p>
                  <h3 className="text-[clamp(2rem,6vw,4rem)] leading-tight transition-transform duration-300 group-hover:translate-x-4" 
                      style={{ color: '#2B2A2C' }}>
                    GH Labs Robot
                  </h3>
                </div>
                <div className="text-6xl transition-transform duration-300 group-hover:translate-x-4" 
                     style={{ color: '#2B2A2C' }}>
                  →
                </div>
              </div>
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}