import { ProjectDetail } from '@/app/components/ProjectDetail';

export default function TypefaceQuarterly() {
  return (
    <ProjectDetail
      title="Typeface Quarterly"
      category="Editorial"
      tags={['Editorial Design', 'Web', 'Typography']}
      description="A digital publication exploring the intersection of typography and modern design, where the medium itself becomes part of the message through innovative type treatments."
      challenge="Typography-focused publications online often default to static imagery of type, losing the dynamic possibilities of the web medium. The challenge was to create an immersive platform that celebrates typography not just as subject matter but as an interactive, living medium."
      solution="Each issue features custom typefaces and experimental layouts that leverage web typography capabilities. Variable fonts adapt responsively to screen size and user preference. Interactive specimens let readers explore typefaces hands-on. Long-form articles use sophisticated typographic hierarchies with attention to reading rhythm and pacing. The technical infrastructure supports complex OpenType features and ensures flawless rendering across devices."
      outcome="Became required reading for type designers and design educators worldwide. Collaborations with foundries like Monotype and TypeTogether. Features in AIGA Eye on Design and It's Nice That. Community grew to 50,000+ subscribers with 75% monthly active readership."
      heroImage="https://images.unsplash.com/photo-1738003667850-a2fb736e31b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWduJTIwZWRpdG9yaWFsJTIwbGF5b3V0fGVufDF8fHx8MTc2OTYyMjcwNnww&ixlib=rb-4.1.0&q=80&w=1080"
      images={[
        'https://images.unsplash.com/photo-1762534960255-f2f79036040b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZGl0b3JpYWwlMjBsYXlvdXQlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3Njk2MTgzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwbGV0dGVycyUyMGRlc2lnbnxlbnwxfHx8fDE3Njk2MTgzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1499750310107-5fef28a66643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx0eXBvZ3JhcGh5JTIwbGV0dGVycyUyMGRlc2lnbnxlbnwxfHx8fDE3Njk2MTgzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080'
      ]}
      nextProject={{
        title: 'Clear Cohort Reports Redesign',
        slug: 'clear-cohort-reports-redesign'
      }}
    />
  );
}