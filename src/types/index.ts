// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatar?: string;
  phone?: string;
  address?: string;
}

export interface Student extends User {
  rollNumber: string;
  semester: number;
  batch: string;
  department: string;
  cgpa: number;
  attendance: number;
  parentContact?: string;
}

export interface Teacher extends User {
  employeeId: string;
  department: string;
  qualification: string;
  experience: number;
  subjects: string[];
}

export interface Admin extends User {
  employeeId: string;
  permissions: string[];
}

// Academic Types
export interface Course {
  id: string;
  name: string;
  code: string;
  creditHours: number;
  department: string;
  semester: number;
  teacher: string;
  description?: string;
  schedule: ClassSchedule[];
}

export interface ClassSchedule {
  day: string;
  startTime: string;
  endTime: string;
  room: string;
  type: 'lecture' | 'lab' | 'tutorial';
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  courseId: string;
  courseName: string;
  dueDate: string;
  totalMarks: number;
  status: 'pending' | 'submitted' | 'graded';
  submittedAt?: string;
  marks?: number;
  feedback?: string;
  attachments?: string[];
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  type: 'general' | 'academic' | 'exam' | 'event' | 'urgent';
  publishedBy: string;
  publishedAt: string;
  targetAudience: 'all' | 'students' | 'teachers';
  attachments?: string[];
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  markedBy: string;
}

export interface Result {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  examType: 'mid' | 'final' | 'quiz' | 'assignment';
  totalMarks: number;
  obtainedMarks: number;
  grade: string;
  gpa: number;
  publishedAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'seminar' | 'workshop' | 'competition' | 'social' | 'academic';
  organizer: string;
  image?: string;
}

// Navigation Types
export type AuthStackParamList = {
  Welcome: undefined;
  RoleSelection: undefined;
  Login: { role: string };
  ForgotPassword: undefined;
};

export type StudentStackParamList = {
  Dashboard: undefined;
  Profile: undefined;
  Courses: undefined;
  CourseDetail: { courseId: string };
  Assignments: undefined;
  AssignmentDetail: { assignmentId: string };
  Attendance: undefined;
  Results: undefined;
  Notices: undefined;
  NoticeDetail: { noticeId: string };
  Timetable: undefined;
  Events: undefined;
  EventDetail: { eventId: string };
  Settings: undefined;
};

export type TeacherStackParamList = {
  Dashboard: undefined;
  Profile: undefined;
  Courses: undefined;
  CourseDetail: { courseId: string };
  Students: undefined;
  StudentDetail: { studentId: string };
  Attendance: undefined;
  MarkAttendance: { courseId: string };
  Assignments: undefined;
  CreateAssignment: undefined;
  AssignmentDetail: { assignmentId: string };
  Results: undefined;
  PostResult: undefined;
  Notices: undefined;
  CreateNotice: undefined;
  Timetable: undefined;
  Settings: undefined;
};

export type AdminStackParamList = {
  Dashboard: undefined;
  Profile: undefined;
  Students: undefined;
  Teachers: undefined;
  Courses: undefined;
  Departments: undefined;
  Notices: undefined;
  Events: undefined;
  Reports: undefined;
  Settings: undefined;
  UserDetail: { userId: string; userType: 'student' | 'teacher' };
  CreateUser: { userType: 'student' | 'teacher' };
  CreateCourse: undefined;
  CreateEvent: undefined;
};