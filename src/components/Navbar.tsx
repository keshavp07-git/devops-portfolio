import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Terminal, Sun, Moon } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Resume', href: '#resume' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Initial theme sync
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3 shadow-apple-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Personal Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-apple-dark dark:text-white font-semibold text-lg hover:text-apple-blue dark:hover:text-apple-darkBlue transition-colors group"
          >
            <div className="w-8 h-8 rounded-xl bg-apple-blue/10 dark:bg-apple-darkBlue/20 flex items-center justify-center text-apple-blue dark:text-apple-darkBlue group-hover:bg-apple-blue dark:group-hover:bg-apple-darkBlue group-hover:text-white transition-all">
              <Terminal className="w-4 h-4" />
            </div>
            <span className="tracking-tight">Keshav Prajapati</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/60 dark:bg-apple-darkSurface/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-black/5 dark:border-white/10 shadow-apple-sm">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="px-3 py-1.5 text-xs font-medium text-apple-dark/80 dark:text-white/80 hover:text-apple-blue dark:hover:text-apple-darkBlue hover:bg-white/80 dark:hover:bg-white/10 rounded-full transition-all"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Theme Switcher & Social Quick Links */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 text-apple-gray dark:text-apple-darkGray hover:text-apple-dark dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/10 rounded-full transition-all border border-transparent hover:border-black/5 dark:hover:border-white/10"
              aria-label="Toggle theme"
              title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-apple-dark" />}
            </button>

            <a
              href="https://github.com/keshavp07-git"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-apple-gray dark:text-apple-darkGray hover:text-apple-dark dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/10 rounded-full transition-all border border-transparent hover:border-black/5 dark:hover:border-white/10"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/keshav-prajapati-912bab168"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-apple-gray dark:text-apple-darkGray hover:text-apple-blue dark:hover:text-apple-darkBlue hover:bg-white/80 dark:hover:bg-white/10 rounded-full transition-all border border-transparent hover:border-black/5 dark:hover:border-white/10"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:keshav.prajapati830@gmail.com"
              className="ml-1 px-3.5 py-1.5 text-xs font-medium bg-apple-blue dark:bg-apple-darkBlue text-white rounded-full hover:bg-apple-blueHover transition-all shadow-apple-sm"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu & Theme Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-apple-dark dark:text-white hover:bg-white/80 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-apple-dark dark:text-white hover:bg-white/80 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel mt-2 mx-4 p-4 rounded-2xl shadow-apple-lg border border-black/5 dark:border-white/10 flex flex-col gap-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 text-sm font-medium text-apple-dark dark:text-white hover:text-apple-blue dark:hover:text-apple-darkBlue hover:bg-white/80 dark:hover:bg-white/10 rounded-xl transition-all"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-3 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/keshavp07-git"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-apple-dark dark:text-white hover:text-apple-blue"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/keshav-prajapati-912bab168"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-apple-dark dark:text-white hover:text-apple-blue"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <a
              href="mailto:keshav.prajapati830@gmail.com"
              className="px-4 py-2 text-xs font-medium bg-apple-blue dark:bg-apple-darkBlue text-white rounded-full"
            >
              keshav.prajapati830@gmail.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
