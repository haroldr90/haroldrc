import { ProjectDetail } from '@/app/components/ProjectDetail';

export default function GHLabsRobot() {
  return (
    <ProjectDetail
      title="GH Labs Robot"
      category="GH Labs Experiment Robot"
      tags={['Product Design', 'Robotics', 'Lab Technology']}
      description="Advanced robotics interface for laboratory automation and experimental procedures in GH Labs environment."
      challenge="Laboratory researchers needed to control complex robotic systems for experiments, but existing interfaces were unintuitive and required extensive training. The challenge was to create an interface that made sophisticated robotic operations accessible while maintaining precision and safety."
      solution="We designed a progressive interface that abstracts complexity through visual programming and real-time feedback. The system uses spatial awareness to guide users through procedures, with clear visual indicators for robot positioning and movement. A modular approach lets researchers build custom workflows by combining pre-validated operation blocks."
      outcome="Training time reduced by 75%. Experiment setup time decreased by 60%. The interface enabled non-robotics specialists to confidently operate advanced laboratory automation, dramatically expanding the potential user base for GH Labs robotic systems."
      heroImage="https://images.unsplash.com/photo-1667123113124-0980f3214baa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdGljJTIwYXJtJTIwbGFib3JhdG9yeSUyMGF1dG9tYXRpb258ZW58MXx8fHwxNzcwMjE5MzY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
      images={[
        'https://images.unsplash.com/photo-1723738455293-2d9ac45cc1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJvcmF0b3J5JTIwcm9ib3QlMjBpbnRlcmZhY2UlMjBzY3JlZW58ZW58MXx8fHwxNzcwMjE5MzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1591833255191-c42cf1b749f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbnRpZmljJTIwcm9ib3QlMjBjb250cm9sJTIwcGFuZWx8ZW58MXx8fHwxNzcwMjE5MzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1715322350396-497487151d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbWF0ZWQlMjBsYWJvcmF0b3J5JTIwZXF1aXBtZW50fGVufDF8fHx8MTc3MDIxOTM3MHww&ixlib=rb-4.1.0&q=80&w=1080'
      ]}
      nextProject={{
        title: 'Clear Cohort Reports Redesign',
        slug: 'clear-cohort-reports-redesign'
      }}
    />
  );
}
