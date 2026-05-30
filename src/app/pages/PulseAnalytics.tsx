import { ProjectDetail } from '@/app/components/ProjectDetail';

export default function PulseAnalytics() {
  return (
    <ProjectDetail
      title="Pulse Analytics"
      category="Product Design"
      tags={['Data Visualization', 'Enterprise UX', 'SaaS']}
      description="An enterprise dashboard platform with focus on data storytelling and complex visualizations, transforming overwhelming data into actionable insights."
      challenge="Enterprise users were drowning in data but starving for insights. Existing analytics tools presented information in rigid, unintuitive formats that required extensive training. The platform needed to serve both technical analysts and executive stakeholders with vastly different needs."
      solution="We pioneered a 'progressive disclosure' approach to data visualization - starting with high-level insights and allowing users to drill down as needed. Custom visualization components make complex data relationships immediately understandable. A flexible dashboard builder lets teams create personalized views. The design system balances information density with breathing room, using color and typography strategically to guide attention."
      outcome="User testing showed 90% reduction in time-to-insight for common analytical tasks. Customer satisfaction scores increased by 58%. The platform became the primary analytics tool for Fortune 500 companies including several Fortune 50s. Won Red Dot Award for Interface Design."
      heroImage="https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2OTYyMjcwNnww&ixlib=rb-4.1.0&q=80&w=1080"
      images={[
        'https://images.unsplash.com/photo-1764526606987-c9b7b32fc185?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcHJvZHVjdCUyMGludGVyZmFjZXxlbnwxfHx8fDE3Njk1MzY1NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3Njk1MzY1NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3Njk1MzY1NDd8MA&ixlib=rb-4.1.0&q=80&w=1080'
      ]}
      nextProject={{
        title: 'Typeface Quarterly',
        slug: 'typeface-quarterly'
      }}
    />
  );
}