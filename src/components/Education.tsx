import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen, CheckCircle2 } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Education: React.FC = () => {
  const edu = RESUME_DATA.education[0];

  return (
    <section id="education" className="py-24 bg-apple-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Qualifications</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            Education & Foundation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            Strong theoretical foundation in computer science fundamentals, OS internals, networking protocols, and database management systems.
          </motion.p>
        </div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto glass-card p-8 sm:p-10 rounded-3xl space-y-6 text-left border border-black/5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/5 pb-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-apple-blue uppercase tracking-wider">
                Undergraduate Degree
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-apple-dark">
                {edu.degree}
              </h3>
              <p className="text-base font-semibold text-apple-gray">
                {edu.institution}
              </p>
            </div>
            <div className="space-y-1 text-left sm:text-right">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold">
                <Calendar className="w-3.5 h-3.5" />
                {edu.duration}
              </span>
              <p className="text-xs text-apple-gray flex items-center sm:justify-end gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5" />
                {edu.location}
              </p>
            </div>
          </div>

          {/* Coursework Pills */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-apple-gray uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-apple-blue" />
              <span>Core Relevant Coursework</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {edu.coursework.map((course, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-apple-bg border border-black/5 flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-apple-blue shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-apple-dark">{course}</span>
                </div>
              ))}
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
