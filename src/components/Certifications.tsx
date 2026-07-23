import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, CheckCircle2, Clock } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 bg-apple-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            Certifications & Industry Credentials
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            Verified certifications validating hands-on DevOps, Cloud Infrastructure, and Solutions Architecture expertise.
          </motion.p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {RESUME_DATA.certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl space-y-6 text-left border border-black/5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Top Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
                    cert.credentialUrl
                      ? 'bg-emerald-500/10 text-emerald-600'
                      : 'bg-amber-500/10 text-amber-600'
                  }`}>
                    {cert.credentialUrl ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    <span>{cert.badgeText}</span>
                  </span>
                </div>

                {/* Title & Issuer */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-apple-dark">{cert.name}</h3>
                  <p className="text-sm font-semibold text-apple-blue">{cert.issuer}</p>
                </div>

                <p className="text-xs text-apple-gray leading-relaxed">
                  {cert.credentialUrl
                    ? 'Extensive practical specialization in CI/CD, Containerization, Kubernetes, Terraform, Prometheus, Grafana, and Cloud Security.'
                    : 'Currently preparing for the AWS Solutions Architect Associate (SAA-C03) exam covering High Availability, VPC Networking, Security, and Storage.'}
                </p>
              </div>

              {/* Action Link if available */}
              {cert.credentialUrl ? (
                <div className="pt-4 border-t border-black/5">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-apple-blue text-white text-xs font-medium hover:bg-apple-blueHover transition-all shadow-apple-sm"
                  >
                    <span>Verify Certificate Online</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <div className="pt-4 border-t border-black/5 text-xs text-apple-gray flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>Target Completion: 2026</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
