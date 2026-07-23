import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowRight, ShieldCheck, Server, Cloud, Cpu } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-cupertino">
      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-apple-blue/10 dark:bg-apple-darkBlue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-sky-400/10 dark:bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-apple-darkSurface/80 border border-black/5 dark:border-white/10 shadow-apple-sm backdrop-blur-md text-xs font-medium text-apple-dark dark:text-white"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{RESUME_DATA.availability}</span>
            <span className="text-apple-gray dark:text-apple-darkGray">•</span>
            <span className="text-apple-gray dark:text-apple-darkGray">{RESUME_DATA.location}</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-apple-dark dark:text-white">
              {RESUME_DATA.name}
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-gradient-apple tracking-tight">
              {RESUME_DATA.title}
            </p>
          </motion.div>

          {/* Subtitle / Intro */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray dark:text-apple-darkGray leading-relaxed max-w-2xl mx-auto"
          >
            {RESUME_DATA.summary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-4"
          >
            {/* Download Resume Button */}
            <a
              href="mailto:keshav.prajapati830@gmail.com?subject=Resume%20Request%20-%20Keshav%20Prajapati"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-apple-blue dark:bg-apple-darkBlue text-white font-medium text-sm hover:bg-apple-blueHover transition-all shadow-apple-md hover:scale-105 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>

            {/* GitHub */}
            <a
              href={RESUME_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/80 dark:bg-apple-darkSurface/80 border border-black/5 dark:border-white/10 text-apple-dark dark:text-white font-medium text-sm hover:bg-white dark:hover:bg-apple-darkSurface transition-all shadow-apple-sm hover:scale-105"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href={RESUME_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/80 dark:bg-apple-darkSurface/80 border border-black/5 dark:border-white/10 text-apple-dark dark:text-white font-medium text-sm hover:bg-white dark:hover:bg-apple-darkSurface transition-all shadow-apple-sm hover:scale-105"
            >
              <Linkedin className="w-4 h-4 text-[#0a66c2]" />
              <span>LinkedIn</span>
            </a>

            {/* Contact Me */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-apple-subtle dark:bg-apple-darkSubtle border border-black/5 dark:border-white/10 text-apple-dark dark:text-white font-medium text-sm hover:text-apple-blue dark:hover:text-apple-darkBlue transition-all hover:scale-105"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Quick Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-left"
          >
            <div className="glass-card p-5 rounded-2xl">
              <div className="flex items-center justify-between text-apple-blue dark:text-apple-darkBlue mb-2">
                <Server className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-wider text-apple-gray dark:text-apple-darkGray">Speedup</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-apple-dark dark:text-white">75%</p>
              <p className="text-xs text-apple-gray dark:text-apple-darkGray mt-1">Faster CI/CD Deployments (20 to 5m)</p>
            </div>

            <div className="glass-card p-5 rounded-2xl">
              <div className="flex items-center justify-between text-apple-blue dark:text-apple-darkBlue mb-2">
                <Cpu className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-wider text-apple-gray dark:text-apple-darkGray">K8s Pods</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-apple-dark dark:text-white">6+</p>
              <p className="text-xs text-apple-gray dark:text-apple-darkGray mt-1">Microservices Orchestrated on EKS</p>
            </div>

            <div className="glass-card p-5 rounded-2xl">
              <div className="flex items-center justify-between text-apple-blue dark:text-apple-darkBlue mb-2">
                <Cloud className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-wider text-apple-gray dark:text-apple-darkGray">IaC Code</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-apple-dark dark:text-white">100%</p>
              <p className="text-xs text-apple-gray dark:text-apple-darkGray mt-1">Reproducible Terraform Modules</p>
            </div>

            <div className="glass-card p-5 rounded-2xl">
              <div className="flex items-center justify-between text-apple-blue dark:text-apple-darkBlue mb-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-xs font-semibold uppercase tracking-wider text-apple-gray dark:text-apple-darkGray">DevSecOps</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-apple-dark dark:text-white">45%</p>
              <p className="text-xs text-apple-gray dark:text-apple-darkGray mt-1">Fewer Monthly Release Failures</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
