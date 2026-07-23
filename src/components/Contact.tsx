import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2, Copy } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${RESUME_DATA.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Inquiry - ' + formData.name
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-24 bg-apple-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            Let's Build Cloud Excellence Together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            Open to DevOps, Cloud, Platform, SRE, and Backend Engineering opportunities. Feel free to send a message or connect directly.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Direct Information Glass Card */}
            <div className="glass-card p-8 rounded-3xl space-y-6 border border-black/5">
              <h3 className="text-xl font-bold text-apple-dark">Contact Information</h3>
              
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-apple-blue/10 text-apple-blue shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-apple-gray uppercase tracking-wider">Email Address</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <a href={`mailto:${RESUME_DATA.email}`} className="text-sm font-semibold text-apple-dark hover:text-apple-blue transition-colors">
                        {RESUME_DATA.email}
                      </a>
                      <button onClick={handleCopyEmail} className="p-1 text-apple-gray hover:text-apple-dark" title="Copy email">
                        {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-apple-gray uppercase tracking-wider">Phone Number</span>
                    <p className="text-sm font-semibold text-apple-dark mt-0.5">{RESUME_DATA.phone}</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-apple-gray uppercase tracking-wider">Location & Relocation</span>
                    <p className="text-sm font-semibold text-apple-dark mt-0.5">{RESUME_DATA.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Quick Links */}
              <div className="pt-6 border-t border-black/5 flex flex-wrap gap-3">
                <a
                  href={RESUME_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-black/5 text-xs font-semibold text-apple-dark hover:bg-apple-blue hover:text-white transition-all shadow-apple-sm"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={RESUME_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-black/5 text-xs font-semibold text-apple-dark hover:bg-[#0a66c2] hover:text-white transition-all shadow-apple-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Glassmorphic Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl space-y-5 border border-black/5">
              <h3 className="text-xl font-bold text-apple-dark mb-4">Send a Direct Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-apple-dark">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Recruiter / Hiring Manager"
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-black/10 text-xs font-medium text-apple-dark focus:outline-none focus:border-apple-blue focus:ring-1 focus:ring-apple-blue transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-apple-dark">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. recruiter@company.com"
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-black/10 text-xs font-medium text-apple-dark focus:outline-none focus:border-apple-blue focus:ring-1 focus:ring-apple-blue transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-apple-dark">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. DevOps Engineer Position at Google"
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-black/10 text-xs font-medium text-apple-dark focus:outline-none focus:border-apple-blue focus:ring-1 focus:ring-apple-blue transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-apple-dark">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe the opportunity or inquiry..."
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-black/10 text-xs font-medium text-apple-dark focus:outline-none focus:border-apple-blue focus:ring-1 focus:ring-apple-blue transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-apple-blue text-white font-medium text-xs hover:bg-apple-blueHover transition-all shadow-apple-md flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
              >
                <Send className="w-4 h-4" />
                <span>Send Email Message</span>
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
