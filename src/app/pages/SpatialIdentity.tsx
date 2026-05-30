import { ProjectDetail } from '@/app/components/ProjectDetail';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import heroImage from 'figma:asset/b4b95ec032ea35be0ceb4cde653fee5379c47abc.png';
import processImage from 'figma:asset/31b2d89e9003e970292611abd2aeff59a36f3c29.png';
import ideateImage1 from 'figma:asset/c827a77f35f72c96bd41c14debc9e3dc392aafbd.png';
import ideateImage2 from 'figma:asset/355ceacd1b7e1647807776db4c2c9c4fe7344e18.png';
import ideateImage3 from 'figma:asset/43081264c33ffce6da4eac18f1fbed763809ba3a.png';
import ideateImage4 from 'figma:asset/34ea8fcce943bb1164c05d6dfa5d6fe45f74a419.png';
import ideateImage5 from 'figma:asset/45d81e29c9f5f5c786228f3bdb66c4153c060d19.png';
import ideateImage6 from 'figma:asset/a365106fc4bc56304b8d4133aefb148241abbd6b.png';
import wireframeImage from 'figma:asset/fa8fc08fcfcd59dc2c5fb19ed1097f22eb02bfcc.png';
import optionAImage1 from 'figma:asset/81a4f4dca3830352a2f9fa073848d8837009e871.png';
import optionAImage2 from 'figma:asset/427cb9bc230d06af79e69ce07e0ea50ea313bf7c.png';
import optionBImage1 from 'figma:asset/0dab380979839f241577ba3c922052bf5208afa6.png';
import optionBImage2 from 'figma:asset/e2a0ad38e3efda2cf43e9555048353be7f149bd4.png';
import reportImage1 from 'figma:asset/3680a052fe121cd442b2eabdf4e32ba4ba97c21c.png';
import reportImage2 from 'figma:asset/d37d7a6eea5962b71fe50f153c47dd492bd53146.png';
import reportImage3 from 'figma:asset/2e0a128112544c48fdd7913ce44a35f2f78c4238.png';
import reportImage4 from 'figma:asset/ce69cd110ff5284d1dab7c0b48d11d9b1627de3b.png';
import reportImage5 from 'figma:asset/568bc17f65e166902cceefc9a509befdbfa27914.png';
import reportImage6 from 'figma:asset/a8db200bb11786730e32734d544a3d25ff2c67a8.png';
import resultsImage from 'figma:asset/61357ec30ce957cecc84bfe24f32ac21b16ba4d5.png';
import resultsImage2 from 'figma:asset/6036c8b6251c60a7d7acda9ef5f9e53aa29fd837.png';
import resultsImage3 from 'figma:asset/6ee49fbd07b2e2b91fb5d6330d3fc7e2d4d3d322.png';
import resultsImage4 from 'figma:asset/83d02e78687bc464451cac1f290b061ebfa3fdd2.png';
import resultsImage5 from 'figma:asset/83bfd33ad3483f798fff93085b64b7981db558b8.png';
import resultsImage6 from 'figma:asset/da646db5ab2644deb198f210761cc4f1ada1e0d9.png';

