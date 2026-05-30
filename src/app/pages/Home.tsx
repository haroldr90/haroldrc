import { Navigation } from '@/app/components/Navigation';
import { Hero } from '@/app/components/Hero';
import { Projects } from '@/app/components/Projects';
import { Services } from '@/app/components/Services';
import { About } from '@/app/components/About';
import { Skills } from '@/app/components/Skills';
import { Contact } from '@/app/components/Contact';
import { BackgroundEffect } from '@/app/components/BackgroundEffect';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#1a1a1a] antialiased transition-colors duration-300">
      <BackgroundEffect />
      <Navigation />
      <Hero />
      <Projects />
      <Services />
      <About />
      <Skills />
      <Contact />
    </div>
  );
}