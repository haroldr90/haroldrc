import { ProjectDetail } from '@/app/components/ProjectDetail';
import zenithHeroImage from 'figma:asset/4f731b86bc4e79148f75c8ce5a062c1af21b0c10.png';
import imgImage28 from 'figma:asset/dd0e9a3d13495d3bcbb4260c2653b6e8869dbb46.png';
import imgImage29 from 'figma:asset/c42bd6091bd3ed9ec7e2e342290cf23d2f6ab02d.png';
import imgImage30 from 'figma:asset/ecc834835763aabc102674f9234be99cf7c97efd.png';
import imgImage31 from 'figma:asset/cebbcd617199259f3923b930b3bb9345ea126955.png';
import imgImage32 from 'figma:asset/bd9bbe7d696e8d17a1db8cc0015f6cb3fef7b167.png';
import imgImage33 from 'figma:asset/bdb04234e4ad3099665ed84602b476a3b7121359.png';
import imgImage34 from 'figma:asset/86acfd6207b1e3f326d4a97973bf3bec728578e9.png';
import imgImage35 from 'figma:asset/9447f33196a10d4f58450986d4d47dc243e7dcb0.png';
import imgImage36 from 'figma:asset/8db91caf2ad4f6b14cca927597ff8bd28abdb777.png';
import imgImage37 from 'figma:asset/888ec53ce0972557fc6f90342435404bbe19ed71.png';
import imgImage38 from 'figma:asset/113122774d362987757fed433871b84f122165fe.png';
import imgImage39 from 'figma:asset/041d2d0b8dda8a68a70cb6b4f73a0c754be64145.png';
import imgImage40 from 'figma:asset/e38595bea65e520b462e626fff2cc9c7d69116d4.png';
import imgImage41 from 'figma:asset/4c10e82ee213f08b64eb6259267539d8547aebcc.png';
import imgImage42 from 'figma:asset/711fe9f8fc9e093be9dac4679e5b9a1529ec1df7.png';
import imgImage43 from 'figma:asset/174d8d399bbf28a2c2b9ae4ed67ae39ae5f564fa.png';
import imgImage44 from 'figma:asset/d72e3bf18b00b88acc5426d0b041e8bd509cb30f.png';
import imgImage45 from 'figma:asset/76801c4d9ba24e88518a4c515ee76098e9476748.png';
import imgImage46 from 'figma:asset/556af30e636ae521bf460a0127f8a7f2a7a7eb4d.png';
import imgImage47 from 'figma:asset/03e1e5b6341eb86032fb26757b617eba10675aa0.png';

export default function ZenithDesignSystem() {
  return (
    <ProjectDetail
      title="Zenith Design System"
      category="Health Nexus (Purple Lab)"
      tags={['Design Systems', 'Visual Design', 'Component Library']}
      description="Create a comprehensive design system that consolidates existing components and introduces new ones to support upcoming features and roadmap requirements. This system laid the foundation for the complete redesign of the Healthnexus platform, featuring new components, a refreshed UI, and improved user flows."
      overview="Create a comprehensive design system that consolidates existing components and introduces new ones to support upcoming features and roadmap requirements. This system laid the foundation for the complete redesign of the Healthnexus platform, featuring new components, a refreshed UI, and improved user flows."
      role={[
        ['Lead UX Designer'],
        ['UI Inventory'],
        ['UI Design'],
        ['Testing & Iterations'],
        ['Dev Handoff']
      ]}
      challenge="The need for a design system emerged due to major visual and functional inconsistencies across the platform. The lack of clear guidelines and the misuse of components led to fragmented experiences, unintuitive flows, and longer task completion times. As the product evolved and new features were added, these issues became more pronounced, impacting efficiency, scalability, and the overall perception of quality. As a result, many users abandoned key processes, and potential customers dropped off before completing purchases. This situation highlighted the urgent need for a robust design system to ensure consistency, enhance user experience, and streamline future development."
      heroImage={zenithHeroImage}
      platformIssuesImages={[imgImage28, imgImage29, imgImage30]}
      otherIssues={[
        'There are no hierarchies in primary, secondary, and tertiary actions.',
        'Information Architecture Issues across the whole platform.',
        'There is no definition of navigation; there are multiple layouts that do not follow any pattern.',
        'Outdated appearance does not adapt to small desktop screens',
        'Lack of many basic components and complex components that require new features.'
      ]}
      inventoryData={{
        priority1: {
          label: 'Priority No. 1 (CORE)',
          color: '#e84e4e',
          items: [
            { label: 'Typography', subitems: [] },
            { label: 'Color', subitems: [] },
            { label: 'Buttons', subitems: ['Primary', 'Secondary', 'Tertiary', 'Icon Button'] },
            { label: 'Form', subitems: ['Textfield', 'Text area', 'Dropdown', 'Search Input', 'Menu'] },
            { label: 'Icon System Library', subitems: ['x16', 'x24'] },
            { label: 'Tab System', subitems: [] }
          ]
        },
        priority2: {
          label: 'Priority No. 2',
          color: '#ff9655',
          items: [
            { label: 'Tags', subitems: [] },
            { label: 'Navigation', subitems: ['Main Navigation Bar', 'Bottom Navigation'] },
            { label: 'Cards', subitems: [] },
            { label: 'Tooltips', subitems: [] },
            { label: 'Avatars', subitems: [] },
            { label: 'Page Header', subitems: [] },
            { label: 'Progress Bar', subitems: [] },
            { label: 'Side Panel', subitems: [] },
            { label: 'Spinner and Loader', subitems: [] },
            { label: 'Progress Indicators', subitems: [] },
            { label: 'Tables', subitems: [] }
          ]
        },
        priority3: {
          label: 'Priority No. 3',
          color: '#ffde65',
          items: [
            { label: 'Containers', subitems: [] },
            { label: 'Grid System', subitems: [] },
            { label: 'Spacing', subitems: [] },
            { label: 'Elevation', subitems: [] }
          ]
        }
      }}
      componentImages={[
        imgImage31,
        imgImage32,
        imgImage33,
        imgImage34,
        imgImage35,
        imgImage36,
        imgImage37,
        imgImage38,
        imgImage45,
        imgImage39
      ]}
      realScreensSections={[
        {
          title: 'Clear Cohort V2',
          images: [imgImage40, imgImage42, imgImage41, imgImage43]
        },
        {
          title: 'Audience Builder',
          images: [imgImage44, imgImage46, imgImage47]
        }
      ]}
      closingText="These, among others, are the new visualisation of the platform that the design system helped to shape and improve in terms of consistency, usability and accessibility, providing a greater understanding of flows based on actions and design patterns implemented. Similarly, the ZDS is designed to be a tool that focuses on the platform's learning curve with regard to new functionalities due to the flexibility of its components."
      nextProject={{
        title: 'Pantry Design System',
        slug: 'pantry-design-system'
      }}
    />
  );
}