export type CourseCategory =
  | 'Professional Diploma'
  | 'Post Graduate Diploma'
  | 'Industrial Attachment'
  | 'Job-Focused'
  | 'Freelancing'
  | 'Language & Skills'
  | 'Short Masterclass';

export type LearningMode = 'Campus (Barishal)' | 'Live Online' | 'Hybrid';

export interface CourseModule {
  title: string;
  topics: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  category: CourseCategory;
  duration: string;
  totalClasses: number;
  projectsCount: string;
  campusFee: number;
  regularFee: number;
  onlineFee?: number;
  modes: LearningMode[];
  nextBatchDate: string;
  schedule: string;
  seatsLeft: number;
  instructor: string;
  instructorRole: string;
  summary: string;
  careerOutcomes: string[];
  prerequisites: string;
  image?: string;
  imageAlt?: string;
  accentLabel?: string;
  modules: CourseModule[];
}

export interface FreeSeminar {
  id: string;
  title: string;
  date: string;
  time: string;
  topic: string;
  speaker: string;
  format: 'Campus Hall, Barishal' | 'Live Online';
  seatsAvailable: number;
}

export type PaymentPreference =
  | 'Campus Admission Desk'
  | 'bKash / Nagad Reference'
  | 'Two-Step Installment Plan';

export interface CourseRegistration {
  id: string;
  submittedAt: string;
  courseId: string;
  courseTitle: string;
  courseCode: string;
  fullName: string;
  phone: string;
  email: string;
  education: string;
  mode: LearningMode;
  shift: 'Morning (9:30 AM)' | 'Afternoon (3:00 PM)' | 'Evening / Weekend (6:30 PM)';
  paymentPreference: PaymentPreference;
  transactionNote?: string;
  feeAmount: number;
  status: 'Seat Requested' | 'Pending Desk Confirmation';
}

export interface SeminarBooking {
  id: string;
  seminarId: string;
  seminarTitle: string;
  date: string;
  time: string;
  fullName: string;
  phone: string;
  email: string;
  bookedAt: string;
}
