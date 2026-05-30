import { ProjectDetail } from '@/app/components/ProjectDetail';

export default function AbstractNarratives() {
  return (
    <ProjectDetail
      title="Abstract Narratives"
      category="Editorial"
      tags={['Art Direction', 'Typography', 'Interactive']}
      description="An editorial platform celebrating contemporary design through experimental layouts and immersive storytelling, pushing the boundaries of digital publishing."
      challenge="Traditional editorial platforms often sacrifice design quality for content management ease. The challenge was to create a platform that empowers editors and designers to craft visually stunning stories without compromising on usability or performance."
      solution="We developed a modular content system that treats each article as a unique canvas. Custom typography treatments, dynamic layouts that respond to content, and carefully orchestrated animations create an immersive reading experience. The editorial team has complete creative control through an intuitive visual editor."
      outcome="The platform has become a destination for design enthusiasts, with average time-on-page increasing by 180% and social sharing up 220%. Featured in Awwwards and CSS Design Awards for innovative web typography and layout."
      heroImage="https://images.unsplash.com/photo-1731317734784-49e5ac232322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdlb21ldHJpYyUyMGFydCUyMHNoYXBlc3xlbnwxfHx8fDE3Njk2MjI3MDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
      images={[
        'https://images.unsplash.com/photo-1641936954035-12774449e5fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG1pbmltYWwlMjBhcnQlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3Njk2MTgzOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyN3x8YWJzdHJhY3QlMjBtaW5pbWFsJTIwYXJ0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY5NjE4Mzk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1557672172-298e090bd0f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwc2hhcGVzfGVufDF8fHx8MTc2OTYxODM5OHww&ixlib=rb-4.1.0&q=80&w=1080'
      ]}
      nextProject={{
        title: 'Monogram Collection',
        slug: 'monogram-collection'
      }}
    />
  );
}