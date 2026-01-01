import type { Project, Experience, Skill, Certificate } from './definitions';
import {
  Code,
  Database,
  Cloud,
  Terminal,
  Cpu,
  Figma,
  GitMerge,
  Smartphone,
  Layers,
  Palette,
  Zap,
} from 'lucide-react';

export const projects: Project[] = [
  {
    id: '1',
    slug: 'project-nexus',
    title: 'Project Nexus',
    description: 'A scalable microservices architecture for a real-time data processing pipeline.',
    longDescription: 'Project Nexus is a comprehensive platform designed to ingest, process, and analyze high-velocity data streams in real-time. It uses a microservices architecture orchestrated with Kubernetes to ensure scalability and resilience. The core challenge was minimizing latency while handling unpredictable data bursts.',
    image: 'project-nexus',
    architectureImage: 'er-diagram-nexus',
    tags: ['Microservices', 'Kubernetes', 'Kafka', 'Go', 'PostgreSQL', 'featured'],
    repoLink: 'https://github.com/example/nexus',
    liveLink: 'https://nexus.example.com',
    markdown: `
# Project Nexus: Technical Deep-Dive

## 1. Introduction
Project Nexus is engineered to address the challenges of real-time data processing at scale. This document outlines the architecture, technology stack, and key implementation details.

## 2. Architecture
The system is built on a microservices pattern, which allows for independent scaling and development of components.

### Core Components:
- **Ingestion Service:** A high-throughput service that receives data from various sources.
- **Processing Engine:** A set of workers that perform data transformation and enrichment.
- **Storage Layer:** A combination of PostgreSQL for structured data and a time-series database for metrics.
- **API Gateway:** A unified entry point for all client interactions.

\`\`\`go
package main

import "fmt"

func main() {
    fmt.Println("Hello, Project Nexus!")
}
\`\`\`

## 3. Challenges and Solutions
One of the main challenges was ensuring data consistency across services. We implemented the Saga pattern to manage distributed transactions, which provided a robust solution for maintaining data integrity.
`,
  },
  {
    id: '2',
    slug: 'project-apollo',
    title: 'Project Apollo',
    description: 'A design system and component library for building consistent and accessible UIs.',
    longDescription: 'Project Apollo is an internal design system created to unify the user experience across all company products. It includes a comprehensive component library built with React and TypeScript, extensive documentation, and Figma design kits. A major outcome was a 50% reduction in UI development time.',
    image: 'project-apollo',
    architectureImage: 'architecture-apollo',
    tags: ['React', 'TypeScript', 'Design System', 'Figma', 'Storybook', 'featured'],
    repoLink: 'https://github.com/example/apollo',
    markdown: `
# Project Apollo: Building a Cohesive UX

## 1. The Problem
Our product suite suffered from an inconsistent user experience and duplicated development effort. Each team was building UI components from scratch, leading to visual fragmentation and wasted resources.

## 2. The Solution: A Unified Design System
Project Apollo was initiated to create a single source of truth for design and front-end development.

### Key Deliverables:
- **Figma UI Kit:** A comprehensive library of design assets.
- **React Component Library:** A coded implementation of the design system, published as an internal npm package.
- **Documentation Site:** Built with Storybook, providing interactive examples and usage guidelines.

\`\`\`typescript
import React from 'react';

interface ButtonProps {
  label: string;
  onClick: () => void;
  primary?: boolean;
}

export const Button = ({ label, primary = false, ...props }: ButtonProps) => {
  const mode = primary ? 'button--primary' : 'button--secondary';
  return (
    <button
      type="button"
      className={['button', mode].join(' ')}
      {...props}
    >
      {label}
    </button>
  );
};
\`\`\`

## 3. Outcomes
- **Increased Efficiency:** Reduced time-to-market for new features.
- **Improved Consistency:** A unified look and feel across all applications.
- **Enhanced Collaboration:** Better collaboration between designers and developers.
`,
  },
  {
    id: '3',
    slug: 'project-sentinel',
    title: 'Project Sentinel',
    description: 'An automated security monitoring and threat detection platform.',
    longDescription: 'Project Sentinel is a security-as-a-service platform that automates vulnerability scanning, threat detection, and incident response. It integrates with cloud providers and CI/CD pipelines to provide continuous security. The system successfully identified and mitigated several critical vulnerabilities before they could be exploited.',
    image: 'project-sentinel',
    tags: ['Cybersecurity', 'Python', 'AWS', 'CI/CD', 'DevSecOps', 'featured'],
    liveLink: 'https://sentinel.example.com',
    markdown: `
# Project Sentinel: Proactive Security Automation

## 1. Overview
In today's fast-paced development environments, security can't be an afterthought. Project Sentinel was built to embed security into the entire software development lifecycle (SDLC).

## 2. Features
- **Continuous Scanning:** Automated static (SAST) and dynamic (DAST) analysis.
- **Cloud Security Posture Management (CSPM):** Monitors AWS environments for misconfigurations.
- **Alerting & Reporting:** Real-time alerts via Slack and detailed security dashboards.

\`\`\`python
import requests

def check_vulnerability(url):
    """
    A simple check for illustrative purposes.
    """
    try:
        response = requests.get(url + "/.git/config", timeout=5)
        if response.status_code == 200 and "[core]" in response.text:
            return "High risk: .git/config is exposed."
    except requests.exceptions.RequestException:
        pass
    return "No obvious high-risk vulnerabilities found."

print(check_vulnerability("http://example.com"))
\`\`\`
`,
  },
  {
    id: '4',
    slug: 'project-orion',
    title: 'Project Orion',
    description: 'A business intelligence dashboard for visualizing key performance indicators.',
    longDescription: 'Project Orion is a web-based BI tool that provides executives with real-time insights into business performance. It features customizable dashboards, data filtering, and the ability to drill down into specific metrics. The platform is built with a modern frontend framework and connects to a data warehouse for fast query performance.',
    image: 'project-orion',
    tags: ['Data Visualization', 'React', 'D3.js', 'Node.js', 'BigQuery'],
    repoLink: 'https://github.com/example/orion',
    markdown: `
# Project Orion: Data-Driven Decision Making

## 1. Business Need
The leadership team required a centralized platform to monitor KPIs without relying on manual spreadsheet reports, which were often outdated and error-prone.

## 2. Technical Solution
We developed a dynamic, interactive dashboard application.

- **Frontend:** React with D3.js for custom visualizations.
- **Backend:** A Node.js API to query Google BigQuery.
- **Authentication:** JWT-based authentication to control access to sensitive data.

The project emphasized performance, with query caching and optimized data fetching strategies to ensure dashboards load in under two seconds.
`,
  },
];

