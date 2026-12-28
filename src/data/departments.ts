import type { LucideIcon } from 'lucide-react';
import { Cpu, Layers, Monitor, TrendingUp, Zap } from 'lucide-react';

export type DepartmentSlug =
  | 'computer-technology'
  | 'civil-technology'
  | 'electrical-technology'
  | 'digital-marketing'
  | 'computer-office';

export interface DepartmentInfo {
  slug: DepartmentSlug;
  name: string;
  shortDesc: string;
  tagline: string;
  overview: string;
  Icon: LucideIcon;
  durationRange: string;
  courseIds: string[];
  instructorIds: number[];
  highlights: string[];
  careerPaths: string[];
  labFacilities: string[];
}

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    slug: 'computer-technology',
    name: 'Computer Technology',
    shortDesc: 'Computer Engineering & Technology',
    tagline: 'Software, Networking, Cyber Security & Applied AI',
    overview:
      'Build real-world engineering skills through practical coding labs, Cisco/MikroTik hardware racks, software QA testing suites, and industry-led web & cyber security diplomas designed for polytechnic and IT career tracks.',
    Icon: Cpu,
    durationRange: '1 – 12 Months',
    courseIds: [
      'mern-diploma',
      'cyber-diploma',
      'data-science-ai-diploma',
      'pgd-cyber-security',
      'sqa-automation',
      'industrial-web-engineering',
      'industrial-ccna-isp',
      'graphics-motion-diploma',
      'ai-masterclass-cyber',
    ],
    instructorIds: [1, 4, 5],
    highlights: [
      'Dedicated full-stack & cyber security lab workstations',
      'BTEB-compliant 8th semester industrial attachment support',
      'Live GitHub portfolios & capstone viva defense',
    ],
    careerPaths: [
      'Full-Stack Web Developer',
      'SOC / Cyber Security Analyst',
      'Network & ISP Support Engineer',
      'Software QA Automation Engineer',
      'Data Analyst / AI Specialist',
    ],
    labFacilities: [
      'High-speed broadband coding lab',
      'Cisco & MikroTik networking rack',
      'Dual-monitor security & testing setup',
      'Hands-on hardware troubleshooting bench',
    ],
  },
  {
    slug: 'civil-technology',
    name: 'Civil Technology',
    shortDesc: 'Civil Engineering & Construction',
    tagline: 'AutoCAD Drafting, Structural Layouts & Site Supervision',
    overview:
      'Master architectural floor plans, 2D/3D AutoCAD drafting, building estimation, quantity surveying, and practical construction supervision tailored for diploma engineers and aspiring site supervisors.',
    Icon: Layers,
    durationRange: '4 Months',
    courseIds: ['civil-autocad-diploma'],
    instructorIds: [],
    highlights: [
      'Real municipal & residential blueprint drawing practice',
      'RCC, brick, plaster & BOQ material estimation sheets',
      'Site measurement and leveling instrumentation guidance',
    ],
    careerPaths: [
      'AutoCAD 2D/3D Draftsman',
      'Civil Site Supervisor',
      'Sub-Assistant Engineer Trainee',
      'Quantity & Cost Estimator',
    ],
    labFacilities: [
      'CAD workstation drafting lab',
      'Blueprint plotting & sheet review desk',
      'Practical surveying measurement kit',
    ],
  },
  {
    slug: 'electrical-technology',
    name: 'Electrical Technology',
    shortDesc: 'Electrical Engineering & Technology',
    tagline: 'Industrial Wiring, Solar Backup, CCTV & Fiber Networks',
    overview:
      'Gain hands-on electrical and surveillance engineering experience covering domestic and commercial wiring, load calculation, solar inverter setup, IP/analog CCTV installation, and FTTH/ISP cabling.',
    Icon: Zap,
    durationRange: '3 – 4 Months',
    courseIds: ['electrical-cctv-diploma', 'industrial-ccna-isp'],
    instructorIds: [],
    highlights: [
      'Practical circuit breaker, DB board & earthing labs',
      'Complete DVR/NVR & IP camera deployment training',
      'Safety-first field engineering & industrial logbook',
    ],
    careerPaths: [
      'Electrical Maintenance Technician',
      'CCTV & Security Systems Installer',
      'Solar Backup & Inverter Technician',
      'Field Network & FTTH Engineer',
    ],
    labFacilities: [
      'Electrical wiring & safety practice board',
      'Live IP/analog CCTV demonstration rig',
      'Structured fiber & LAN cabling tools',
    ],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    shortDesc: 'Digital Marketing & Freelancing Skills',
    tagline: 'SEO, Paid Campaigns, Video Editing & AI Growth',
    overview:
      'Turn creative and analytical skills into steady income with practical training in search engine optimization, Meta & Google Ads, lead generation, commercial video editing, and AI content workflows.',
    Icon: TrendingUp,
    durationRange: '2 – 3 Months',
    courseIds: [
      'digital-marketing-freelancing',
      'video-editing-production',
      'ai-prompting-automation',
    ],
    instructorIds: [2, 4, 5],
    highlights: [
      'Real ad campaign setup, pixel tracking & keyword research',
      'Marketplace profile optimization & client proposal coaching',
      'Hands-on AI prompting & short-form video production',
    ],
    careerPaths: [
      'Digital Marketing Executive',
      'SEO & Local Search Specialist',
      'Social Media Ads Manager',
      'Commercial Video Editor',
      'Freelance Growth Consultant',
    ],
    labFacilities: [
      'Live campaign analytics lab',
      'Adobe Premiere Pro & After Effects editing stations',
      'Dedicated freelancing mentorship desk',
    ],
  },
  {
    slug: 'computer-office',
    name: 'Computer Office',
    shortDesc: 'Office Application Training',
    tagline: 'MS Word, Excel, PowerPoint & Workplace Readiness',
    overview:
      'Government-certified practical training designed for beginners, students, and job seekers to master document formatting, spreadsheet formulas, official presentations, Bangla/English typing, and workplace communication.',
    Icon: Monitor,
    durationRange: '1.5 – 3 Months',
    courseIds: [
      'computer-office-application',
      'english-spoken-grammar',
      'handwriting-improvement',
    ],
    instructorIds: [7, 6, 3],
    highlights: [
      'Step-by-step MS Word, Excel & PowerPoint practical lab',
      'Official Bangla & English typing speed drills',
      'Ideal foundation for government & corporate office jobs',
    ],
    careerPaths: [
      'Office Executive / Admin Assistant',
      'Data Entry & Spreadsheet Operator',
      'Reception & Front-Desk Coordinator',
      'Government Job Practical Exam Readiness',
    ],
    labFacilities: [
      'Individual PC workstations per student',
      'Guided Bangla & English typing lab',
      'Mock practical exam evaluation hall',
    ],
  },
];

export function getDepartmentBySlug(slug: string): DepartmentInfo | undefined {
  return DEPARTMENTS.find((dept) => dept.slug === slug);
}

export function getDepartmentSlugFromPath(pathname: string): DepartmentSlug | null {
  const match = pathname.match(/^\/departments\/([^/]+)\/?$/);
  if (!match) return null;
  const found = getDepartmentBySlug(match[1]);
  return found ? found.slug : null;
}
