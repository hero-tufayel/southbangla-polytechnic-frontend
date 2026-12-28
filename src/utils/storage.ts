import type { CourseRegistration, SeminarBooking } from '../types/registration';

const REGISTRATIONS_KEY = 'sbpi_course_registrations_v1';
const SEMINARS_KEY = 'sbpi_seminar_bookings_v1';
const SHORTLIST_KEY = 'sbpi_course_shortlist_v1';

export function loadRegistrations(): CourseRegistration[] {
  try {
    const raw = localStorage.getItem(REGISTRATIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRegistrations(items: CourseRegistration[]): void {
  try {
    localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadSeminarBookings(): SeminarBooking[] {
  try {
    const raw = localStorage.getItem(SEMINARS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSeminarBookings(items: SeminarBooking[]): void {
  try {
    localStorage.setItem(SEMINARS_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadShortlist(): string[] {
  try {
    const raw = localStorage.getItem(SHORTLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveShortlist(ids: string[]): void {
  try {
    localStorage.setItem(SHORTLIST_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function generateRegistrationId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `SBPI-${year}-${randomDigits}`;
}
