import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Cell } from 'recharts';
import { PasswordProtected } from '@/app/components/PasswordProtected';
import heroImage from 'figma:asset/8f8d81c66643f2984d5a1b7706169c8bb7edb5e0.png';
import categoryIconsImage from 'figma:asset/1072703f516b61b311f2c2b01dd0c4bff7aa5c44.png';
import brandColorsImage from 'figma:asset/256360e87ac39c3401fd0c438897e0ff8dff4f90.png';
import elevationLayersImage from 'figma:asset/130c03cb2516477712e4121d91dd1ee70a4ba609.png';
import motionAtomsImage from 'figma:asset/bd1b9c83b611508d4b790e8376bbcf804fbd4e0b.png';
import radiusImage from 'figma:asset/bdd0618a0ee487874330a46ec44d2c5386c5d26e.png';
import spaceComponentsImage from 'figma:asset/c4ea437aa26bf78ff9014856139d154d024c57a1.png';
import typographySpecsImage from 'figma:asset/a0ea7a87f24ff587e9aa2c7c9f2181a42a56433a.png';
import buttonSpecsImage from 'figma:asset/41a817dfba86ab71928c776353363a71cb43319e.png';
import checkboxImage from 'figma:asset/ffcf042dd6c6446c63d7fe060d7d6c50df06abcd.png';
import stepperImage from 'figma:asset/5bb46bd5ae0dfd60547a41f65dc0f93fc54e3aa5.png';
import accessibilityImage from 'figma:asset/c7bb35ef66ac0bbf44e73f28d4e8f087f609f83f.png';
import switchesImage from 'figma:asset/a3b5d7834879ddbcabdc7dcb52ff704280646c09.png';
import pillsImage from 'figma:asset/d34718199d6f1fa30a65f3f1bcc025b4518899a0.png';
import { ProjectDetail } from '@/app/components/ProjectDetail';
import Group4 from '@/imports/Group4';
import Group4718349 from '@/imports/Group4-71-8349';
import Group1000001854 from '@/imports/Group1000001854';

