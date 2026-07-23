export interface Project {
  id: string;
  name: string;
  githubUrl: string;
  date: string;
  overview: string;
  problemStatement: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  architectureSummary: string;
  cicdPipeline: string;
  cloudInfrastructure: string;
  challengesSolved: string;
  achievements: string;
  learningOutcomes: string;
  subRepositories?: { label: string; url: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  coursework: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  status: string;
  issueDate?: string;
  credentialUrl?: string;
  badgeText: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; level: number; iconName: string }[];
}

export const RESUME_DATA = {
  name: "Keshav Prajapati",
  title: "DevOps & Cloud Engineer",
  tagline: "Building Resilient Infrastructure, GitOps Pipelines, and Cloud Automations",
  summary:
    "DevOps and Cloud enthusiast seeking an opportunity to apply hands-on experience with CI/CD pipelines, containerization, and cloud infrastructure. Built and deployed multiple production-style microservices projects on AWS and Kubernetes, implementing GitOps workflows, DevSecOps gates, and full observability stacks. Skilled in Infrastructure as Code (IaC) with Terraform, container orchestration, and monitoring tooling. Currently pursuing AWS Solutions Architect Associate (SAA-C03) certification.",
  location: "Lucknow, UP, India (Open to Relocation)",
  availability: "Available Immediately",
  phone: "+91 9115294619",
  email: "keshav.prajapati830@gmail.com",
  github: "https://github.com/keshavp07-git",
  linkedin: "https://linkedin.com/in/keshav-prajapati-912bab168",
  
  aboutMe: {
    whoIAm: "I am a dedicated DevOps & Cloud Engineer passionate about modern cloud architecture, container orchestration, Infrastructure as Code, and continuous delivery.",
    careerObjective: "To engineer scalable, resilient, and secure multi-cloud environments while driving developer productivity through automated GitOps workflows and DevSecOps best practices.",
    interests: [
      "DevOps & GitOps Pipelines (ArgoCD, Jenkins, GitHub Actions)",
      "Cloud Infrastructure & Multi-Cloud Architecture (AWS, GCP, Terraform)",
      "Container Orchestration & Microservices (Kubernetes, Helm, Docker, HPA)",
      "Observability & Telemetry (Prometheus, Grafana, ELK, Loki)",
      "Backend Engineering & Serverless Automation (Java, Python, AWS Lambda)"
    ],
    goals: "Targeting roles as DevOps Engineer, Cloud Engineer, Platform Engineer, Site Reliability Engineer (SRE), or Backend Java Engineer."
  },

  skills: [
    {
      title: "Cloud Infrastructure",
      description: "Public Cloud Platforms, VPC Architectures, IAM Security & Multi-Cloud Migration",
      skills: [
        { name: "AWS (EC2, VPC, IAM, EKS, S3, RDS, Lambda)", level: 92, iconName: "Cloud" },
        { name: "GCP (GCE, GCS, VPC, Cloud NAT, Cloud SQL)", level: 85, iconName: "CloudSun" },
        { name: "AWS EventBridge & Secrets Manager", level: 88, iconName: "KeyRound" },
        { name: "AWS CloudWatch & SNS", level: 90, iconName: "Activity" }
      ]
    },
    {
      title: "Containers & Orchestration",
      description: "Microservice Packaging, Helm Charting, Kubernetes Scaling & Cluster Health",
      skills: [
        { name: "Docker & Image Caching", level: 95, iconName: "Box" },
        { name: "Kubernetes & AWS EKS", level: 92, iconName: "Cpu" },
        { name: "Helm Package Manager", level: 90, iconName: "Anchor" },
        { name: "Autoscaling (HPA / VPA)", level: 88, iconName: "TrendingUp" }
      ]
    },
    {
      title: "CI/CD & GitOps",
      description: "Declarative Continuous Integration, Git-Driven Deployments & Quality Gates",
      skills: [
        { name: "ArgoCD & GitOps Workflows", level: 94, iconName: "GitMerge" },
        { name: "Jenkins & Parallel Pipelines", level: 90, iconName: "Workflow" },
        { name: "GitHub Actions & GitLab CI", level: 92, iconName: "GitBranch" },
        { name: "Argo Rollouts & Progressive Delivery", level: 85, iconName: "Layers" }
      ]
    },
    {
      title: "IaC & DevSecOps",
      description: "Declarative Infrastructure, Code Quality Gates & Dependency Registries",
      skills: [
        { name: "Terraform (Modules, Workspaces, Remote State)", level: 94, iconName: "FileCode" },
        { name: "Ansible Configuration", level: 84, iconName: "Terminal" },
        { name: "SonarQube & Trivy Security Scans", level: 90, iconName: "ShieldCheck" },
        { name: "Sonatype Nexus Artifact Repository", level: 88, iconName: "Database" }
      ]
    },
    {
      title: "Monitoring & Observability",
      description: "Real-time Metrics Gathering, Log Aggregation & Alerting Dashboards",
      skills: [
        { name: "Prometheus & Grafana", level: 92, iconName: "LineChart" },
        { name: "ELK Stack (Elasticsearch, Logstash, Kibana)", level: 86, iconName: "Search" },
        { name: "Loki Log Aggregation", level: 88, iconName: "FileText" }
      ]
    },
    {
      title: "Languages & OS",
      description: "Scripting, Backend Development & Linux System Administration",
      skills: [
        { name: "Python & Automation Scripting", level: 90, iconName: "Code" },
        { name: "Bash Scripting & Linux (Ubuntu, Amazon Linux)", level: 92, iconName: "TerminalSquare" },
        { name: "Java & Spring Boot Fundamentals", level: 85, iconName: "Coffee" },
        { name: "Git, GitHub & NGINX Reverse Proxy", level: 94, iconName: "GitCommit" }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "social-media-argocd",
      name: "Cloud-Native Social Media App with ArgoCD",
      githubUrl: "https://github.com/keshavp07-git/Cloud-Native-Social-Media-ArgoCD-Lab",
      date: "June 2026 – July 2026",
      overview: "Deployed production-grade microservices on AWS EKS with ArgoCD GitOps, automated rollbacks, Prometheus/Grafana observability stack, and parallel Jenkins/GitHub Actions CI/CD pipelines.",
      problemStatement: "Traditional deployment pipelines caused high deployment latency (20+ mins), manual rollback overheads on failures, and lack of real-time pod health & traffic observability across multi-tier microservices.",
      solution: "Connected end-to-end GitOps through ArgoCD syncing application state directly from Git, configured parallelized CI/CD stages with Docker layer caching, built reusable Terraform IaC modules, and deployed a full Prometheus + Grafana + ELK + Loki monitoring stack.",
      keyFeatures: [
        "Slashed deployment time by 75% (20 to 5 minutes) via CI/CD parallelization & Docker layer caching.",
        "Provisioned infrastructure with Terraform and Helm defining reusable VPC, EKS node groups, and IAM roles.",
        "Connected GitOps via ArgoCD, enabling automated rollbacks on failed deployments.",
        "Tracked 20+ cluster metrics via Prometheus, Grafana, ELK, and Loki for pod health, latency, and error rates.",
        "Configured Jenkins and GitHub Actions pipelines with parallel stages for release consistency."
      ],
      technologies: ["AWS EKS", "ArgoCD", "Helm", "Docker", "Terraform", "Prometheus", "Grafana", "ELK Stack", "Loki", "Jenkins", "GitHub Actions", "Sonatype Nexus", "Java", "Maven"],
      architectureSummary: "Declarative GitOps architecture where developer code pushes trigger Maven builds & Docker image pushes to AWS ECR. ArgoCD watches Helm repository changes and syncs desired state directly to AWS EKS cluster.",
      cicdPipeline: "Parallelized Jenkins & GitHub Actions stages -> Maven Build & Checkstyle -> SonarQube Quality Gate -> Docker Build & Push to ECR -> ArgoCD Helm Chart GitOps Sync to AWS EKS.",
      cloudInfrastructure: "AWS EKS Node Groups, VPC (Public & Private Subnets), IAM Roles, Amazon ECR, EC2 SonarQube Host, S3 Bucket Storage.",
      challengesSolved: "Eliminated deployment drift and manual release overhead by adopting ArgoCD GitOps, while reducing build execution time through Docker layer caching and Sonatype Nexus proxy dependency caching.",
      achievements: "Cut deployment duration from 20 minutes to 5 minutes (75% faster releases), zero manual intervention during rollback, 100% reproducible IaC state.",
      learningOutcomes: "Mastered declarative ArgoCD state synchronization, Kubernetes Helm chart modularization, and multi-tool telemetry visualization.",
      subRepositories: [
        { label: "Main Repository (ArgoCD Lab)", url: "https://github.com/keshavp07-git/Cloud-Native-Social-Media-ArgoCD-Lab" }
      ]
    },
    {
      id: "ecommerce-microservice",
      name: "Ecommerce Multi Tier Microservice Application",
      githubUrl: "https://github.com/keshavp07-git/Ecommerce-Multi-Tier-Microservice-Application",
      date: "Mar 2026 – Apr 2026",
      overview: "Orchestrated 6 microservices on Kubernetes via Helm, tuning NGINX as reverse proxy and load balancer, incorporating DevSecOps security gates, and applying HPA autoscaling.",
      problemStatement: "Unoptimized microservice routing resulted in high request latency (200ms), security vulnerabilities slipping into release images, and unhandled traffic spikes causing pod downtime.",
      solution: "Orchestrated 6 microservices on AWS EKS with tuned NGINX reverse proxy, integrated SonarQube & Trivy security scanning before container image merge, set up Sonatype Nexus dependency caching, and enabled HPA based on liveness/readiness probes.",
      keyFeatures: [
        "Orchestrated 6 microservices on Kubernetes via Helm, lowering response latency 30% (200ms to 140ms).",
        "Built DevSecOps pipeline through SonarQube and Trivy, catching code smells and container vulnerabilities before merge.",
        "Set up Sonatype Nexus artifact repository to cache dependencies, reducing deployment failures 45% (9 to 5 per month).",
        "Applied HPA-based autoscaling on liveness and readiness probes, scaling 2 to 10 replicas on a 70% CPU threshold."
      ],
      technologies: ["Kubernetes", "Helm", "NGINX", "SonarQube", "Trivy", "Sonatype Nexus", "Java", "Spring Boot", "AWS EKS", "AWS ECR", "Terraform", "GitOps", "ArgoCD"],
      architectureSummary: "Multi-tier microservices architecture running on AWS EKS. NGINX acts as an Ingress reverse proxy. GitOps triggers automated deployment updates through ArgoCD watching Helm charts.",
      cicdPipeline: "Developer Push -> Maven Build & Unit Test -> SonarQube Code Analysis -> Trivy Vulnerability Scan -> Docker Build & Push to ECR -> Helm Tag Update -> ArgoCD Deployment to EKS.",
      cloudInfrastructure: "AWS EKS Cluster, ECR Registry, EC2 SonarQube Instance, Persistent Volume Claims, Kubernetes Secrets & Ingress.",
      challengesSolved: "Resolved CPU throttling under spike loads by implementing HPA autoscaling with finely tuned liveness/readiness health probes.",
      achievements: "Lowered API latency by 30%, reduced monthly deployment failures by 45%, achieved 100% pre-merge security compliance.",
      learningOutcomes: "In-depth understanding of Kubernetes Ingress routing, HPA autoscaling metrics, SonarQube Quality Gates, and Trivy security integration.",
      subRepositories: [
        { label: "Main Repository (Ecommerce Microservices)", url: "https://github.com/keshavp07-git/Ecommerce-Multi-Tier-Microservice-Application" }
      ]
    },
    {
      id: "aws-cicd-iac",
      name: "IaaC on AWS EKS & CI/CD Pipeline",
      githubUrl: "https://github.com/keshavp07-git/AWS-CI_CD-and-IaaC",
      date: "Jan 2026 – Feb 2026",
      overview: "Wrote reusable Terraform modules for AWS VPC, EKS, RDS, and IAM, enforcing remote state locking and automating provisioning through AWS CodePipeline.",
      problemStatement: "Manual AWS resource provisioning caused configuration drift between environments, duplicate code blocks, and risk of state file corruption due to concurrent applies.",
      solution: "Engineered modularized Terraform code structure using S3 remote backend with DynamoDB state locking, orchestrated end-to-end using native AWS CodeCommit, CodeBuild, and CodePipeline.",
      keyFeatures: [
        "Wrote reusable Terraform modules for VPC, EKS, RDS, and IAM, eliminating duplicate provisioning code.",
        "Managed Terraform remote state with locking to prevent conflicting concurrent applies during infrastructure updates.",
        "Automated infrastructure provisioning end-to-end with AWS CodePipeline, reducing manual setup steps & configuration drift.",
        "Integrated AWS Elastic Beanstalk and Amazon RDS DB instances with artifact storage on Amazon S3."
      ],
      technologies: ["Terraform", "AWS CodePipeline", "AWS CodeCommit", "AWS CodeBuild", "AWS Elastic Beanstalk", "Amazon RDS", "Amazon S3", "AWS VPC", "AWS IAM"],
      architectureSummary: "Code committed to AWS CodeCommit triggers AWS CodePipeline. CodeBuild executes Terraform validation and apply using S3 remote backend, deploying applications to Elastic Beanstalk and RDS.",
      cicdPipeline: "IntelliJ IDE -> AWS CodeCommit (Source) -> CodeBuild (Review & Build) -> Amazon S3 (Artifact Storage) -> Elastic Beanstalk & RDS Deployment.",
      cloudInfrastructure: "AWS VPC, CodePipeline, CodeCommit, CodeBuild, Elastic Beanstalk, Amazon S3, Amazon RDS DB Instance.",
      challengesSolved: "Eliminated infrastructure drift and race conditions during simultaneous team updates using S3 remote state locking.",
      achievements: "Standardized multi-environment infrastructure provisioning, 0 configuration drift incidents, 100% automated AWS CodePipeline releases.",
      learningOutcomes: "Mastered Terraform remote backends, module design patterns, and native AWS developer tools integration.",
      subRepositories: [
        { label: "Main Repository (AWS CI/CD & IaC)", url: "https://github.com/keshavp07-git/AWS-CI_CD-and-IaaC" }
      ]
    },
    {
      id: "aws-gcp-migration",
      name: "AWS-to-GCP Migration and Lambda Automation",
      githubUrl: "https://github.com/keshavp07-git/AWS-to-GCP-Migration-and-Lambda-Automation",
      date: "Nov 2025 – Dec 2025",
      overview: "Executed cross-cloud AWS-to-GCP migration patterns and engineered 4 event-driven Python Lambda functions for automated cloud ops and security drift detection.",
      problemStatement: "Migrating enterprise workloads across cloud providers required strict VPC and security group alignment. Meanwhile, untagged resources and public S3 bucket drift caused security and cost leaks.",
      solution: "Designed lift-and-shift cross-cloud mapping from AWS VPC (EC2, RDS MySQL, ElastiCache) to GCP VPC (Bastion, Cloud SQL, Memorystore, Cloud NAT). Authored 4 serverless Python Lambda operational functions.",
      keyFeatures: [
        "Practiced AWS-to-GCP lift-and-shift migration patterns, configuring VPCs and firewall rules for cross-cloud compatibility.",
        "Stale EC2 Detector: EventBridge cron -> Lambda -> CloudWatch & EC2 describe/stop -> SNS Topic report.",
        "EKS Health Check: EventBridge cron (8:00 AM) -> Lambda -> EKS API & STS/K8s Node Readiness -> Slack Webhook.",
        "Weekly Untagged Resource Report: EventBridge cron -> Lambda -> Resource Groups Tagging API (EC2, S3, RDS, Lambda, ELB) -> Slack Webhook.",
        "S3 Public Access Block Drift Detector: CloudTrail S3 API calls + EventBridge cron -> Lambda -> Bucket Policy validation -> Slack Webhook.",
        "Used AWS Secrets Manager and CloudWatch to centralize credential storage and monitor scheduled job execution."
      ],
      technologies: ["Python", "AWS Lambda", "AWS EventBridge", "AWS CloudTrail", "AWS Secrets Manager", "AWS CloudWatch", "Amazon SNS", "Slack Webhooks", "GCP VPC", "Cloud NAT", "Cloud Router", "Cloud SQL", "Memorystore"],
      architectureSummary: "Dual-part architecture: (1) Architecture mapping between AWS dual-AZ VPC and GCP subnets with Cloud NAT & Firewall Rules; (2) EventBridge-driven serverless Lambda pipeline pushing real-time alerts to Slack & SNS.",
      cicdPipeline: "EventBridge Cron / CloudTrail Event -> AWS Lambda Execution -> AWS Secrets Manager Credential Retrieval -> CloudWatch Logging -> Slack / SNS Notification.",
      cloudInfrastructure: "AWS Lambda, EventBridge, CloudTrail, CloudWatch, SNS, GCP VPC, Cloud NAT, Cloud Router, Cloud SQL, Memorystore.",
      challengesSolved: "Automatically detected and mitigated unauthorized S3 public access exposure and stopped idle EC2 instances to reduce cloud bill leaks.",
      achievements: "100% automated governance monitoring, immediate Slack alert dispatch on security drift, seamless cross-cloud VPC network topology design.",
      learningOutcomes: "Deep expertise in serverless event-driven automation, AWS SDK (Boto3), cross-cloud VPC routing, and Security Policy drift mitigation.",
      subRepositories: [
        { label: "Main Repository (Migration & Lambda Automations)", url: "https://github.com/keshavp07-git/AWS-to-GCP-Migration-and-Lambda-Automation" }
      ]
    }
  ] as Project[],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Shri Ramswaroop Memorial University",
      location: "Lucknow, India",
      duration: "Aug 2021 – Aug 2024",
      coursework: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Computer Networks",
        "Database Management Systems (DBMS)",
        "Software Engineering Principles"
      ]
    }
  ] as EducationItem[],

  certifications: [
    {
      name: "DevOps Beginners to Advanced with Projects",
      issuer: "Udemy",
      status: "Completed & Verified",
      issueDate: "2024",
      credentialUrl: "https://udemy.com/certificate/UC-7a8145c8-3531-4135-a9bf-0f6d0dc9180e/",
      badgeText: "Verified Certificate"
    },
    {
      name: "AWS Certified Solutions Architect – Associate (SAA-C03)",
      issuer: "Amazon Web Services (AWS)",
      status: "In Progress",
      badgeText: "Certification In Progress"
    }
  ] as CertificationItem[],

  architectures: [
    {
      id: "gitops-argocd",
      title: "GitOps & ArgoCD EKS Delivery Architecture",
      subtitle: "Cloud-Native Social Media & Microservices Pipeline",
      description: "End-to-end continuous integration and declarative GitOps continuous delivery flow using Terraform, Helm, ArgoCD, and AWS EKS."
    },
    {
      id: "ecommerce-microservice-flow",
      title: "Multi-Tier Ecommerce Microservice Architecture",
      subtitle: "DevSecOps & HPA Autoscaling on EKS",
      description: "6-microservice Kubernetes orchestration with NGINX reverse proxy, SonarQube quality gates, Trivy vulnerability scanning, and ArgoCD GitOps."
    },
    {
      id: "aws-gcp-migration-flow",
      title: "AWS to GCP Cross-Cloud Migration Architecture",
      subtitle: "Lift-and-Shift Network & Database Topology",
      description: "AWS multi-AZ VPC (172.16.0.0/16) mapping to GCP VPC (10.0.0.0/16) with Cloud NAT, Cloud Router, Cloud SQL (MySQL), and Memorystore (Redis)."
    },
    {
      id: "lambda-automations-flow",
      title: "Serverless Event-Driven Lambda Automations",
      subtitle: "Governance, Security Drift & Health Monitoring",
      description: "Four automated operational serverless workflows using EventBridge, AWS Lambda, CloudTrail, CloudWatch, SNS, and Slack Webhooks."
    },
    {
      id: "aws-cicd-pipeline",
      title: "AWS Native CodePipeline & IaC Architecture",
      subtitle: "CodeCommit, CodeBuild, S3, Beanstalk & RDS",
      description: "Automated AWS developer pipeline for building, testing, artifact storing, and deploying application code & Terraform infrastructure."
    }
  ]
};
