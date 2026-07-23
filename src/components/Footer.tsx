import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-black/5 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Row: Brand & Quick Links & Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-apple-blue/10 flex items-center justify-center text-apple-blue">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-apple-dark">{RESUME_DATA.name}</h4>
              <p className="text-xs text-apple-gray">{RESUME_DATA.title}</p>
            </div>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-apple-gray">
            <a href="#home" className="hover:text-apple-blue transition-colors">Home</a>
            <a href="#about" className="hover:text-apple-blue transition-colors">About</a>
            <a href="#skills" className="hover:text-apple-blue transition-colors">Skills</a>
            <a href="#projects" className="hover:text-apple-blue transition-colors">Projects</a>
            <a href="#architecture" className="hover:text-apple-blue transition-colors">Architecture</a>
            <a href="#resume" className="hover:text-apple-blue transition-colors">Resume</a>
            <a href="#education" className="hover:text-apple-blue transition-colors">Education</a>
            <a href="#certifications" className="hover:text-apple-blue transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-apple-blue transition-colors">Contact</a>
          </div>

          {/* Social Icons & Back To Top */}
          <div className="flex items-center gap-3">
            <a
              href={RESUME_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-apple-bg text-apple-dark hover:bg-apple-blue hover:text-white transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={RESUME_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-apple-bg text-apple-dark hover:bg-[#0a66c2] hover:text-white transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${RESUME_DATA.email}`}
              className="p-2.5 rounded-full bg-apple-bg text-apple-dark hover:bg-apple-blue hover:text-white transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="ml-2 p-2.5 rounded-full bg-apple-blue/10 text-apple-blue hover:bg-apple-blue hover:text-white transition-all"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-apple-gray">
          <p>© {new Date().getFullYear()} Keshav Prajapati. Built with Apple Cupertino Design & Astro SSG.</p>
          <p>Designed for DevOps, Cloud, Platform, SRE & Backend Engineering Roles.</p>
        </div>

      </div>
    </footer>
  );
};
