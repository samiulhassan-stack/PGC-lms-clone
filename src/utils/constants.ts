/**
 * App-wide constants
 */

export const APP_INFO = {
  NAME: 'Punjab College LMS',
  VERSION: '1.0.0',
  BUILD: '1',
  COPYRIGHT: '© 2026 Punjab College',
};

export const SUPPORT_INFO = {
  EMAIL: 'support@punjabcollege.edu.pk',
  PHONE: '+92-300-1234567',
  WEBSITE: 'www.punjabcollege.edu.pk',
  ADDRESS: 'Lahore, Punjab, Pakistan',
};

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const EXAM_TYPES = [
  { value: 'mid', label: 'Mid-Term' },
  { value: 'final', label: 'Final' },
  { value: 'quiz', label: 'Quiz' },
  { value: 'assignment', label: 'Assignment' },
];

export const NOTICE_TYPES = [
  { value: 'general', label: 'General', icon: '📢' },
  { value: 'academic', label: 'Academic', icon: '📚' },
  { value: 'exam', label: 'Exam', icon: '📝' },
  { value: 'event', label: 'Event', icon: '🎉' },
  { value: 'urgent', label: 'Urgent', icon: '🚨' },
];

export const EVENT_TYPES = [
  { value: 'seminar', label: 'Seminar', icon: '🎓' },
  { value: 'workshop', label: 'Workshop', icon: '🛠️' },
  { value: 'competition', label: 'Competition', icon: '🏆' },
  { value: 'social', label: 'Social', icon: '🎊' },
  { value: 'academic', label: 'Academic', icon: '📚' },
];

export const ATTENDANCE_STATUS = [
  { value: 'present', label: 'Present', color: '#4CAF50' },
  { value: 'absent', label: 'Absent', color: '#F44336' },
  { value: 'late', label: 'Late', color: '#FF9800' },
];

export const GRADE_SCALE = [
  { grade: 'A+', minPercentage: 85, gpa: 4.0 },
  { grade: 'A', minPercentage: 80, gpa: 3.7 },
  { grade: 'A-', minPercentage: 75, gpa: 3.3 },
  { grade: 'B+', minPercentage: 70, gpa: 3.0 },
  { grade: 'B', minPercentage: 65, gpa: 2.7 },
  { grade: 'B-', minPercentage: 60, gpa: 2.3 },
  { grade: 'C+', minPercentage: 55, gpa: 2.0 },
  { grade: 'C', minPercentage: 50, gpa: 1.7 },
  { grade: 'F', minPercentage: 0, gpa: 0.0 },
];

export const DEPARTMENTS = [
  'Computer Science',
  'Software Engineering',
  'Business Administration',
  'Commerce',
  'Pre-Engineering',
  'Pre-Medical',
  'Arts',
  'Sciences',
];

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export const CLASS_TYPES = [
  { value: 'lecture', label: 'Lecture' },
  { value: 'lab', label: 'Lab' },
  { value: 'tutorial', label: 'Tutorial' },
];

export const ASSIGNMENT_STATUS = [
  { value: 'pending', label: 'Pending', color: '#FF9800' },
  { value: 'submitted', label: 'Submitted', color: '#2196F3' },
  { value: 'graded', label: 'Graded', color: '#4CAF50' },
];

export const CREDIT_HOURS = [1, 2, 3, 4, 5, 6];

export const TIME_SLOTS = [
  '08:00 AM - 09:00 AM',
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 01:00 PM',
  '01:00 PM - 02:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
  '05:00 PM - 06:00 PM',
];

export const NOTIFICATION_TYPES = [
  'assignment',
  'exam',
  'result',
  'attendance',
  'notice',
  'event',
  'fee',
  'general',
];

export const USER_ROLES = [
  { value: 'student', label: 'Student', icon: '🎓' },
  { value: 'teacher', label: 'Teacher', icon: '👨‍🏫' },
  { value: 'admin', label: 'Admin', icon: '👨‍💼' },
];

export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'ur', label: 'Urdu' },
];