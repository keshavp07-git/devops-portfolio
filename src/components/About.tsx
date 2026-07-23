import React from 'react';
import { motion } from 'framer-motion';
import { User, Target, Cloud, Server, Code, CheckCircle2 } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-apple-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            Passionate About Cloud Infrastructure & GitOps Automation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            A high-impact DevOps and Cloud Engineer dedicated to automating deployment pipelines, managing multi-cloud infrastructure, and maintaining production resilience.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Who I Am */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 rounded-3xl space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-apple-blue/10 text-apple-blue flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-apple-dark">Who I Am</h3>
            <p className="text-sm text-apple-gray leading-relaxed">
              {RESUME_DATA.aboutMe.whoIAm}
            </p>
            <div className="pt-2 text-xs text-apple-dark font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-apple-blue" />
              <span>Based in Lucknow, UP, India (Open to Relocation)</span>
            </div>
          </motion.div>

          {/* Career Objective */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 rounded-3xl space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-apple-dark">Career Objective</h3>
            <p className="text-sm text-apple-gray leading-relaxed">
              {RESUME_DATA.aboutMe.careerObjective}
            </p>
            <div className="pt-2 text-xs text-indigo-600 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              <span>Zero-downtime Continuous Deployment</span>
            </div>
          </motion.div>

          {/* DevOps & Cloud Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 rounded-3xl space-y-4 md:col-span-2 lg:col-span-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-600 flex items-center justify-center">
              <Cloud className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-apple-dark">Core Focus Areas</h3>
            <ul className="space-y-2">
              {RESUME_DATA.aboutMe.interests.map((interest, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-apple-gray flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-apple-blue mt-1.5 shrink-0" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* Roles Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 glass-panel p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-black/5"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-apple-dark">Targeted Roles</h4>
            <p className="text-sm text-apple-gray">{RESUME_DATA.aboutMe.goals}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['DevOps Engineer', 'Cloud Engineer', 'Platform Engineer', 'SRE', 'Backend Java Engineer'].map((role) => (
              <span
                key={role}
                className="px-3 py-1 rounded-full bg-white/90 border border-black/5 text-xs font-semibold text-apple-dark shadow-apple-sm"
              >
                {role}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