export default function SpatialIdentity() {
  return (
    <>
      <ProjectDetail
        title="Clear Cohort Reports Redesign"
        category="HEALTH•NEXUS (Purple Lab)"
        tags={['UX Research', 'UI Design', 'Healthcare Analytics', 'Data Visualization']}
        description="A comprehensive redesign of the Clear Cohort reporting feature for PurpleLab's HealthNexus® platform, transforming how healthcare organizations analyze and compare patient data to drive better outcomes and business growth."
        overview="PurpleLab's HealthNexus® is a cloud-based real-world data (RWD) and healthcare analytics platform that helps organizations turn complex healthcare data into actionable insights. It connects and harmonizes billions of de-identified patient, provider, and payer records from sources such as claims, lab results, EHRs, and social determinants of health (SDOH). Using a proprietary Common Data Model (CDM) and a library of clinically validated concepts, HealthNexus enables users to analyze markets, track outcomes, and support evidence generation — all through a secure, HIPAA-compliant, no-code interface or API-based integration."
        role={[
          'Lead UX Designer',
          'Research',
          'UX Methodologies',
          'UI Design',
          'Testing & Iterations',
          'Dev Handoff'
        ]}
        challenge="The existing Clear Cohort report allowed users to create patient pools and filter specific information, but it no longer met evolving user needs. Based on interviews with 60 users, there was strong demand for the ability to compare two groups or cohorts within a single report, better data visualization, and more comprehensive high-level insights. The current report fell short in providing immediate, digestible information that supports deeper analysis. Additionally, the platform lacked design consistency and an intuitive information architecture."
        goal="Redesign the feature in a way that meets the current needs of users and addresses the requirements they want and feel are missing from the product. The goal is to make the feature more marketable and increase its sales, as it is a paid feature."
        processImage={processImage}
        empathizeData={{
          objectives: [
            'Determine how users currently use the platform to understand their flows.',
            'Determine whether there are further areas for improvement based on the current flow.',
            'Evaluate the information architecture and how it affects task performance.',
            'Determine why improvements are needed'
          ],
          questions: [
            'What\'s the most confusing part creating a report?',
            'In your perspective, what is the most important data in the report?',
            'How clear is the structure of the report\'s content to you?',
            'Do you feel that you find everything you need in the report creation and results?',
            'What would you add to the search groups and results?',
            'What value do you see in having two groups or search engines?',
            'Would you purchase this new feature if necessary?'
          ],
          users: [
            '30 Users to interview',
            '50% Users with partial knowledge of the feature',
            '50% Users with total knowledge of the feature'
          ]
        }}
        personasData={{
          title: 'User Personas',
          subtitle: 'Who are we designing for?',
          personas: [
            {
              name: 'Administrator',
              description: 'Someone who manages the system, creates reports, and oversees operations. They need comprehensive control over data and user management.'
            },
            {
              name: 'Analyst',
              description: 'Someone who analyzes data and creates insights. They need powerful visualization tools and the ability to compare cohorts effectively.'
            },
            {
              name: 'Executive',
              description: 'Someone who needs high-level overview and decision-making information. They require digestible, at-a-glance insights without diving into granular data.'
            }
          ]
        }}
        ideateImages={[
          ideateImage1,
          ideateImage2,
          ideateImage3,
          ideateImage4,
          ideateImage5,
          ideateImage6
        ]}
        wireframesData={{
          title: 'First LQ Wireframes',
          description: 'We are trying to implement two options for creating the report:',
          options: [
            {
              label: 'Option A:',
              text: 'The idea behind this option is to show users a familiar interface with simple adjustments that allow them to achieve their goal and create comparison groups between cohorts.',
              color: '#3B82F6',
              images: [optionAImage1, optionAImage2]
            },
            {
              label: 'Option B:',
              text: 'The whiteboard aims to innovate and completely transform the first step of report creation from the outset, in a more practical and intuitive way. Cards in the centre allow the user to decide what action to take and clearly see the divisions of the groups into cohorts.',
              color: '#F97316',
              images: [optionBImage1, optionBImage2]
            }
          ],
          image: wireframeImage
        }}
        reportCreationImages={[
          reportImage1,
          reportImage2,
          reportImage3,
          reportImage4,
          reportImage5,
          reportImage6
        ]}
        resultsImages={[
          resultsImage,
          resultsImage2,
          resultsImage3,
          resultsImage4,
          resultsImage5,
          resultsImage6
        ]}
        solution="We implemented a complete redesign following a rigorous design thinking process (Empathize, Define, Ideate, Prototype, Test). The solution introduced dual cohort comparison capabilities, an interactive funnel visualization system, improved information architecture, and a new design system for consistency. The new interface includes a guided walkthrough for new functionalities, compact and expanded card views for report steps, and multiple result visualization options including table and chart views. We conducted extensive user research with 30 participants (split between partial and full feature knowledge) to inform every design decision, from research objectives to final testing iterations."
        outcome="The redesigned feature successfully addressed all identified user pain points and research findings. Users can now create profile search groups, compare cohorts side-by-side with interactive visualizations, and access digestible high-level information through the new funnel system. The implementation of a comprehensive design system brought much-needed consistency to the platform. The enhanced marketability of this paid feature positioned it for increased sales, while the improved user experience drove higher engagement and satisfaction among healthcare analytics professionals."
        heroImage={heroImage}
      />

      {/* Usability Testing Results */}
      <section className="px-6 lg:px-16 py-24" style={{ backgroundColor: '#F8F9FA' }}>
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-16">
              <div className="flex items-baseline gap-4 mb-8">
                <div className="w-12 h-[1px]" style={{ backgroundColor: 'rgba(43, 42, 44, 0.2)' }} />
                <span className="text-xs tracking-[0.2em] uppercase font-medium" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                  Test
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl tracking-tight mb-6" style={{ color: '#2B2A2C' }}>
                Usability Testing Results
              </h2>
              <div className="max-w-3xl space-y-4">
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  After obtaining several rounds of feedback and iterating on it, the final usability test was 
                  conducted with users other than the initial ones to limit knowledge bias in the process and 
                  obtain a genuine surprise reaction.
                </p>
                <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                  At the end of the test, we send out CSAT and NPS surveys to obtain real metrics that generate 
                  results that are very close to reality.
                </p>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              {/* CSAT Results */}
              <div className="bg-white rounded-sm p-10">
                <h3 className="text-xl tracking-tight mb-8" style={{ color: '#2B2A2C' }}>
                  CSAT Results
                </h3>
                
                {/* Donut Chart */}
                <div className="mb-8">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Extremely Satisfied', value: 66.67, color: '#0F766E' },
                          { name: 'Quite Satisfied', value: 26.67, color: '#2563EB' },
                          { name: 'Concerned', value: 6.67, color: '#DC2626' }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {[
                          { name: 'Extremely Satisfied', value: 66.67, color: '#0F766E' },
                          { name: 'Quite Satisfied', value: 26.67, color: '#2563EB' },
                          { name: 'Concerned', value: 6.67, color: '#DC2626' }
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '1px solid rgba(43, 42, 44, 0.1)',
                          borderRadius: '2px',
                          fontSize: '12px'
                        }}
                        formatter={(value: number) => `${value.toFixed(2)}%`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* CSAT Details */}
                <div className="space-y-6">
                  <div className="border-l-2 pl-4" style={{ borderColor: '#0F766E' }}>
                    <div className="text-2xl font-light mb-2" style={{ color: '#0F766E' }}>66.67%</div>
                    <div className="text-xs tracking-wide mb-2" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      20 of 30 users felt <strong>Extremely Satisfied</strong> using the redesigned feature.
                    </div>
                  </div>

                  <div className="border-l-2 pl-4" style={{ borderColor: '#2563EB' }}>
                    <div className="text-2xl font-light mb-2" style={{ color: '#2563EB' }}>26.67%</div>
                    <div className="text-xs tracking-wide mb-2" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      8 of 30 users felt <strong>Quite Satisfied</strong> and pleasantly surprised using the redesigned feature.
                    </div>
                  </div>

                  <div className="border-l-2 pl-4" style={{ borderColor: '#DC2626' }}>
                    <div className="text-2xl font-light mb-2" style={{ color: '#DC2626' }}>6.67%</div>
                    <div className="text-xs tracking-wide mb-2" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      2 of 30 users were <strong>Concerned</strong> about the radical change, pointing out that the platform 
                      is not perfect and has many flaws, but somehow it works.
                    </div>
                  </div>
                </div>
              </div>

              {/* NPS Results */}
              <div className="bg-white rounded-sm p-10">
                <h3 className="text-xl tracking-tight mb-8" style={{ color: '#2B2A2C' }}>
                  NPS Results
                </h3>

                {/* Bar Chart for NPS Distribution */}
                <div className="mb-8">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart 
                      data={[
                        { score: '1', users: 0 },
                        { score: '2', users: 0 },
                        { score: '3', users: 0 },
                        { score: '4', users: 1 },
                        { score: '5', users: 1 },
                        { score: '6', users: 0 },
                        { score: '7', users: 1 },
                        { score: '8', users: 1 },
                        { score: '9', users: 3 },
                        { score: '10', users: 23 }
                      ]}
                      margin={{ top: 20, right: 10, left: 10, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#2B2A2C" strokeOpacity={0.1} />
                      <XAxis 
                        dataKey="score" 
                        tick={{ fill: '#2B2A2C', fontSize: 11 }}
                        stroke="#2B2A2C"
                        strokeOpacity={0.2}
                        label={{ 
                          value: 'Rating Score', 
                          position: 'insideBottom',
                          offset: -10,
                          style: { fill: '#2B2A2C', fontSize: 11 }
                        }}
                      />
                      <YAxis 
                        tick={{ fill: '#2B2A2C', fontSize: 11 }}
                        stroke="#2B2A2C"
                        strokeOpacity={0.2}
                        label={{ 
                          value: 'Number of Users', 
                          angle: -90, 
                          position: 'insideLeft',
                          style: { fill: '#2B2A2C', fontSize: 11 }
                        }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '1px solid rgba(43, 42, 44, 0.1)',
                          borderRadius: '2px',
                          fontSize: '12px'
                        }}
                        formatter={(value: number) => [`${value} users`, 'Count']}
                      />
                      <Bar dataKey="users" radius={[4, 4, 0, 0]}>
                        {[
                          { score: '1', users: 0 },
                          { score: '2', users: 0 },
                          { score: '3', users: 0 },
                          { score: '4', users: 1 },
                          { score: '5', users: 1 },
                          { score: '6', users: 0 },
                          { score: '7', users: 1 },
                          { score: '8', users: 1 },
                          { score: '9', users: 3 },
                          { score: '10', users: 23 }
                        ].map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={parseInt(entry.score) >= 9 ? '#0F766E' : parseInt(entry.score) >= 7 ? '#2563EB' : '#DC2626'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* NPS Score Summary */}
                <div className="space-y-4">
                  <div className="flex items-baseline gap-3">
                    <div className="text-5xl font-light" style={{ color: '#2B2A2C' }}>9.6</div>
                    <div className="text-sm" style={{ color: 'rgba(43, 42, 44, 0.5)' }}>/10</div>
                  </div>
                  <div className="text-xs tracking-[0.15em] uppercase" style={{ color: 'rgba(43, 42, 44, 0.4)' }}>
                    Average NPS Score
                  </div>
                  
                  <div className="pt-4 mt-4 border-t border-black/10">
                    <ul className="space-y-2 text-xs" style={{ color: 'rgba(43, 42, 44, 0.6)' }}>
                      <li className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#2B2A2C' }} />
                        <span><strong>23 of 30</strong> users rated the experience as <strong>10</strong></span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#435670' }} />
                        <span><strong>3 of 30</strong> users rated the experience as <strong>9</strong></span>
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#627D98' }} />
                        <span><strong>4 of 30</strong> users rated between <strong>4-8</strong></span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Conclusion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-sm p-10 border-l-4"
              style={{ borderColor: '#2B2A2C' }}
            >
              <p className="leading-relaxed text-black/70" style={{ fontSize: '14px' }}>
                <strong style={{ color: '#2B2A2C' }}>Overall,</strong> the results obtained were very positive, 
                and the vast majority of users stated that this would add significant value to the feature, making 
                it more desirable to potential customers. The high satisfaction rates and NPS scores validate the 
                redesign's effectiveness in improving user experience and meeting the evolving needs of healthcare 
                analytics professionals.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Next Project */}
      <section className="py-32 px-6 lg:px-16 border-t border-black/5">
        <div className="max-w-[1600px] mx-auto">
          <Link to="/projects/zenith-design-system" className="group">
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
              Zenith Design System
            </h2>
          </Link>
        </div>
      </section>
    </>
  );
}