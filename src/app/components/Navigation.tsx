import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useDarkMode } from '@/app/contexts/DarkModeContext';
import Logo from '@/imports/Logo-1-148';

function BogotaClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const bogotaTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Bogota',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
      setTime(bogotaTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-[11px] tracking-[0.15em] uppercase font-medium text-black/40 dark:text-white/40 transition-colors">
      <span>{time}</span>
      <span className="ml-2 text-[10px] tracking-[0.2em]">BOG</span>
    </div>
  );
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (!isHome) {
      // Navigate to home first, then scroll
      window.location.href = `/#${id}`;
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/50 dark:bg-[#1a1a1a]/50 backdrop-blur-xl border-b border-white/20 dark:border-white/10' 
            : 'bg-white/50 dark:bg-[#1a1a1a]/50 backdrop-blur-xl'
        }`}
        style={{
          boxShadow: scrolled ? '0 4px 24px rgba(0, 0, 0, 0.05)' : 'none'
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-16 py-2">
          <div className="flex items-center justify-between relative">
            <Link
              to="/"
              className="hover:opacity-60 transition-opacity w-10 h-10"
              aria-label="Home"
            >
              <Logo />
            </Link>
            
            {/* Bogota Clock - Centered */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <BogotaClock />
            </div>
            
            <div className="hidden md:flex items-center gap-12">
              {['Work', 'Services', 'About', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-[12px] tracking-[0.15em] uppercase transition-colors relative group text-[#2B2A2C] dark:text-[#f5f5f5] hover:text-[#435670] dark:hover:text-[#7a9bc4]"
                >
                  {item}
                  <span 
                    className="absolute -bottom-1 left-0 w-0 h-[1px] group-hover:w-full transition-all duration-300 bg-[#435670] dark:bg-[#7a9bc4]"
                  />
                </button>
              ))}
              
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="md:hidden flex items-center gap-4">
              {/* Dark Mode Toggle - Mobile */}
              <button
                onClick={toggleDarkMode}
                className="w-9 h-9 flex items-center justify-center"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="w-10 h-10 flex items-center justify-center"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        className={`fixed inset-0 bg-white dark:bg-[#1a1a1a] z-40 md:hidden flex items-center justify-center transition-colors ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {['Work', 'Services', 'About', 'Contact'].map((item, i) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-4xl tracking-tight hover:opacity-60 transition-opacity dark:text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: i * 0.1 }}
            >
              {item}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </>
  );
}