import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, FolderGit2, Download, Calendar, MapPin, CheckCircle, ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const InteractiveResume: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'project' | 'education' | 'certification'>('all');

  const timelineEvents = [
    {
      id: 1,
      type: 'project',
      date: 'June 2026 – July 2026',
      title: 'Cloud-Native Social Media App with ArgoCD',
      subtitle: 'AWS EKS • ArgoCD GitOps • Prometheus & Grafana',
      description: 'Slashed deployment time by 75% (20m to 5m) via CI/CD parallelization, Docker layer caching, and automated GitOps rollbacks.',
      link: 'https://github.com/keshavp07-git/Cloud-Native-Social-Media-ArgoCD-Lab'
    },
    {
      id: 2,
      type: 'project',
      date: 'Mar 2026 – Apr 2026',
      title: 'Ecommerce Multi Tier Microservice Application',
      subtitle: 'Kubernetes Helm • NGINX Reverse Proxy • DevSecOps',
      description: 'Lowered response latency 30% (200ms to 140ms), integrated SonarQube & Trivy gates, and reduced release failures 45% using Nexus.',
      link: 'https://github.com/keshavp07-git/Ecommerce-Multi-Tier-Microservice-Application'
    },
    {
      id: 3,
      type: 'project',
      date: 'Jan 2026 – Feb 2026',
      title: 'IaaC on AWS EKS & CI/CD Pipeline',
      subtitle: 'Terraform Modules • AWS CodePipeline • State Locking',
      description: 'Wrote reusable Terraform modules for VPC, EKS, RDS, and IAM with S3 remote state locking to eliminate configuration drift.',
      link: 'https://github.com/keshavp07-git/AWS-CI_CD-and-IaaC'
    },
    {
      id: 4,
      type: 'project',
      date: 'Nov 2025 – Dec 2025',
      title: 'AWS-to-GCP Migration & Lambda Automations',
      subtitle: 'Cross-Cloud Network Mapping • Python Lambda Automations',
      description: 'Lift-and-shift cross-cloud VPC migration and 4 serverless EventBridge Lambda automations pushing real-time Slack/SNS alerts.',
      link: 'https://github.com/keshavp07-git/AWS-to-GCP-Migration-and-Lambda-Automation'
    },
    {
      id: 5,
      type: 'education',
      date: 'Aug 2021 – Aug 2024',
      title: 'Bachelor of Computer Applications (BCA)',
      subtitle: 'Shri Ramswaroop Memorial University, Lucknow',
      description: 'Relevant Coursework: Data Structures & Algorithms, Operating Systems, Computer Networks, Database Management Systems (DBMS).',
      link: ''
    },
    {
      id: 6,
      type: 'certification',
      date: '2024',
      title: 'DevOps Beginners to Advanced with Projects',
      subtitle: 'Udemy Certified Specialist',
      description: 'Hands-on practical training covering Linux, Git, Jenkins, Docker, Kubernetes, Terraform, AWS, and Ansible.',
      link: 'https://udemy.com/certificate/UC-7a8145c8-3531-4135-a9bf-0f6d0dc9180e/'
    },
    {
      id: 7,
      type: 'certification',
      date: 'Present',
      title: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
      subtitle: 'Amazon Web Services',
      description: 'Currently pursuing AWS Solutions Architect Associate certification focusing on well-architected cloud framework design.',
      link: ''
    }
  ];

  const filteredEvents = timelineEvents.filter((evt) => {
    if (filter === 'all') return true;
    return evt.type === filter;
  });

  return (
    <section id="resume" className="py-24 bg-apple-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Interactive Resume</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            Career Timeline & Milestones
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            Chronological journey across hands-on engineering projects, university degree, and professional cloud certifications.
          </motion.p>
        </div>

        {/* Filter Buttons & Download CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All Milestones' },
              { key: 'project', label: 'Projects' },
              { key: 'education', label: 'Education' },
              { key: 'certification', label: 'Certifications' },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as any)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  filter === f.key
                    ? 'bg-apple-blue text-white shadow-apple-sm'
                    : 'bg-white/80 border border-black/5 text-apple-dark hover:bg-white hover:text-apple-blue'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <a
            href="mailto:keshav.prajapati830@gmail.com?subject=Resume%20Request%20-%20Keshav%20Prajapati"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-apple-dark text-white text-xs font-medium hover:bg-black transition-all shadow-apple-sm"
          >
            <Download className="w-4 h-4 text-apple-blue" />
            <span>Download Official Resume</span>
          </a>
        </div>

        {/* Vertical Apple Cupertino Timeline */}
        <div className="relative border-l-2 border-apple-blue/20 ml-4 sm:ml-32 space-y-8">
          {filteredEvents.map((evt, idx) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative pl-6 sm:pl-8 text-left"
            >
              {/* Date Pill positioned to the left on Desktop */}
              <div className="hidden sm:block absolute -left-32 top-1 text-right w-24">
                <span className="text-xs font-bold text-apple-blue bg-apple-blue/10 px-2.5 py-1 rounded-full">
                  {evt.date}
                </span>
              </div>

              {/* Timeline Marker Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-apple-blue shadow-apple-sm flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-apple-blue" />
              </div>

              {/* Event Glass Card */}
              <div className="glass-card p-6 rounded-3xl space-y-3 border border-black/5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="sm:hidden text-xs font-bold text-apple-blue bg-apple-blue/10 px-2.5 py-0.5 rounded-full mb-1">
                    {evt.date}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-apple-gray flex items-center gap-1.5">
                    {evt.type === 'project' && <FolderGit2 className="w-3.5 h-3.5 text-apple-blue" />}
                    {evt.type === 'education' && <GraduationCap className="w-3.5 h-3.5 text-purple-600" />}
                    {evt.type === 'certification' && <Award className="w-3.5 h-3.5 text-emerald-600" />}
                    <span>{evt.type}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-apple-dark">{evt.title}</h3>
                <p className="text-xs font-semibold text-apple-blue">{evt.subtitle}</p>
                <p className="text-sm text-apple-gray leading-relaxed">{evt.description}</p>

                {evt.link && (
                  <div className="pt-2">
                    <a
                      href={evt.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-apple-blue hover:underline"
                    >
                      <span>View Verification / Source Link</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