export const experience: Experience[] = [
  {
    id: '1',
    role: 'Senior Software Engineer',
    entity: 'Tech Innovators Inc.',
    duration: '2020 - Present',
    description: [
      'Led the development of a high-traffic e-commerce platform using a microservices architecture.',
      'Designed and implemented a CI/CD pipeline, reducing deployment time by 40%.',
      'Mentored junior engineers and conducted code reviews to maintain code quality.',
    ],
    type: 'work',
  },
  {
    id: '2',
    role: 'Software Engineer',
    entity: 'Digital Solutions LLC',
    duration: '2018 - 2020',
    description: [
      'Developed and maintained client-side applications using React and Redux.',
      'Collaborated with UX/UI designers to create responsive and user-friendly interfaces.',
      'Wrote unit and integration tests to ensure application stability.',
    ],
    type: 'work',
  },
  {
    id: '3',
    role: 'M.S. in Computer Science',
    entity: 'State University',
    duration: '2016 - 2018',
    description: [
      'Specialized in machine learning and distributed systems.',
      'Thesis focused on scalable algorithms for big data analytics.',
      'Teaching assistant for "Data Structures and Algorithms".',
    ],
    type: 'education',
  },
   {
    id: '4',
    role: 'B.S. in Software Engineering',
    entity: 'Tech College',
    duration: '2012 - 2016',
    description: [
      'Graduated with honors.',
      'Completed a capstone project on mobile application development.',
      'President of the university coding club.',
    ],
    type: 'education',
  },
];

export const skills: Skill[] = [
  { name: 'TypeScript', icon: Code },
  { name: 'React', icon: Code },
  { name: 'Node.js', icon: Code },
  { name: 'Python', icon: Code },
  { name: 'Go', icon: Code },
  { name: 'PostgreSQL', icon: Database },
  { name: 'MongoDB', icon: Database },
  { name: 'Docker', icon: Cpu },
  { name: 'Kubernetes', icon: Cpu },
  { name: 'AWS', icon: Cloud },
  { name: 'CI/CD', icon: GitMerge },
  { name: 'REST APIs', icon: Layers },
  { name: 'GraphQL', icon: Layers },
  { name: 'UI/UX Design', icon: Palette },
  { name: 'Figma', icon: Figma },
];

export const certificates: Certificate[] = [
    { id: '1', name: 'Certified Kubernetes Administrator (CKA)', issuer: 'The Linux Foundation', date: '2022', url: '#' },
    { id: '2', name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', date: '2021', url: '#' },
    { id: '3', name: 'Professional Scrum Master™ I (PSM I)', issuer: 'Scrum.org', date: '2020', url: '#' },
];