export default function PantryDesignSystem() {
  return (
    <PasswordProtected projectId="pantry-design-system" correctPassword="Insta20">
      <ProjectDetail
        title="Pantry Design System"
        category="Instacart"
        tags={['Design Systems', 'Visual Design', 'Component Library', 'Cross-Platform Design']}
        description="A comprehensive design system built to unify Instacart's product experience across web, iOS, and Android platforms, ensuring consistency, accessibility, and scalability for millions of users."
        overview="The Pantry Design System (IDS Pantry) represents Instacart's evolution toward a unified, platform-agnostic design language. As Lead UI Designer, I collaborated with the design systems team to create foundational components, patterns, and guidelines that serve multiple platforms and product teams. This system enables faster development cycles, ensures consistent user experiences across web, iOS, and Android, and provides a scalable foundation for Instacart's product evolution."
        heroImage={heroImage}
        role={[
          ['Lead UI Designer'],
          ['Brand Color System'],
          ['Category Icon Library'],
          ['Motion Design Standards'],
          ['Component Design']
        ]}
      />

      {/* Brand Colors */}
      <section className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Brand Colors
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                A comprehensive color system designed to emphasize specific aspects of the Instacart brand. 
                The system supports multiple brand variations including Primary, Secondary, Tertiary, 
                Instacart+, Instacart Business, and the Instacart Brand palette.
              </p>
            </div>
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={brandColorsImage} 
                alt="Brand Colors System" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Icons */}
      <section className="px-6 lg:px-16 py-24" style={{ backgroundColor: '#003D29' }}>
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6 text-white">
                Icons
              </h2>
              <p className="leading-relaxed max-w-3xl text-white/80" style={{ fontSize: '14px' }}>
                A comprehensive icon library designed with consistency and clarity in mind. The system includes 
                directional icons, navigation elements, and functional symbols that maintain visual harmony 
                across all Instacart touchpoints.
              </p>
            </div>
            <div className="bg-white rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={categoryIconsImage} 
                alt="Icon System" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Elevation System */}
      <section className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Elevation
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70 mb-12" style={{ fontSize: '14px' }}>
                Platform-specific elevation systems for iOS, Android, and Desktop. The strategic application 
                of shadows makes it easier for users to identify emphasized components, providing clear visual 
                hierarchy across all surfaces.
              </p>
            </div>
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden mb-8">
              <ImageWithFallback 
                src={elevationLayersImage} 
                alt="UI Layers and Native OS Layer" 
                className="w-full h-auto"
              />
            </div>
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden">
              <Group4718349 />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Motion Standards */}
      <section className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Motion Standards
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                Comprehensive motion design guidelines defining how interface elements should move across 
                all Instacart products. The motion atoms establish foundational styles (Smooth, Elevated, Bounce) 
                that reinforce consistent and engaging user experiences across iOS devices.
              </p>
            </div>
            
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden mb-8">
              <ImageWithFallback 
                src={motionAtomsImage} 
                alt="Motion Atoms for iOS" 
                className="w-full h-auto"
              />
            </div>
            
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden">
              <Group1000001854 />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Radius System */}
      <section className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Radius
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                A consistent corner radius system based on the 4px grid, creating a welcoming aesthetic 
                while maintaining visual consistency. The system defines edge-to-edge, full-width, 
                small-width, and full-radius component patterns.
              </p>
            </div>
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={radiusImage} 
                alt="Radius System" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Space and Scale */}
      <section className="px-6 lg:px-16 py-24" style={{ backgroundColor: '#FAF1E5' }}>
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Space and Scale
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                Built on a common 4px/pt/dp base, our spacing system provides flexibility with padding 
                and margins while maintaining consistency across all components. Strict adoption ensures 
                a pleasing aesthetic consistency throughout the product.
              </p>
            </div>
            <div className="bg-white rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={spaceComponentsImage} 
                alt="Space and Scale Components" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Typography */}
      <section className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Typography
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                Complete type styles and specifications showing titles, subtitles, body text, links, labels, 
                headlines, and display sizes with the Instacart Sans typeface. The system ensures readability 
                and visual hierarchy across all platforms.
              </p>
            </div>
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={typographySpecsImage} 
                alt="Typography Styles & Specifications" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Button */}
      <section className="px-6 lg:px-16 py-24" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Button
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                Complete button system including six shared states (Default Unselected, Default Selected, 
                Disabled Unselected & Selected) plus web & mobile specific states. Usage across iOS and Android platforms.
              </p>
            </div>
            <div className="bg-white rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={buttonSpecsImage} 
                alt="Button System" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Checkbox */}
      <section className="px-6 lg:px-16 py-24" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Checkbox
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                Complete checkbox system including six shared states (Default Unselected, Default Selected, 
                Disabled Unselected & Selected) plus web & mobile specific states. Usage across iOS and Android platforms.
              </p>
            </div>
            <div className="bg-white rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={checkboxImage} 
                alt="Checkbox System" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stepper */}
      <section className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Stepper
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                The Stepper component is the main way customers add products to their cart. There are two versions 
                of the stepper: one for quickly adding products while browsing, and the other as the main CTA of a 
                product page. Instacart Design currently has a patent pending for the Stepper component.
              </p>
            </div>
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={stepperImage} 
                alt="Stepper Component" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Switches */}
      <section className="px-6 lg:px-16 py-24" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Switches
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                Toggle switches allow users to enable or disable settings. The component includes comprehensive 
                documentation for usage, accessibility, motion, and specifications across iOS, Android, and Web platforms.
              </p>
            </div>
            <div className="bg-white rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={switchesImage} 
                alt="Switches Component" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pills */}
      <section className="px-6 lg:px-16 py-24 bg-white">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Pills
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70" style={{ fontSize: '14px' }}>
                Pills are interactive elements that allow users to input, filter, or label information. 
                The system includes comprehensive documentation for usage, animation states, refresh flows, and real-world examples in Search and Storefront contexts.
              </p>
            </div>
            <div className="bg-[#F8F9FA] rounded-sm overflow-hidden">
              <ImageWithFallback 
                src={pillsImage} 
                alt="Pills Component Documentation" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Accessibility */}
      <section className="px-6 lg:px-16 py-24" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-12">
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Accessibility Experience (AX) Metrics
              </h2>
              <p className="leading-relaxed max-w-3xl text-black/70 mb-12" style={{ fontSize: '14px' }}>
                Comprehensive accessibility metrics demonstrating our commitment to inclusive design. 
                Our design system achieves WCAG 2.1 AA compliance across all components and platforms, 
                ensuring that Instacart's products are accessible to users of all abilities.
              </p>
            </div>

            {/* Accessibility Coverage Radar Chart */}
            <div className="bg-white rounded-sm p-12 mb-8">
              <h3 className="text-xl tracking-tight mb-8 text-center" style={{ color: '#2B2A2C' }}>
                Accessibility Coverage by Category
              </h3>
              <ResponsiveContainer width="100%" height={500}>
                <RadarChart data={[
                  { category: 'Keyboard Navigation', coverage: 100 },
                  { category: 'Screen Reader Support', coverage: 98 },
                  { category: 'Color Contrast', coverage: 100 },
                  { category: 'Focus Indicators', coverage: 100 },
                  { category: 'Touch Target Size', coverage: 95 },
                  { category: 'Motion Control', coverage: 92 }
                ]}>
                  <PolarGrid stroke="#2B2A2C" strokeOpacity={0.1} />
                  <PolarAngleAxis 
                    dataKey="category" 
                    tick={{ fill: '#2B2A2C', fontSize: 12 }}
                    stroke="#2B2A2C"
                    strokeOpacity={0.2}
                  />
                  <PolarRadiusAxis 
                    angle={90} 
                    domain={[0, 100]} 
                    tick={{ fill: '#2B2A2C', fontSize: 11 }}
                    stroke="#2B2A2C"
                    strokeOpacity={0.2}
                  />
                  <Radar 
                    name="Coverage %" 
                    dataKey="coverage" 
                    stroke="#2B2A2C" 
                    fill="#435670" 
                    fillOpacity={0.6}
                    strokeWidth={2}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid rgba(43, 42, 44, 0.1)',
                      borderRadius: '2px',
                      fontSize: '12px'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* WCAG Compliance by Component */}
            <div className="bg-white rounded-sm p-12">
              <h3 className="text-xl tracking-tight mb-8 text-center" style={{ color: '#2B2A2C' }}>
                WCAG 2.1 AA Compliance by Component
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={[
                  { component: 'Button', aa: 100, aaa: 85 },
                  { component: 'Checkbox', aa: 100, aaa: 90 },
                  { component: 'Switch', aa: 100, aaa: 88 },
                  { component: 'Stepper', aa: 100, aaa: 82 },
                  { component: 'Pills', aa: 98, aaa: 80 },
                  { component: 'Typography', aa: 100, aaa: 95 },
                  { component: 'Icons', aa: 100, aaa: 92 }
                ]} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2B2A2C" strokeOpacity={0.1} />
                  <XAxis 
                    dataKey="component" 
                    tick={{ fill: '#2B2A2C', fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    stroke="#2B2A2C"
                    strokeOpacity={0.2}
                  />
                  <YAxis 
                    tick={{ fill: '#2B2A2C', fontSize: 11 }}
                    domain={[0, 100]}
                    stroke="#2B2A2C"
                    strokeOpacity={0.2}
                    label={{ 
                      value: 'Compliance %', 
                      angle: -90, 
                      position: 'insideLeft',
                      style: { fill: '#2B2A2C', fontSize: 12 }
                    }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid rgba(43, 42, 44, 0.1)',
                      borderRadius: '2px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}
                    iconType="rect"
                  />
                  <Bar dataKey="aa" name="WCAG AA" fill="#2B2A2C" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="aaa" name="WCAG AAA" fill="#435670" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Platform-Specific Accessibility Scores */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                { platform: 'Web', score: 98, color: '#2B2A2C' },
                { platform: 'iOS', score: 96, color: '#435670' },
                { platform: 'Android', score: 97, color: '#627D98' }
              ].map((item, index) => (
                <motion.div
                  key={item.platform}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-sm p-8 border border-black/10"
                >
                  <div className="text-xs tracking-[0.2em] uppercase mb-4 font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    {item.platform}
                  </div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <div className="text-5xl tracking-tight" style={{ color: item.color }}>
                      {item.score}
                    </div>
                    <div className="text-2xl" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      %
                    </div>
                  </div>
                  <div className="text-xs" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                    Accessibility Score
                  </div>
                  <div className="mt-6 h-2 bg-black/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact */}
      <section className="px-6 lg:px-16 py-32 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #2B2A2C 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
        
        <div className="max-w-[1600px] mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            {/* Section header */}
            <div className="mb-20">
              <div className="flex items-baseline gap-4 mb-8">
                <div className="w-12 h-[1px]" style={{ backgroundColor: 'rgba(43, 42, 44, 0.2)' }} />
                <span className="text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Impact
                </span>
              </div>
              <h2 className="text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] tracking-[-0.03em]" style={{ color: '#2B2A2C' }}>
                Transforming Product Development at Scale
              </h2>
            </div>

            {/* Stats Grid */}
            <div className="grid lg:grid-cols-4 gap-8 mb-20">
              {[
                { metric: '3', label: 'Platforms Unified', description: 'Web, iOS & Android' },
                { metric: '50+', label: 'Components', description: 'Fully documented' },
                { metric: '15+', label: 'Product Teams', description: 'Using the system' },
                { metric: '40%', label: 'Faster Builds', description: 'Development time' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="border border-black/10 p-8 h-full transition-all duration-500 hover:border-black/20 hover:shadow-lg">
                    <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#2B2A2C] to-[#435670] transition-all duration-500 group-hover:w-full" />
                    <div className="text-6xl lg:text-7xl font-light tracking-tight mb-4" style={{ color: '#2B2A2C' }}>
                      {stat.metric}
                    </div>
                    <div className="text-sm tracking-[0.15em] uppercase mb-2 font-medium" style={{ color: '#2B2A2C' }}>
                      {stat.label}
                    </div>
                    <div className="text-xs tracking-wide" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>
                      {stat.description}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Impact narrative */}
            <div className="grid lg:grid-cols-12 gap-16">
              <motion.div 
                className="lg:col-span-7 space-y-6"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  The Pantry Design System has fundamentally transformed how Instacart builds products, 
                  enabling cross-functional teams to move faster while maintaining the highest quality 
                  standards. The system serves millions of users across web, iOS, and Android platforms, 
                  ensuring a consistent and accessible experience at every touchpoint.
                </p>
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  By establishing comprehensive guidelines for colors, typography, motion, spacing, and 
                  component patterns, we've created a scalable foundation that adapts to each platform's 
                  unique characteristics while maintaining unwavering brand consistency. The system empowers 
                  designers and engineers to focus on solving user problems rather than reinventing interface patterns.
                </p>
              </motion.div>

              <motion.div 
                className="lg:col-span-5"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="border-l-2 border-black/10 pl-8 space-y-6">
                  <div>
                    <h3 className="text-xs tracking-[0.2em] uppercase mb-3 font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                      Key Achievements
                    </h3>
                    <ul className="space-y-3">
                      {[
                        'Unified design language across all platforms',
                        'Reduced design-to-dev handoff time by 40%',
                        'Improved accessibility compliance to WCAG AA',
                        'Created patent-pending Stepper component',
                        'Established foundation for future scalability'
                      ].map((achievement, index) => (
                        <motion.li
                          key={index}
                          className="flex items-start gap-3 group"
                          whileHover={{ x: 4, transition: { duration: 0.2 } }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full mt-2 transition-all duration-300" 
                            style={{ backgroundColor: '#2B2A2C' }} 
                          />
                          <span className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                            {achievement}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Next Project */}
      <section className="py-32 px-6 lg:px-16 border-t border-black/5">
        <div className="max-w-[1600px] mx-auto">
          <Link to="/projects/analysis-query-creation" className="group">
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
              Analysis • Query Creation
            </h2>
          </Link>
        </div>
      </section>
    </PasswordProtected>
  );
}