// src/data/portfolio.ts

export type ProjectCategory = 'Cloud / AI' | 'Full-Stack' | 'Systems & Embedded';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudy: {
    problem: string;
    architecture: string[];
    outcome: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  techStack?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
  details: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface VolunteeringItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  details: string;
}

export const HERO = {
  name: 'Ali Pelit',
  status: 'Available for Software & Cloud Engineering Roles · Toronto, ON',
  headline:
    'Software & Cloud Engineer building backend services, real-time systems, and applied AI workflows.',
  subheadline:
    'MEng in Computer Engineering (AI/ML), University of Waterloo · Ex-Aselsan Software Engineer',
  links: {
    email: 'ali-pelit@outlook.com',
    phone: '437-366-1021',
    linkedin: 'https://linkedin.com/in/ali-pelit/',
    github: 'https://github.com/malipelit',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'azure-shopping-cart',
    title: 'Azure Shopping Cart',
    category: 'Cloud / AI',
    shortDescription:
      'Built a cloud-backed shopping cart and payment breakdown app using C#/.NET, React, and Azure SQL. Used context-rich GitHub Copilot workflows to isolate and fix persistent Azure database connection string issues.',
    techStack: ['Azure', 'C#/.NET', 'React', 'Node.js', 'SQL', 'REST APIs'],
    githubUrl: 'https://github.com/malipelit',
    caseStudy: {
      problem:
        'Needed a cloud-hosted e-commerce cart and payment breakdown service while mastering Azure SQL deployment and connection configuration.',
      architecture: [
        'Connected a React frontend to C#/.NET and Node.js REST APIs backed by Azure SQL.',
        'Diagnosed deployment connectivity failures by pairing Azure configuration checks with targeted GitHub Copilot prompts.',
      ],
      outcome:
        'Delivered a working cloud application and established repeatable debugging patterns for unfamiliar cloud infrastructure.',
    },
  },
  {
    id: 'reservation-scheduler',
    title: 'Reservation Scheduler Web App',
    category: 'Full-Stack',
    shortDescription:
      'Architected a responsive React scheduling interface wired to custom Node.js REST APIs for live SQL Server booking availability. Shipped incrementally in a remote Scrum team with clean GitHub workflows.',
    techStack: ['React', 'JavaScript', 'Node.js', 'SQL Server', 'REST APIs'],
    githubUrl: 'https://github.com/malipelit',
    caseStudy: {
      problem:
        'Teams needed real-time visibility into booking availability without manual refreshes or scheduling conflicts.',
      architecture: [
        'Built a React and JavaScript frontend consuming custom REST endpoints backed by SQL Server.',
        'Coordinated feature delivery across a remote cross-functional team using Agile/Scrum and structured GitHub PR reviews.',
      ],
      outcome:
        'Delivered scheduled feature releases on time while reducing merge conflicts across contributors.',
    },
  },
  {
    id: 'xml-logger-observer',
    title: 'XML-Logger Observer',
    category: 'Systems & Embedded',
    shortDescription:
      'Developed a multithreaded C#/.NET parser that deserializes high-speed XML embedded logs over UDP in real time. Applied custom filtering algorithms to keep the GUI responsive while persisting records in MongoDB.',
    techStack: ['C#', '.NET', 'MongoDB', 'TCP/IP', 'UDP', 'Multithreading'],
    githubUrl: 'https://github.com/malipelit',
    caseStudy: {
      problem:
        'High-volume UDP log streams from embedded targets froze single-threaded inspection tools and complicated post-run debugging.',
      architecture: [
        'Decoupled UDP packet ingestion, XML deserialization, filtering, and UI rendering onto dedicated threads.',
        'Persisted structured log data to MongoDB for fast querying and historical comparison.',
      ],
      outcome:
        'Maintained smooth real-time visualization under concurrent message loads without dropping incoming logs.',
    },
  },
  {
    id: 'jetson-security-system',
    title: 'Home Security System',
    category: 'Cloud / AI',
    shortDescription:
      'Engineered an edge-based closed-loop security system on NVIDIA Jetson Nano using OpenCV for low-latency face detection and recognition. Integrated Firebase for real-time wireless alerts and remote access across devices.',
    techStack: ['NVIDIA Jetson Nano', 'Python', 'OpenCV', 'Firebase'],
    githubUrl: 'https://github.com/malipelit',
    caseStudy: {
      problem:
        'Cloud-only video monitoring adds latency and bandwidth overhead for real-time residential face detection.',
      architecture: [
        'Ran OpenCV face detection and recognition directly on an NVIDIA Jetson Nano at the edge.',
        'Synced detection events and user alerts in real time through Firebase to a custom UI.',
      ],
      outcome:
        'Achieved responsive on-device recognition with instant remote notifications across connected devices.',
    },
  },
  {
    id: 'audio-stepper-driver',
    title: 'Audio Frequency Stepper Motor Driver',
    category: 'Systems & Embedded',
    shortDescription:
      'Wrote bare-metal firmware on an ARM TM4C microcontroller that samples audio via ADC and runs real-time FFT using ARM Assembly and CMSIS-DSP. Hardware timers and PWM drive a stepper motor based on detected frequency bands with LCD diagnostics.',
    techStack: ['ARM Assembly', 'TM4C', 'CMSIS-DSP', 'PWM', 'ADC', 'Keil µVision'],
    githubUrl: 'https://github.com/malipelit',
    caseStudy: {
      problem:
        'Translate live analog audio frequencies into deterministic mechanical motion on resource-constrained bare-metal hardware.',
      architecture: [
        'Built a lightweight task scheduler managing concurrent ADC sampling, FFT analysis, and LCD status updates.',
        'Mapped detected frequency bands to hardware timer-driven PWM signals for precise stepper motor control.',
      ],
      outcome:
        'Demonstrated reliable real-time DSP execution and closed-loop actuator control on a TM4C target.',
    },
  },
  {
    id: 'fpga-digital-processing',
    title: 'FPGA Digital Processing System',
    category: 'Systems & Embedded',
    shortDescription:
      'Designed and synthesized a Finite State Machine architecture in Verilog to coordinate dual-port RAM/ROM and drive VGA output. Tuned synthesis and timing constraints in Intel Quartus for low-latency signal processing.',
    techStack: ['Verilog', 'FPGA', 'FSM', 'Dual-Port RAM/ROM', 'Intel Quartus'],
    githubUrl: 'https://github.com/malipelit',
    caseStudy: {
      problem:
        'Needed deterministic, low-latency memory arbitration and real-time video output on programmable logic.',
      architecture: [
        'Implemented an FSM controller managing dual-port RAM/ROM reads and writes alongside VGA timing generation.',
        'Refined logic synthesis and timing constraints to maximize concurrency within FPGA resource limits.',
      ],
      outcome:
        'Delivered stable, low-latency concurrent signal processing and clean VGA rendering.',
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'ayata-ecommerce',
    role: 'Fulfillment Operations & Automation Lead',
    company: 'Ayata E-Commerce',
    location: 'Toronto, ON',
    period: 'Dec 2022 – Jun 2023',
    highlights: [
      'Built Python automation scripts and scrapers with Selenium and Beautiful Soup for Amazon seller workflows, cutting manual workload by 30%.',
      'Architected inventory and order-processing bots to sync web portals, improving data accuracy across daily fulfillment.',
    ],
    techStack: ['Python', 'Selenium', 'Beautiful Soup'],
  },
  {
    id: 'aselsan-ft',
    role: 'Software Engineer',
    company: 'Aselsan',
    location: 'Ankara, Turkey',
    period: 'Jul 2022 – Sep 2022',
    highlights: [
      'Contributed to migrating a legacy defense monolith to C++ microservices using IBM Rational Rhapsody, Jira, and ClearCase.',
      'Wrote C++ unit and stress tests for CAN Bus communication, catching memory and concurrency bugs under high message load.',
      'Partnered with the Tech Lead on root-cause analysis for foundational communication failures and documented fixes in Confluence.',
    ],
    techStack: ['C++', 'CAN Bus', 'Microservices', 'ClearCase', 'Jira', 'Confluence'],
  },
  {
    id: 'aselsan-pt',
    role: 'Part-Time Software Engineer',
    company: 'Aselsan',
    location: 'Ankara, Turkey',
    period: 'Nov 2021 – Jul 2022',
    highlights: [
      'Developed a multithreaded C#/.NET GUI to receive, filter, and visualize XML communication logs over UDP in real time.',
      'Integrated MongoDB persistence and third-party UI controls for faster log inspection.',
    ],
    techStack: ['C#', '.NET', 'UDP', 'MongoDB', 'Multithreading'],
  },
  {
    id: 'mikro-biyosistemler',
    role: 'R&D Intern',
    company: 'Mikro Biyosistemler',
    location: 'Ankara, Turkey',
    period: 'Aug 2021 – Sep 2021',
    highlights: [
      'Supported lab testing for custom microfluidic chips.',
      'Programmed MATLAB signal-processing scripts to inspect experimental output signals and extract statistical metrics.',
    ],
    techStack: ['MATLAB', 'Signal Processing'],
  },
  {
    id: 'aselsan-intern',
    role: 'Software Engineer Intern',
    company: 'Aselsan',
    location: 'Ankara, Turkey',
    period: 'Jul 2021 – Aug 2021',
    highlights: [
      'Built a C#/.NET TCP/UDP socket analyzer in WinForms to intercept Ethernet traffic, display live statistics, and transmit messages across hosts.',
    ],
    techStack: ['C#', '.NET', 'WinForms', 'TCP/UDP'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Engineering in Computer Engineering (AI/ML)',
    institution: 'University of Waterloo',
    location: 'Waterloo, ON',
    year: '2025',
    details: 'Cumulative GPA: 82/100',
  },
  {
    degree: 'Bachelor of Science in Electrical & Computer Engineering',
    institution: 'Middle East Technical University',
    location: 'Ankara, Turkey',
    year: '2022',
    details: 'Cumulative GPA: 90/100',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    skills: ['C#', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'ARM Assembly', 'Verilog', 'MATLAB'],
  },
  {
    category: 'Cloud & Web',
    skills: ['React', 'Node.js', '.NET', 'REST APIs', 'Microsoft Azure', 'Azure SQL', 'SQL Server', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Systems & Embedded',
    skills: ['Distributed Systems', 'Microservices', 'Multithreading', 'TCP/UDP', 'CAN Bus', 'STM32', 'TM4C', 'I2C / SPI / UART'],
  },
  {
    category: 'AI, Vision & Tooling',
    skills: ['OpenCV', 'GitHub Copilot', 'Generative AI', 'Git', 'CI/CD', 'Keil µVision', 'Intel Quartus', 'ClearCase'],
  },
];

export const VOLUNTEERING: VolunteeringItem[] = [
  {
    role: 'Digital Marketing',
    organization: 'METU Alumni Association of Canada',
    location: 'Toronto, ON',
    period: 'Jan 2023 – Present',
    details:
      'Manages and troubleshoots the association’s WordPress website, plans events, and produces social media content.',
  },
];
