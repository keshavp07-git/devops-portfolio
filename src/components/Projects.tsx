import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Github, ExternalLink, ArrowRight, Layers, Workflow, ShieldCheck, Zap } from 'lucide-react';
import { RESUME_DATA, type Project } from '../data/resumeData';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-apple-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Engineering Projects</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            Production DevOps & Cloud Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            Extracted directly from resume. Click any project to inspect detailed system workflow, architecture diagrams, and GitHub source code.
          </motion.p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {RESUME_DATA.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 border border-black/5 hover:shadow-apple-lg transition-all"
            >
              <div className="space-y-4 text-left">
                
                {/* Date & Tag */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold">
                    {project.date}
                  </span>
                  <span className="text-xs font-medium text-apple-gray flex items-center gap-1">
                    <Workflow className="w-3.5 h-3.5 text-apple-blue" />
                    <span>Production Architecture</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-apple-dark group-hover:text-apple-blue transition-colors">
                  {project.name}
                </h3>

                {/* Overview */}
                <p className="text-sm text-apple-gray leading-relaxed">
                  {project.overview}
                </p>

                {/* Key Deliverables Bullet Points */}
                <div className="space-y-2 pt-2">
                  {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-apple-dark">
                      <Zap className="w-3.5 h-3.5 text-apple-blue shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies Badges */}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {project.technologies.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-apple-bg border border-black/5 text-[11px] font-medium text-apple-dark"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 7 && (
                    <span className="px-2 py-1 rounded-lg bg-apple-bg border border-black/5 text-[11px] font-medium text-apple-gray">
                      +{project.technologies.length - 7} more
                    </span>
                  )}
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="pt-4 border-t border-black/5 flex flex-wrap items-center justify-between gap-3">
                {/* View Source Code Button (Mandatory) */}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-apple-blue text-white text-xs font-medium hover:bg-apple-blueHover transition-all shadow-apple-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source Code</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                {/* Expand Details Button */}
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/80 border border-black/5 text-apple-dark text-xs font-medium hover:bg-white hover:text-apple-blue transition-all"
                >
                  <span>Architecture & Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Expandable Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
