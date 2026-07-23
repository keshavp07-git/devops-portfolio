import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle, ShieldCheck, Cpu, Cloud, Workflow, AlertCircle, Award, BookOpen } from 'lucide-react';
import type { Project } from '../data/resumeData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white/95 backdrop-blur-2xl rounded-3xl shadow-apple-lg border border-black/10 overflow-hidden flex flex-col z-10"
        >
          {/* Top Bar / Header */}
          <div className="p-6 border-b border-black/5 flex items-center justify-between bg-apple-subtle/80">
            <div>
              <span className="text-xs font-semibold text-apple-blue uppercase tracking-wider">
                Detailed Case Study • {project.date}
              </span>
              <h3 className="text-2xl font-bold text-apple-dark mt-1">{project.name}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-apple-gray hover:text-apple-dark hover:bg-black/5 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-left">
            
            {/* Overview */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-apple-gray uppercase tracking-wider">
                Project Overview
              </h4>
              <p className="text-base text-apple-dark leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Problem Statement & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10 space-y-2">
                <div className="flex items-center gap-2 text-amber-700 font-semibold text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>Problem Statement</span>
                </div>
                <p className="text-xs sm:text-sm text-apple-dark/90 leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>Engineered Solution</span>
                </div>
                <p className="text-xs sm:text-sm text-apple-dark/90 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features List */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-apple-gray uppercase tracking-wider">
                Key Deliverables & Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feature, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-apple-bg border border-black/5 flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-apple-blue mt-2 shrink-0" />
                    <span className="text-xs sm:text-sm text-apple-dark leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture & CI/CD Pipeline */}
            <div className="space-y-4 pt-4 border-t border-black/5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-apple-dark font-bold text-sm">
                  <Workflow className="w-4 h-4 text-apple-blue" />
                  <span>Architecture Summary</span>
                </div>
                <p className="text-xs sm:text-sm text-apple-gray leading-relaxed bg-apple-bg p-4 rounded-2xl border border-black/5">
                  {project.architectureSummary}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-apple-dark font-bold text-sm">
                  <Cpu className="w-4 h-4 text-purple-600" />
                  <span>CI/CD Pipeline Flow</span>
                </div>
                <p className="text-xs sm:text-sm text-apple-gray leading-relaxed bg-apple-bg p-4 rounded-2xl border border-black/5">
                  {project.cicdPipeline}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-apple-dark font-bold text-sm">
                  <Cloud className="w-4 h-4 text-sky-600" />
                  <span>Cloud Infrastructure Used</span>
                </div>
                <p className="text-xs sm:text-sm text-apple-gray leading-relaxed bg-apple-bg p-4 rounded-2xl border border-black/5">
                  {project.cloudInfrastructure}
                </p>
              </div>
            </div>

            {/* Challenges & Achievements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-apple-dark uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span>Challenges Solved</span>
                </div>
                <p className="text-xs text-apple-gray leading-relaxed">{project.challengesSolved}</p>
              </div>

              <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-apple-dark uppercase tracking-wider">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>Achievements</span>
                </div>
                <p className="text-xs text-apple-gray leading-relaxed">{project.achievements}</p>
              </div>
            </div>

            {/* Technologies Used Badges */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-semibold text-apple-gray uppercase tracking-wider">
                Technologies & Tools Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Footer / Source Code Link */}
          <div className="p-6 border-t border-black/5 bg-apple-subtle/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-apple-gray">
              <BookOpen className="w-4 h-4 text-apple-blue" />
              <span>Learnings: {project.learningOutcomes}</span>
            </div>

            <div className="flex items-center gap-3">
              {project.subRepositories && project.subRepositories.length > 0 ? (
                project.subRepositories.map((repo, idx) => (
                  <a
                    key={idx}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-apple-blue text-white font-medium text-xs hover:bg-apple-blueHover transition-all shadow-apple-sm"
                  >
                    <Github className="w-4 h-4" />
                    <span>{repo.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))
              ) : (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-apple-blue text-white font-medium text-xs hover:bg-apple-blueHover transition-all shadow-apple-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source Code</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
