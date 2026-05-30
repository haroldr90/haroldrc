import { ProjectDetail } from '@/app/components/ProjectDetail';

export default function MonogramCollection() {
  return (
    <ProjectDetail
      title="Monogram Collection"
      category="Branding"
      tags={['Brand Identity', 'Packaging', 'Creative Direction']}
      description="A luxury fashion brand identity emphasizing craftsmanship and refined aesthetics, where every touchpoint communicates exclusivity and attention to detail."
      challenge="In an oversaturated luxury market, the brand needed to differentiate itself while honoring traditional craftsmanship values. The identity had to work seamlessly across physical packaging, retail environments, and digital channels without losing its premium feel."
      solution="We created a timeless monogram system rooted in classical typography but executed with contemporary precision. The color palette of deep charcoal and warm metallics conveys understated luxury. Custom packaging solutions use sustainable materials with exquisite finishing details. The digital presence maintains tactility through carefully crafted micro-interactions and rich texture."
      outcome="The rebrand elevated the collection to premium positioning, enabling a 35% price increase while improving sell-through rates. Featured in Vogue and Elle for exceptional packaging design. Retail partnerships expanded to include Bergdorf Goodman and Harrods."
      heroImage="https://images.unsplash.com/photo-1759563874678-844afcc582b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwbWluaW1hbCUyMGJyYW5kaW5nfGVufDF8fHx8MTc2OTYyMjcwNXww&ixlib=rb-4.1.0&q=80&w=1080"
      images={[
        'https://images.unsplash.com/photo-1616205255812-c07c8102cc02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc2OTU4MzM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWluaW1hbCUyMGx1eHVyeXxlbnwxfHx8fDE3Njk1ODMzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxmYXNoaW9uJTIwbWluaW1hbCUyMGx1eHVyeXxlbnwxfHx8fDE3Njk1ODMzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
      ]}
      nextProject={{
        title: 'Pulse Analytics',
        slug: 'pulse-analytics'
      }}
    />
  );
}