export interface FacultyMember {
  id: number;
  name: string;
  img: string;
  subject: string;
  designation: string;
  experience: string;
  education: string;
  bio: string;
  skills: string[];
  courses: string[];
  email?: string;
  phone?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 1,
    name: 'Toufiq Lizon',
    img: '/assets/faculty/lizon.png',
    subject: 'Web Development',
    designation: 'Senior Web Development Instructor',
    experience: '3+ Years Experience',
    education: 'B.Sc. in Computer Science & Engineering',
    bio: 'Toufiq Lizon is an experienced web development instructor who specializes in modern web technologies. He helps students learn through practical projects and real-world development techniques.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    courses: ['Basic HTML, CSS & JavaScript', 'Frontend Development with React'],
    email: 'lijonlijon30l@gmail.com',
    phone: '+880 1609-697207',
  },
  {
    id: 2,
    name: 'MD Imran Hossen',
    img: '/assets/faculty/imran.png',
    subject: 'Digital Marketing & SEO',
    designation: 'Digital Marketing & SEO Instructor',
    experience: '2+ Years Experience',
    education: 'Honours',
    bio: 'Digital marketing and SEO trainer helping learners build practical skills in search optimization, paid campaigns, lead generation, and freelancing.',
    skills: [
      'Social Media Marketing',
      'Facebook Ads',
      'Google Ads',
      'Keyword Research',
      'Lead Generation',
      'Email Marketing',
      'SEO',
    ],
    courses: ['Digital Marketing & Freelancing'],
    email: 'imrandigitalseo@gmail.com',
    phone: '+880 1400-442707',
  },
  {
    id: 3,
    name: 'Julhas Ahmed',
    img: '/assets/faculty/julhas.png',
    subject: 'Handwriting Expert',
    designation: 'Handwriting Instructor',
    experience: '16+ Years Experience',
    education: "Bachelor's Degree",
    bio: 'Experienced handwriting instructor with over 16 years teaching Bangla and English handwriting, focused on letter formation, speed, and neat presentation.',
    skills: [
      'Bangla Handwriting',
      'English Handwriting',
      'Letter Formation',
      'Writing Speed Development',
    ],
    courses: ['Handwriting (Bangla & English)'],
    email: 'julhasahmed1@gmail.com',
    phone: '+880 1676-796903',
  },
  {
    id: 4,
    name: 'Md Abul Kasem',
    img: '/assets/faculty/kasem.png',
    subject: 'AI & SEO',
    designation: 'Artificial Intelligence Instructor',
    experience: '3+ Years Experience',
    education: "Bachelor's Degree",
    bio: 'Artificial intelligence and digital marketing instructor specializing in practical AI tools, prompting workflows, and SEO for career readiness.',
    skills: ['Digital Marketing', 'AI Tools & Prompting', 'SEO'],
    courses: ['AI Services & Prompting', 'Digital Marketing'],
    email: 'muhammadabkasem@gmail.com',
    phone: '+880 1603-955191',
  },
  {
    id: 5,
    name: 'Md Tahsin Islam',
    img: '/assets/faculty/tasin.png',
    subject: 'Video Editing',
    designation: 'Video Editing Instructor',
    experience: '4+ Years Experience',
    education: 'B.A.',
    bio: 'Professional video editor with around 4 years of experience creating engaging visuals, smooth transitions, motion graphics, and compelling storytelling.',
    skills: ['Video Editing', 'Adobe Premiere Pro', 'Adobe After Effects'],
    courses: ['Video Editing & Motion Graphics'],
    email: 'tih69633@gmail.com',
    phone: '+880 1317-891130',
  },
  {
    id: 6,
    name: 'Md Fazlul Hoq',
    img: '/assets/faculty/user.png',
    subject: 'English',
    designation: 'English Language Instructor',
    experience: '16 Years Experience',
    education: 'M.A.',
    bio: 'Senior language instructor specializing in spoken English, clear communication, and applied English grammar for students and job seekers.',
    skills: ['Spoken English', 'English Grammar'],
    courses: ['English Grammar & Spoken English'],
    phone: '+880 1751-692932',
  },
  {
    id: 7,
    name: 'Tanha Mehedi',
    img: '/assets/faculty/tanha.jpeg',
    subject: 'Computer Office Application',
    designation: 'Computer Office Application Instructor',
    experience: '16 Years Experience',
    education: 'M.A.',
    bio: 'Experienced instructor specializing in Microsoft Word, Excel, PowerPoint, document formatting, spreadsheet management, and presentation design.',
    skills: [
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint',
      'Document Formatting',
      'Spreadsheet Management',
      'Presentation Design',
    ],
    courses: ['Computer Office Application', 'Basic Computer Training'],
    phone: '+880 1676-796903',
  },
  {
    id: 8,
    name: 'Md Mosiur Rahman',
    img: '/assets/faculty/mosiur.png',
    subject: 'Japanese Language',
    designation: 'Japanese Language Instructor',
    experience: '16 Years Experience',
    education: 'M.A.',
    bio: 'Dedicated Japanese language instructor focusing on vocabulary, grammar, pronunciation, reading, writing, listening, and conversational fluency.',
    skills: [
      'Japanese Grammar',
      'Japanese Vocabulary',
      'Speaking Practice',
      'Reading & Writing',
      'Listening Comprehension',
    ],
    courses: ['Japanese Language (Basic to JLPT Prep)'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What courses does South Bangla Polytechnic Institute offer?',
    answer:
      'We offer technical diplomas, mandatory industrial attachments (CCNA/ISP, Full-Stack Web, Electrical & CCTV), Web Development, Cyber Security, Graphic & Motion Design, Video Editing, Digital Marketing, AI & Prompting, Computer Office Application, Japanese Language, Spoken English, and Handwriting.',
  },
  {
    question: 'Are the courses suitable for beginners?',
    answer:
      'Yes. Our batches are structured for complete beginners as well as polytechnic and university students who already have foundational technical knowledge.',
  },
  {
    question: 'Will I be able to start freelancing or apply for jobs after completing a course?',
    answer:
      'Yes. Every program pairs hands-on lab projects with portfolio building, CV preparation, client communication, and marketplace readiness guidance.',
  },
  {
    question: 'How are the classes conducted?',
    answer:
      'Classes are taught by experienced faculty in our practical labs with live project supervision. Selected IT and freelancing tracks are available both on campus and live online.',
  },
  {
    question: 'How can I enroll in a course or industrial attachment batch?',
    answer:
      'Use the online registration form on this website to generate your Registration ID instantly, or call our hotline (+880 1742-390275) / visit our campus desk directly.',
  },
];

export const ABOUT_STATS = [
  { id: 'campuses', value: '9+', label: 'Campuses & Hubs' },
  { id: 'partners', value: '50+', label: 'Academic Partner Institutions' },
  { id: 'alumni', value: '20,000+', label: 'Graduates & Working Alumni' },
  { id: 'programs', value: '30+', label: 'Specialized Career Programs' },
  { id: 'mentors', value: '100+', label: 'Senior Industry Mentors' },
  { id: 'hiring', value: '50+', label: 'Hiring Enterprise Partners' },
];
