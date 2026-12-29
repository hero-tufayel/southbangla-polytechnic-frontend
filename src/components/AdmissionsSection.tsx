import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Printer, Trash2, Calendar } from 'lucide-react';
import { COURSES, FREE_SEMINARS, INSTITUTE_INFO, formatBdt } from '../data/courses';
import type {
  CourseRegistration,
  LearningMode,
  PaymentPreference,
  SeminarBooking,
} from '../types/registration';
import { generateRegistrationId } from '../utils/storage';

interface AdmissionsSectionProps {
  selectedCourseId: string;
  onCourseChange: (courseId: string) => void;
  activeTab: 'course' | 'seminar' | 'history';
  onTabChange: (tab: 'course' | 'seminar' | 'history') => void;
  registrations: CourseRegistration[];
  seminarBookings: SeminarBooking[];
  onSubmitRegistration: (registration: CourseRegistration) => void;
  onDeleteRegistration: (id: string) => void;
  onSubmitSeminarBooking: (booking: SeminarBooking) => void;
  onDeleteSeminarBooking: (id: string) => void;
}

const BD_PHONE_REGEX = /^(?:\+?880|0)1[3-9]\d{8}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AdmissionsSection({
  selectedCourseId,
  onCourseChange,
  activeTab,
  onTabChange,
  registrations,
  seminarBookings,
  onSubmitRegistration,
  onDeleteRegistration,
  onSubmitSeminarBooking,
  onDeleteSeminarBooking,
}: AdmissionsSectionProps) {
  const selectedCourse = COURSES.find((c) => c.id === selectedCourseId) ?? COURSES[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [education, setEducation] = useState('Diploma in Engineering (Running)');
  const [mode, setMode] = useState<LearningMode>('Campus (Barishal)');
  const [shift, setShift] = useState<CourseRegistration['shift']>('Afternoon (3:00 PM)');
  const [paymentPreference, setPaymentPreference] = useState<PaymentPreference>(
    'Campus Admission Desk'
  );
  const [transactionNote, setTransactionNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [lastCreated, setLastCreated] = useState<CourseRegistration | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Seminar form state
  const [seminarId, setSeminarId] = useState(FREE_SEMINARS[0].id);
  const [semName, setSemName] = useState('');
  const [semPhone, setSemPhone] = useState('');
  const [semEmail, setSemEmail] = useState('');
  const [semError, setSemError] = useState<string | null>(null);
  const [semSuccess, setSemSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedCourse.modes.includes(mode)) {
      setMode(selectedCourse.modes[0]);
    }
  }, [selectedCourse, mode]);

  const activeFee =
    mode === 'Live Online' && selectedCourse.onlineFee
      ? selectedCourse.onlineFee
      : selectedCourse.campusFee;

  const handleCourseSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s-]/g, '');
    const trimmedEmail = email.trim();

    if (trimmedName.length < 3) {
      setFormError('Please enter your full name (at least 3 characters).');
      return;
    }
    if (!BD_PHONE_REGEX.test(cleanedPhone)) {
      setFormError('Enter a valid Bangladesh mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const newRegistration: CourseRegistration = {
      id: generateRegistrationId(),
      submittedAt: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      courseId: selectedCourse.id,
      courseTitle: selectedCourse.title,
      courseCode: selectedCourse.code,
      fullName: trimmedName,
      phone: cleanedPhone,
      email: trimmedEmail,
      education,
      mode,
      shift,
      paymentPreference,
      transactionNote: transactionNote.trim() || undefined,
      feeAmount: activeFee,
      status:
        paymentPreference === 'bKash / Nagad Reference' && transactionNote.trim()
          ? 'Pending Desk Confirmation'
          : 'Seat Requested',
    };

    onSubmitRegistration(newRegistration);
    setLastCreated(newRegistration);
    setFullName('');
    setPhone('');
    setEmail('');
    setTransactionNote('');
  };

  const handleSeminarSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSemError(null);
    setSemSuccess(null);

    const seminar = FREE_SEMINARS.find((s) => s.id === seminarId) ?? FREE_SEMINARS[0];
    const cleanedPhone = semPhone.replace(/[\s-]/g, '');

    if (semName.trim().length < 3) {
      setSemError('Please enter your full name.');
      return;
    }
    if (!BD_PHONE_REGEX.test(cleanedPhone)) {
      setSemError('Enter a valid Bangladesh mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    if (!EMAIL_REGEX.test(semEmail.trim())) {
      setSemError('Please enter a valid email address.');
      return;
    }

    const booking: SeminarBooking = {
      id: `SEM-${Math.floor(1000 + Math.random() * 9000)}`,
      seminarId: seminar.id,
      seminarTitle: seminar.title,
      date: seminar.date,
      time: seminar.time,
      fullName: semName.trim(),
      phone: cleanedPhone,
      email: semEmail.trim(),
      bookedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    onSubmitSeminarBooking(booking);
    setSemSuccess(`Seat reserved (${booking.id}) for ${seminar.title}.`);
    setSemName('');
    setSemPhone('');
    setSemEmail('');
  };

  const handleCopyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored safely
    }
  };

  return (
    <section id="admissions" className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0093e0] mb-2">Admissions &amp; Registration</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Reserve your batch seat online
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Submit your course registration, book a free Friday seminar, or review your saved
              admission slips. All entries are stored locally in your browser on this frontend site.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => onTabChange('course')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'course'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Course Registration
            </button>
            <button
              type="button"
              onClick={() => onTabChange('seminar')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'seminar'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Free Seminar
            </button>
            <button
              type="button"
              onClick={() => onTabChange('history')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                activeTab === 'history'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Saved ({registrations.length + seminarBookings.length})
            </button>
          </div>
        </div>

        {/* Tab 1: Course Registration */}
        {activeTab === 'course' && (
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form onSubmit={handleCourseSubmit} className="lg:col-span-7 space-y-5" noValidate>
              {lastCreated && (
                <div className="p-4 bg-[#eaf6ff] border border-[#04a9ff]/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0093e0]">
                      Registration saved — {lastCreated.id}
                    </p>
                    <p className="text-xs text-slate-700 mt-1">
                      {lastCreated.courseTitle} ({lastCreated.mode}) ·{' '}
                      <span className="font-mono">{formatBdt(lastCreated.feeAmount)}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onTabChange('history')}
                      className="px-3 py-1.5 text-xs font-semibold text-[#0093e0] bg-white border border-[#04a9ff]/30 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                    >
                      View Admission Slip
                    </button>
                    <button
                      type="button"
                      onClick={() => setLastCreated(null)}
                      className="px-2 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="reg-course" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Select Course or Attachment Track
                </label>
                <select
                  id="reg-course"
                  value={selectedCourseId}
                  onChange={(e) => onCourseChange(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-[#04a9ff] focus:ring-2 focus:ring-[#04a9ff]/15"
                >
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.code} — {course.title} ({formatBdt(course.campusFee)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Student Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Toufiqul Islam"
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#04a9ff] focus:ring-2 focus:ring-[#04a9ff]/15"
                  />
                </div>
                <div>
                  <label htmlFor="reg-phone" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Mobile Number (BD)
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:border-[#04a9ff] focus:ring-2 focus:ring-[#04a9ff]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#04a9ff] focus:ring-2 focus:ring-[#04a9ff]/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-education"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Current Qualification
                  </label>
                  <select
                    id="reg-education"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-[#04a9ff]"
                  >
                    <option>Diploma in Engineering (Running)</option>
                    <option>Diploma in Engineering (Graduate)</option>
                    <option>SSC / Vocational</option>
                    <option>HSC</option>
                    <option>Honours / BSc Student</option>
                    <option>Working Professional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="reg-mode" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Learning Mode
                  </label>
                  <select
                    id="reg-mode"
                    value={mode}
                    onChange={(e) => setMode(e.target.value as LearningMode)}
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-[#04a9ff]"
                  >
                    {selectedCourse.modes.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="reg-shift" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Preferred Batch Shift
                  </label>
                  <select
                    id="reg-shift"
                    value={shift}
                    onChange={(e) => setShift(e.target.value as CourseRegistration['shift'])}
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-[#04a9ff]"
                  >
                    <option>Morning (9:30 AM)</option>
                    <option>Afternoon (3:00 PM)</option>
                    <option>Evening / Weekend (6:30 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-payment"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Fee Settlement Preference
                </label>
                <select
                  id="reg-payment"
                  value={paymentPreference}
                  onChange={(e) => setPaymentPreference(e.target.value as PaymentPreference)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:border-[#04a9ff]"
                >
                  <option>Campus Admission Desk</option>
                  <option>bKash / Nagad Reference</option>
                  <option>Two-Step Installment Plan</option>
                </select>
              </div>

              {paymentPreference === 'bKash / Nagad Reference' && (
                <div>
                  <label htmlFor="reg-trx" className="block text-sm font-medium text-slate-800 mb-1.5">
                    Transaction Reference (Optional)
                  </label>
                  <input
                    id="reg-trx"
                    type="text"
                    value={transactionNote}
                    onChange={(e) => setTransactionNote(e.target.value)}
                    placeholder="Enter TrxID or sender last 4 digits"
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:border-[#04a9ff]"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto h-11 px-7 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer"
              >
                Submit Course Registration
              </button>
            </form>

            {/* Right Summary Column */}
            <aside className="lg:col-span-5 bg-[#F7F8F7] border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <p className="text-xs font-mono text-slate-500">
                  {selectedCourse.code} · {selectedCourse.category}
                </p>
                <h3
                  className="mt-1 text-xl font-bold text-slate-900 leading-snug"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {selectedCourse.title}
                </h3>
              </div>

              <div className="space-y-2.5 text-sm border-y border-slate-200 py-4 tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Duration</span>
                  <span className="font-medium text-slate-900">{selectedCourse.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Next Batch Starts</span>
                  <span className="font-medium text-slate-900">{selectedCourse.nextBatchDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Delivery Mode</span>
                  <span className="font-medium text-slate-900">{mode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Regular Tuition</span>
                  <span className="font-mono text-slate-400 line-through">
                    {formatBdt(selectedCourse.regularFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Payable Tuition</span>
                  <span className="font-mono text-xl font-bold text-[#0093e0]">
                    {formatBdt(activeFee)}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-600 leading-relaxed space-y-2">
                <p>
                  <strong className="text-slate-900">Admission Desk:</strong>{' '}
                  {INSTITUTE_INFO.addressDisplay}
                </p>
                <p>
                  <strong className="text-slate-900">Office Hours:</strong>{' '}
                  {INSTITUTE_INFO.officeHours}
                </p>
                <p>
                  This frontend portal generates a printable Registration ID immediately and stores
                  your application in this browser so you can show it at the admission desk.
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* Tab 2: Free Seminar Booking */}
        {activeTab === 'seminar' && (
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {FREE_SEMINARS.map((seminar) => {
                const isSelected = seminar.id === seminarId;
                return (
                  <button
                    key={seminar.id}
                    type="button"
                    onClick={() => setSeminarId(seminar.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#eaf6ff] border-[#04a9ff]'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {seminar.date} · {seminar.time}
                      </span>
                      <span className="tabular-nums">{seminar.seatsAvailable} seats</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-slate-900">{seminar.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{seminar.topic}</p>
                    <p className="mt-2 text-xs text-slate-500">
                      Speaker: {seminar.speaker} · {seminar.format}
                    </p>
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={handleSeminarSubmit}
              className="lg:col-span-5 bg-[#F7F8F7] border border-slate-200 rounded-xl p-6 space-y-4"
              noValidate
            >
              <h3
                className="text-lg font-bold text-slate-900"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Book a free seminar seat
              </h3>

              {semSuccess && (
                <div className="p-3 bg-[#eaf6ff] border border-[#04a9ff]/30 rounded-lg text-xs text-[#0093e0] font-medium">
                  {semSuccess}
                </div>
              )}
              {semError && (
                <div
                  role="alert"
                  className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800"
                >
                  {semError}
                </div>
              )}

              <div>
                <label htmlFor="sem-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  id="sem-name"
                  type="text"
                  required
                  value={semName}
                  onChange={(e) => setSemName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-sm focus:border-[#04a9ff]"
                />
              </div>
              <div>
                <label htmlFor="sem-phone" className="block text-xs font-medium text-slate-700 mb-1">
                  Mobile Number
                </label>
                <input
                  id="sem-phone"
                  type="tel"
                  required
                  value={semPhone}
                  onChange={(e) => setSemPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-sm font-mono focus:border-[#04a9ff]"
                />
              </div>
              <div>
                <label htmlFor="sem-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  id="sem-email"
                  type="email"
                  required
                  value={semEmail}
                  onChange={(e) => setSemEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-sm focus:border-[#04a9ff]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Confirm Free Seat
              </button>
            </form>
          </div>
        )}

        {/* Tab 3: Saved Registrations & Slips */}
        {activeTab === 'history' && (
          <div className="pt-8 space-y-8">
            {registrations.length === 0 && seminarBookings.length === 0 ? (
              <div className="p-10 bg-[#F7F8F7] border border-slate-200 rounded-xl text-center">
                <h3 className="text-lg font-semibold text-slate-900">
                  No saved registrations yet
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Register for any diploma, industrial attachment, or free seminar to keep your
                  admission slip here.
                </p>
                <button
                  type="button"
                  onClick={() => onTabChange('course')}
                  className="mt-5 px-5 py-2.5 bg-[#04a9ff] text-white text-sm font-semibold rounded-lg hover:bg-[#0093e0] cursor-pointer"
                >
                  Open Registration Form
                </button>
              </div>
            ) : (
              <>
                {registrations.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-bold text-slate-900">Course Registrations</h3>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        Print Slips
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {registrations.map((reg) => (
                        <div
                          key={reg.id}
                          className="p-5 bg-[#F7F8F7] border border-slate-200 rounded-xl flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-mono text-sm font-semibold text-[#0093e0]">
                                {reg.id}
                              </span>
                              <span className="text-xs text-slate-600">{reg.status}</span>
                            </div>
                            <h4 className="font-bold text-slate-900 leading-snug">
                              {reg.courseTitle}
                            </h4>
                            <p className="text-xs text-slate-600">
                              {reg.fullName} · {reg.phone} · {reg.education}
                            </p>
                            <p className="text-xs text-slate-600">
                              {reg.mode} · {reg.shift} · {reg.paymentPreference}
                            </p>
                            <p className="text-xs text-slate-500 font-mono tabular-nums">
                              Submitted {reg.submittedAt} · Tuition {formatBdt(reg.feeAmount)}
                            </p>
                          </div>

                          <div className="no-print pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopyId(reg.id)}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-[#0093e0] cursor-pointer"
                            >
                              {copiedId === reg.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#0093e0]" />
                                  Copied ID
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  Copy ID
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteRegistration(reg.id)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {seminarBookings.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-900">Seminar Reservations</h3>
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                      {seminarBookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {booking.seminarTitle}
                            </p>
                            <p className="text-xs text-slate-600 mt-0.5">
                              {booking.id} · {booking.fullName} · {booking.date} ({booking.time})
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteSeminarBooking(booking.id)}
                            className="no-print text-xs font-medium text-slate-500 hover:text-red-700 cursor-pointer self-start sm:self-center"
                          >
                            Cancel seat
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
