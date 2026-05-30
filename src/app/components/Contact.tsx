import { motion } from 'motion/react';
import { Mail, Linkedin, Twitter, Github, ArrowUpRight, Phone } from 'lucide-react';
import { useInView } from '@/app/hooks/useInView';

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/harold-ram%C3%ADrez-c%C3%A1rdenas-b13b11144/', name: 'LinkedIn' },
];

export function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="contact" ref={ref} className="py-32 px-6 lg:px-16 border-t border-black/5 dark:border-white/10">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-baseline gap-4 mb-12">
              <div className="w-12 h-[1px] bg-[rgba(43,42,44,0.2)] dark:bg-white/30" />
              <span className="text-xs tracking-[0.2em] uppercase font-medium text-[rgba(43,42,44,0.4)] dark:text-white/60">
                Get in Touch
              </span>
            </div>
            
            <h2 className="text-[clamp(3rem,8vw,7rem)] leading-[0.9] tracking-[-0.04em] mb-16 text-[#2B2A2C] dark:text-[#f5f5f5]">
              Let's create
              <br />
              <span style={{ fontFamily: 'var(--font-serif)' }} className="italic font-light text-[#2B2A2C] dark:text-[#f5f5f5]">
                something
              </span>
              <br />
              together
            </h2>

            <motion.a
              href="mailto:haroldrdesign@gmail.com"
              className="group inline-flex items-baseline gap-4 text-2xl lg:text-3xl transition-colors text-[#2B2A2C] dark:text-[#f5f5f5] hover:text-[#435670] dark:hover:text-[#7a9bc4]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Mail className="w-6 h-6 mt-1" />
              <span className="border-b border-[rgba(43,42,44,0.2)] dark:border-white/30 transition-colors">
                haroldrdesign@gmail.com
              </span>
              <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>

            <motion.a
              href="tel:+573015372895"
              className="group inline-flex items-baseline gap-4 text-2xl lg:text-3xl transition-colors text-[#2B2A2C] dark:text-[#f5f5f5] hover:text-[#435670] dark:hover:text-[#7a9bc4] mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Phone className="w-6 h-6 mt-1" />
              <span className="border-b border-[rgba(43,42,44,0.2)] dark:border-white/30 transition-colors">
                +57 3015372895
              </span>
              <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-16"
          >
            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase mb-8 font-medium text-[rgba(43,42,44,0.4)] dark:text-white/60">
                Connect
              </h3>
              <div className="space-y-6">
                {socialLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="group flex items-center justify-between py-3 border-b border-[rgba(43,42,44,0.1)] dark:border-white/20 text-[#2B2A2C] dark:text-[#f5f5f5] hover:text-[#435670] dark:hover:text-[#7a9bc4] transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-4">
                      <link.icon className="w-5 h-5" />
                      <span className="text-lg">{link.name}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs tracking-[0.2em] uppercase text-black/40 dark:text-white/60 mb-6 font-medium">
                Currently
              </h3>
              <div className="text-lg leading-relaxed text-black/70 dark:text-white/80">
                Leading end-to-end projects to change users' lives
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-32 pt-12 border-t border-black/5 dark:border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8"
        >
          <div className="text-sm text-[rgba(43,42,44,0.4)] dark:text-white/60">
            © 2026 Harold Ramirez
          </div>
          <div className="text-xs tracking-[0.15em] uppercase font-medium text-[rgba(43,42,44,0.3)] dark:text-white/50">
            Designed & Developed with care
          </div>
        </motion.div>
      </div>
    </section>
  );
}