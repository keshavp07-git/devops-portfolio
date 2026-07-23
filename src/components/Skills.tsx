import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Cpu,
  GitBranch,
  FileCode,
  LineChart,
  Terminal,
  Box,
  Anchor,
  TrendingUp,
  Workflow,
  Layers,
  ShieldCheck,
  Database,
  Search,
  FileText,
  Code,
  TerminalSquare,
  Coffee,
  GitCommit,
  CheckCircle,
} from 'lucide-react';
import { RESUME_DATA, type SkillCategory } from '../data/resumeData';

// Icon Map helper
const getIcon = (name: string) => {
  switch (name) {
    case 'Cloud': return <Cloud className="w-4 h-4 text-sky-500" />;
    case 'CloudSun': return <Cloud className="w-4 h-4 text-amber-500" />;
    case 'KeyRound': return <ShieldCheck className="w-4 h-4 text-emerald-500" />;
    case 'Activity': return <LineChart className="w-4 h-4 text-indigo-500" />;
    case 'Box': return <Box className="w-4 h-4 text-blue-500" />;
    case 'Cpu': return <Cpu className="w-4 h-4 text-cyan-500" />;
    case 'Anchor': return <Anchor className="w-4 h-4 text-blue-600" />;
    case 'TrendingUp': return <TrendingUp className="w-4 h-4 text-emerald-600" />;
    case 'GitMerge': return <GitBranch className="w-4 h-4 text-orange-500" />;
    case 'Workflow': return <Workflow className="w-4 h-4 text-red-500" />;
    case 'GitBranch': return <GitBranch className="w-4 h-4 text-purple-500" />;
    case 'Layers': return <Layers className="w-4 h-4 text-violet-500" />;
    case 'FileCode': return <FileCode className="w-4 h-4 text-purple-600" />;
    case 'Terminal': return <Terminal className="w-4 h-4 text-teal-600" />;
    case 'ShieldCheck': return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
    case 'Database': return <Database className="w-4 h-4 text-blue-700" />;
    case 'LineChart': return <LineChart className="w-4 h-4 text-orange-600" />;
    case 'Search': return <Search className="w-4 h-4 text-yellow-600" />;
    case 'FileText': return <FileText className="w-4 h-4 text-indigo-600" />;
    case 'Code': return <Code className="w-4 h-4 text-emerald-500" />;
    case 'TerminalSquare': return <TerminalSquare className="w-4 h-4 text-gray-700" />;
    case 'Coffee': return <Coffee className="w-4 h-4 text-amber-700" />;
    case 'GitCommit': return <GitCommit className="w-4 h-4 text-sky-600" />;
    default: return <CheckCircle className="w-4 h-4 text-apple-blue" />;
  }
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="skills" className="py-24 bg-apple-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Expertise</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            DevOps, Cloud & Engineering Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            Categorized technical stack based on real production microservices deployment, GitOps pipelines, IaC, and monitoring workflows.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {RESUME_DATA.skills.map((category, index) => (
            <button
              key={category.title}
              onClick={() => setActiveTab(index)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeTab === index
                  ? 'bg-apple-blue text-white shadow-apple-md scale-105'
                  : 'bg-white/80 border border-black/5 text-apple-dark hover:bg-white hover:text-apple-blue'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Selected Category Skill Cards */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {RESUME_DATA.skills[activeTab].skills.map((skill) => (
            <div key={skill.name} className="glass-card p-6 rounded-3xl space-y-4 border border-black/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-apple-bg border border-black/5">
                    {getIcon(skill.iconName)}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-apple-dark">{skill.name}</h4>
                    <p className="text-xs text-apple-gray">Proficiency Level</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-apple-blue bg-apple-blue/10 px-2.5 py-1 rounded-full">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-apple-lightGray overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="h-full bg-gradient-to-r from-apple-blue to-sky-400 rounded-full"
                />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Comprehensive Grid of all tech logos/badges */}
        <div className="mt-16 pt-12 border-t border-black/5">
          <h3 className="text-center text-sm font-semibold text-apple-gray uppercase tracking-wider mb-8">
            Complete Technology Stack & Tools
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-5xl mx-auto">
            {[
              'Docker', 'Kubernetes', 'Helm', 'AWS EKS', 'ArgoCD', 'Jenkins', 'GitHub Actions',
              'GitLab CI', 'Terraform', 'Ansible', 'SonarQube', 'Trivy', 'Sonatype Nexus',
              'Prometheus', 'Grafana', 'ELK Stack', 'Loki', 'AWS EC2', 'AWS VPC', 'AWS S3',
              'AWS RDS', 'AWS Lambda', 'AWS EventBridge', 'GCP VPC', 'Cloud NAT', 'Cloud SQL',
              'Python', 'Bash', 'Linux Administration', 'Java', 'Spring Boot', 'REST APIs',
              'NGINX', 'Git', 'Agile / Scrum'
            ].map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-2xl bg-white/90 border border-black/5 text-xs font-medium text-apple-dark shadow-apple-sm hover:border-apple-blue hover:text-apple-blue transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
