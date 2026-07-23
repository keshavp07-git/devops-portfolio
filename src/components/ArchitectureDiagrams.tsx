import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, Server, GitBranch, Cpu, Cloud, Database, ArrowRight, ShieldCheck, CheckCircle2, Box, Radio } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const ArchitectureDiagrams: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('gitops');

  return (
    <section id="architecture" className="py-24 bg-apple-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 text-apple-blue text-xs font-semibold tracking-wide uppercase"
          >
            <Network className="w-3.5 h-3.5" />
            <span>Interactive System Designs</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-apple-dark"
          >
            Cloud Infrastructure & Pipeline Architecture
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-apple-gray"
          >
            Explore interactive SVG workflow diagrams representing actual deployed production systems and migration pipelines.
          </motion.p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'gitops', label: '1. GitOps & ArgoCD Pipeline' },
            { id: 'ecommerce', label: '2. Multi-Tier Microservice EKS' },
            { id: 'migration', label: '3. AWS-to-GCP Migration' },
            { id: 'lambda', label: '4. Lambda Event Automations' },
            { id: 'codepipeline', label: '5. AWS CodePipeline IaC' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-apple-blue text-white shadow-apple-md scale-105'
                  : 'bg-white/80 border border-black/5 text-apple-dark hover:bg-white hover:text-apple-blue'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Interactive Diagram Container */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-black/5">
          
          {/* TAB 1: GITOPS & ARGOCD */}
          {activeTab === 'gitops' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/5">
                <div>
                  <h3 className="text-xl font-bold text-apple-dark">Cloud-Native Social Media GitOps Workflow</h3>
                  <p className="text-xs text-apple-gray">AWS EKS • ArgoCD • Helm Charts • SonarQube Quality Gate • Amazon ECR</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-semibold self-start sm:self-auto">
                  75% Faster Releases
                </span>
              </div>

              {/* Interactive SVG Diagram */}
              <div className="w-full overflow-x-auto p-4 bg-white/60 rounded-2xl border border-black/5">
                <svg viewBox="0 0 900 320" className="w-full h-auto min-w-[700px]" fill="none">
                  {/* GitHub Group Box */}
                  <rect x="20" y="20" width="400" height="280" rx="16" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
                  <text x="35" y="45" fill="#0F172A" fontWeight="bold" fontSize="14">GitHub Repositories</text>
                  
                  {/* Sub Repos */}
                  <rect x="40" y="65" width="360" height="60" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="55" y="90" fill="#1E293B" fontWeight="600" fontSize="12">vprofile-infra (Terraform)</text>
                  <text x="55" y="110" fill="#64748B" fontSize="11">Validate → Plan → Apply → Drift Detect → Slack</text>

                  <rect x="40" y="135" width="360" height="60" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="55" y="160" fill="#1E293B" fontWeight="600" fontSize="12">vprofile-helm (Helm Chart & ArgoCD)</text>
                  <text x="55" y="180" fill="#64748B" fontSize="11">PR Trigger → ArgoCD Watch & Desired State</text>

                  <rect x="40" y="205" width="360" height="80" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="55" y="225" fill="#1E293B" fontWeight="600" fontSize="12">vprofile-app (Source Code)</text>
                  <text x="55" y="245" fill="#64748B" fontSize="11">Maven Build & Test → SonarQube Quality Gate</text>
                  <text x="55" y="265" fill="#0071E3" fontWeight="600" fontSize="11">Docker Build → Push ECR → Update Helm Tag</text>

                  {/* Connection Arrows */}
                  <path d="M400 95 L490 95 L490 140 L530 140" stroke="#0071E3" strokeWidth="2.5" strokeDasharray="4 4" />
                  <path d="M400 165 L530 165" stroke="#10B981" strokeWidth="2.5" />
                  <path d="M400 245 L490 245 L490 190 L530 190" stroke="#6366F1" strokeWidth="2.5" />

                  {/* AWS Cloud Group Box */}
                  <rect x="530" y="20" width="350" height="280" rx="16" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
                  <text x="545" y="45" fill="#92400E" fontWeight="bold" fontSize="14">AWS Amazon Cloud</text>

                  {/* Amazon EKS */}
                  <rect x="550" y="65" width="310" height="130" rx="12" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
                  <text x="565" y="90" fill="#B45309" fontWeight="bold" fontSize="13">AWS EKS Cluster</text>
                  
                  {/* ArgoCD inside EKS */}
                  <rect x="565" y="105" width="130" height="70" rx="8" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.5" />
                  <text x="575" y="130" fill="#4338CA" fontWeight="bold" fontSize="12">ArgoCD Sync</text>
                  <text x="575" y="150" fill="#6366F1" fontSize="10">Auto-Rollback on fail</text>

                  {/* Application Pods */}
                  <rect x="710" y="105" width="135" height="70" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
                  <text x="720" y="130" fill="#047857" fontWeight="bold" fontSize="12">Vprofile Pods</text>
                  <text x="720" y="150" fill="#059669" fontSize="10">Ingress + HPA (2-10)</text>

                  {/* ECR & SonarQube EC2 */}
                  <rect x="550" y="210" width="145" height="70" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="560" y="235" fill="#1E293B" fontWeight="bold" fontSize="12">Amazon ECR</text>
                  <text x="560" y="255" fill="#64748B" fontSize="10">Docker Container Images</text>

                  <rect x="715" y="210" width="145" height="70" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="725" y="235" fill="#1E293B" fontWeight="bold" fontSize="12">EC2 SonarQube</text>
                  <text x="725" y="255" fill="#64748B" fontSize="10">Quality Gate Checks</text>
                </svg>
              </div>

              {/* Workflow Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-apple-blue">1. Source & DevSecOps</span>
                  <p className="text-apple-gray">Developer pushes code to GitHub. Maven compiles code, runs unit tests, and passes through SonarQube quality gate.</p>
                </div>
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-indigo-600">2. Containerization & ECR</span>
                  <p className="text-apple-gray">Docker image is built using layer caching and pushed to Amazon ECR. Helm chart tag is automatically updated.</p>
                </div>
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-emerald-600">3. ArgoCD GitOps Sync</span>
                  <p className="text-apple-gray">ArgoCD detects Helm tag update, automatically syncs state into AWS EKS cluster, with instant rollback if health probes fail.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: ECOMMERCE MULTI-TIER */}
          {activeTab === 'ecommerce' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/5">
                <div>
                  <h3 className="text-xl font-bold text-apple-dark">Ecommerce 6-Microservice Architecture</h3>
                  <p className="text-xs text-apple-gray">NGINX Load Balancer • SonarQube & Trivy Gates • Nexus Cache • HPA Autoscaling</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 text-xs font-semibold self-start sm:self-auto">
                  30% Latency Reduction (200ms to 140ms)
                </span>
              </div>

              {/* Interactive SVG Diagram */}
              <div className="w-full overflow-x-auto p-4 bg-white/60 rounded-2xl border border-black/5">
                <svg viewBox="0 0 900 300" className="w-full h-auto min-w-[700px]" fill="none">
                  {/* Microservices Cluster Outer Box */}
                  <rect x="20" y="20" width="860" height="260" rx="16" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2" />
                  <text x="35" y="45" fill="#0369A1" fontWeight="bold" fontSize="14">Kubernetes AWS EKS Cluster (6 Microservices)</text>

                  {/* NGINX Ingress Proxy */}
                  <rect x="50" y="70" width="140" height="180" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
                  <text x="65" y="95" fill="#0369A1" fontWeight="bold" fontSize="13">NGINX Ingress</text>
                  <text x="65" y="115" fill="#64748B" fontSize="10">Reverse Proxy</text>
                  <text x="65" y="130" fill="#64748B" fontSize="10">& Load Balancer</text>
                  <rect x="65" y="150" width="110" height="80" rx="6" fill="#E0F2FE" />
                  <text x="75" y="175" fill="#0284C7" fontWeight="600" fontSize="10">Latency: 140ms</text>
                  <text x="75" y="195" fill="#0284C7" fontSize="10">Tuned SSL & Cache</text>

                  {/* Arrows */}
                  <path d="M190 160 L240 160" stroke="#0284C7" strokeWidth="3" />

                  {/* Microservices Pods Group */}
                  <rect x="240" y="70" width="380" height="180" rx="12" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
                  <text x="255" y="95" fill="#1E3A8A" fontWeight="bold" fontSize="13">Core Application Microservices</text>

                  {/* Pod 1 */}
                  <rect x="255" y="110" width="105" height="60" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1" />
                  <text x="265" y="135" fill="#1D4ED8" fontWeight="600" fontSize="11">Auth Service</text>
                  <text x="265" y="150" fill="#60A5FA" fontSize="9">JWT / Spring</text>

                  {/* Pod 2 */}
                  <rect x="375" y="110" width="105" height="60" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1" />
                  <text x="385" y="135" fill="#1D4ED8" fontWeight="600" fontSize="11">Catalog Service</text>
                  <text x="385" y="150" fill="#60A5FA" fontSize="9">REST API</text>

                  {/* Pod 3 */}
                  <rect x="495" y="110" width="105" height="60" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1" />
                  <text x="505" y="135" fill="#1D4ED8" fontWeight="600" fontSize="11">Order Service</text>
                  <text x="505" y="150" fill="#60A5FA" fontSize="9">JPA / MySQL</text>

                  {/* HPA Bar */}
                  <rect x="255" y="185" width="345" height="50" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
                  <text x="270" y="205" fill="#B45309" fontWeight="bold" fontSize="11">HPA Autoscaling Engine (70% CPU Threshold)</text>
                  <text x="270" y="222" fill="#D97706" fontSize="10">Scales 2 to 10 Replicas based on Liveness/Readiness Probes</text>

                  {/* DevSecOps Sidebar */}
                  <rect x="640" y="70" width="220" height="180" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="655" y="95" fill="#0F172A" fontWeight="bold" fontSize="13">DevSecOps Gates</text>

                  <rect x="655" y="110" width="190" height="35" rx="6" fill="#F1F5F9" />
                  <text x="665" y="132" fill="#334155" fontWeight="600" fontSize="11">SonarQube Code Smells</text>

                  <rect x="655" y="150" width="190" height="35" rx="6" fill="#F1F5F9" />
                  <text x="665" y="172" fill="#334155" fontWeight="600" fontSize="11">Trivy Image Vuln Scans</text>

                  <rect x="655" y="190" width="190" height="45" rx="6" fill="#ECFDF5" stroke="#10B981" strokeWidth="1" />
                  <text x="665" y="210" fill="#047857" fontWeight="bold" fontSize="11">Nexus Artifact Proxy</text>
                  <text x="665" y="224" fill="#059669" fontSize="9">45% Fewer Deploy Failures</text>
                </svg>
              </div>

              {/* Workflow Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-apple-blue">1. DevSecOps Scanning</span>
                  <p className="text-apple-gray">Pre-merge SonarQube checks code quality while Trivy scans container images for CVE vulnerabilities.</p>
                </div>
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-indigo-600">2. Nexus Caching Proxy</span>
                  <p className="text-apple-gray">Nexus caches Maven dependencies and base Docker images, dropping monthly deployment failures by 45%.</p>
                </div>
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-emerald-600">3. Dynamic Elastic Scaling</span>
                  <p className="text-apple-gray">HPA dynamically scales microservice pod replicas between 2 and 10 whenever CPU usage hits 70%.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: AWS TO GCP MIGRATION */}
          {activeTab === 'migration' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/5">
                <div>
                  <h3 className="text-xl font-bold text-apple-dark">AWS to GCP Cross-Cloud Migration</h3>
                  <p className="text-xs text-apple-gray">Multi-AZ VPC Mapping • Cloud NAT & Router • Cloud SQL (MySQL) • Memorystore (Redis)</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 text-xs font-semibold self-start sm:self-auto">
                  Cross-Cloud Lift-and-Shift Pattern
                </span>
              </div>

              {/* Interactive SVG Diagram */}
              <div className="w-full overflow-x-auto p-4 bg-white/60 rounded-2xl border border-black/5">
                <svg viewBox="0 0 900 320" className="w-full h-auto min-w-[700px]" fill="none">
                  {/* AWS Cloud Source Box */}
                  <rect x="20" y="20" width="380" height="280" rx="16" fill="#FFF7ED" stroke="#FFEDD5" strokeWidth="2" />
                  <text x="35" y="45" fill="#C2410C" fontWeight="bold" fontSize="14">AWS Cloud — Current State (172.16.0.0/16)</text>

                  <rect x="35" y="65" width="165" height="215" rx="10" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1" />
                  <text x="45" y="85" fill="#9A3412" fontWeight="bold" fontSize="11">Availability Zone 1 (AZ1)</text>
                  <rect x="45" y="95" width="145" height="50" rx="6" fill="#FFEDD5" />
                  <text x="55" y="115" fill="#C2410C" fontWeight="600" fontSize="10">Public Subnet 172.16.0.0/24</text>
                  <text x="55" y="130" fill="#9A3412" fontSize="9">NAT Gateway</text>

                  <rect x="45" y="155" width="145" height="50" rx="6" fill="#FEF3C7" />
                  <text x="55" y="175" fill="#B45309" fontWeight="600" fontSize="10">Private Subnet 172.16.1.0/24</text>
                  <text x="55" y="190" fill="#D97706" fontSize="9">EC2 App Instance</text>

                  <rect x="45" y="215" width="145" height="55" rx="6" fill="#EFF6FF" />
                  <text x="55" y="235" fill="#1D4ED8" fontWeight="600" fontSize="10">Amazon RDS MySQL</text>

                  <rect x="215" y="65" width="170" height="215" rx="10" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1" />
                  <text x="225" y="85" fill="#9A3412" fontWeight="bold" fontSize="11">Availability Zone 2 (AZ2)</text>
                  <rect x="225" y="95" width="150" height="50" rx="6" fill="#FFEDD5" />
                  <text x="235" y="115" fill="#C2410C" fontWeight="600" fontSize="10">Bastion Host</text>

                  <rect x="225" y="155" width="150" height="50" rx="6" fill="#FEF3C7" />
                  <text x="235" y="175" fill="#B45309" fontWeight="600" fontSize="10">EC2 Instance AZ2</text>

                  <rect x="225" y="215" width="150" height="55" rx="6" fill="#FCE7F3" />
                  <text x="235" y="235" fill="#BE185D" fontWeight="600" fontSize="10">ElastiCache Redis</text>

                  {/* Migration Arrow */}
                  <path d="M410 160 L490 160" stroke="#0071E3" strokeWidth="3" markerEnd="url(#arrow)" />
                  <rect x="420" y="135" width="60" height="20" rx="4" fill="#0071E3" />
                  <text x="425" y="149" fill="#FFFFFF" fontWeight="bold" fontSize="10">MIGRATE</text>

                  {/* GCP Cloud Target Box */}
                  <rect x="500" y="20" width="380" height="280" rx="16" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="2" />
                  <text x="515" y="45" fill="#15803D" fontWeight="bold" fontSize="14">GCP Target State (VPC 10.0.0.0/16)</text>

                  <rect x="515" y="65" width="350" height="60" rx="10" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.5" />
                  <text x="530" y="90" fill="#166534" fontWeight="bold" fontSize="12">Public Subnet 1 (10.0.1.0/24)</text>
                  <text x="530" y="110" fill="#15803D" fontSize="10">Bastion Host + Cloud Firewall Rules</text>

                  <rect x="515" y="135" width="350" height="145" rx="10" fill="#FFFFFF" stroke="#86EFAC" strokeWidth="1.5" />
                  <text x="530" y="155" fill="#166534" fontWeight="bold" fontSize="12">Private Subnet 1 (10.0.3.0/24)</text>
                  
                  <rect x="530" y="165" width="155" height="50" rx="6" fill="#EFF6FF" />
                  <text x="540" y="185" fill="#1E40AF" fontWeight="600" fontSize="10">Cloud SQL (MySQL)</text>
                  <text x="540" y="200" fill="#3B82F6" fontSize="9">Replicated from RDS</text>

                  <rect x="695" y="165" width="155" height="50" rx="6" fill="#FCE7F3" />
                  <text x="705" y="185" fill="#9D174D" fontWeight="600" fontSize="10">Memorystore (Redis)</text>
                  <text x="705" y="200" fill="#EC4899" fontSize="9">Replicated from ElastiCache</text>

                  <rect x="530" y="222" width="320" height="45" rx="6" fill="#DCFCE7" />
                  <text x="540" y="240" fill="#15803D" fontWeight="bold" fontSize="10">Cloud Router + Cloud NAT Gateway</text>
                  <text x="540" y="255" fill="#166534" fontSize="9">Private Instance Outbound Internet Access</text>
                </svg>
              </div>

              {/* Workflow Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-apple-blue">1. VPC & Subnet Mapping</span>
                  <p className="text-apple-gray">Mapped AWS dual-AZ subnets (172.16.0.0/16) directly to GCP VPC (10.0.0.0/16) subnets with Bastion host firewall rules.</p>
                </div>
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-indigo-600">2. Managed Database Migration</span>
                  <p className="text-apple-gray">Migrated Amazon RDS MySQL schema to GCP Cloud SQL (MySQL) and ElastiCache Redis data to GCP Memorystore.</p>
                </div>
                <div className="p-4 rounded-2xl bg-apple-bg border border-black/5 space-y-1">
                  <span className="font-bold text-emerald-600">3. Cloud NAT & Egress Routing</span>
                  <p className="text-apple-gray">Configured GCP Cloud Router & Cloud NAT for secure outbound internet connectivity without exposing public IPs.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: LAMBDA AUTOMATIONS */}
          {activeTab === 'lambda' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/5">
                <div>
                  <h3 className="text-xl font-bold text-apple-dark">4 Serverless AWS Lambda Automation Workflows</h3>
                  <p className="text-xs text-apple-gray">EventBridge Cron • CloudTrail Triggers • Secrets Manager • Slack & SNS Webhooks</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 text-xs font-semibold self-start sm:self-auto">
                  100% Serverless Governance
                </span>
              </div>

              {/* 4 Lambda Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                
                {/* 1. Stale EC2 Detector */}
                <div className="p-5 rounded-2xl bg-white/80 border border-black/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-apple-dark flex items-center gap-1.5">
                      <Radio className="w-4 h-4 text-amber-500" />
                      1. Stale EC2 Detector
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-semibold">Cron Trigger</span>
                  </div>
                  <p className="text-apple-gray">
                    EventBridge Cron → AWS Lambda → CloudWatch Low CPU Check → Stop Idle EC2 Instances → Amazon SNS Email Report.
                  </p>
                </div>

                {/* 2. EKS Health Check */}
                <div className="p-5 rounded-2xl bg-white/80 border border-black/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-apple-dark flex items-center gap-1.5">
                      <Cpu className="w-4 h-4 text-cyan-600" />
                      2. Daily EKS Health Check
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 text-[10px] font-semibold">Daily 8:00 AM</span>
                  </div>
                  <p className="text-apple-gray">
                    EventBridge Cron → Lambda → EKS API Nodegroup Status + Kubernetes API Readiness → Push Report to Slack Webhook.
                  </p>
                </div>

                {/* 3. Weekly Untagged Resource Report */}
                <div className="p-5 rounded-2xl bg-white/80 border border-black/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-apple-dark flex items-center gap-1.5">
                      <Box className="w-4 h-4 text-purple-600" />
                      3. Untagged Resource Audit
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-semibold">Weekly Sweep</span>
                  </div>
                  <p className="text-apple-gray">
                    EventBridge Cron → Lambda → Resource Groups Tagging API across EC2, S3, RDS, Lambda, ELB → Post Audit to Slack.
                  </p>
                </div>

                {/* 4. S3 Public Access Drift Detector */}
                <div className="p-5 rounded-2xl bg-white/80 border border-black/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-apple-dark flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      4. S3 Security Drift Detector
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-semibold">Realtime + Cron</span>
                  </div>
                  <p className="text-apple-gray">
                    CloudTrail S3 API Event → EventBridge Rule → Lambda → Verify Public Access Block & Bucket Policy → Alert Slack on Exposure.
                  </p>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 5: CODEPIPELINE & IAC */}
          {activeTab === 'codepipeline' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/5">
                <div>
                  <h3 className="text-xl font-bold text-apple-dark">AWS CodePipeline & Infrastructure as Code</h3>
                  <p className="text-xs text-apple-gray">IntelliJ IDE • AWS CodeCommit • AWS CodeBuild • Amazon S3 • Elastic Beanstalk • RDS</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 text-xs font-semibold self-start sm:self-auto">
                  Zero Manual Setup Steps
                </span>
              </div>

              {/* Step Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                <div className="p-4 rounded-2xl bg-white/80 border border-black/5 space-y-1">
                  <span className="font-bold text-apple-blue">1. Source</span>
                  <h4 className="font-semibold text-apple-dark">AWS CodeCommit</h4>
                  <p className="text-apple-gray">IntelliJ IDE pushes code directly to managed AWS CodeCommit source repository.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/80 border border-black/5 space-y-1">
                  <span className="font-bold text-indigo-600">2. Review & Build</span>
                  <h4 className="font-semibold text-apple-dark">AWS CodeBuild</h4>
                  <p className="text-apple-gray">Triggers Maven unit tests, static code analysis, and Terraform plan/apply steps.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/80 border border-black/5 space-y-1">
                  <span className="font-bold text-sky-600">3. Artifact Storage</span>
                  <h4 className="font-semibold text-apple-dark">Amazon S3</h4>
                  <p className="text-apple-gray">Stores compiled JAR/WAR deployment artifacts and encrypted Terraform state files.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/80 border border-black/5 space-y-1">
                  <span className="font-bold text-emerald-600">4. Application Host</span>
                  <h4 className="font-semibold text-apple-dark">Elastic Beanstalk</h4>
                  <p className="text-apple-gray">Deploys web application version with zero-downtime rolling update strategy.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/80 border border-black/5 space-y-1">
                  <span className="font-bold text-purple-600">5. Database</span>
                  <h4 className="font-semibold text-apple-dark">Amazon RDS DB</h4>
                  <p className="text-apple-gray">Managed relational database instance with automated backup & failover snapshot.</p>
                </div>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
};
