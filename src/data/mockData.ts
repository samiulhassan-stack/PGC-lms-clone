import { Student, Teacher, Course, Assignment, Notice, Result, Event, ClassSchedule } from '../types';

// Mock Students
export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Hassan Ali',
    email: 'hassan.ali@pgc.edu.pk',
    role: 'student',
    rollNumber: 'PGC-CS-2023-001',
    semester: 6,
    batch: '2021-2025',
    department: 'Computer Science',
    cgpa: 3.78,
    attendance: 92,
    phone: '+92 300 1234567',
    address: 'Lahore, Punjab',
    parentContact: '+92 300 7654321',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: '2',
    name: 'Fatima Khan',
    email: 'fatima.khan@pgc.edu.pk',
    role: 'student',
    rollNumber: 'PGC-CS-2023-002',
    semester: 6,
    batch: '2021-2025',
    department: 'Computer Science',
    cgpa: 3.92,
    attendance: 95,
    phone: '+92 301 2345678',
    address: 'Lahore, Punjab',
    parentContact: '+92 301 8765432',
    avatar: 'https://i.pravatar.cc/150?img=2'
  }
];

// Mock Teachers
export const mockTeachers: Teacher[] = [
  {
    id: '1',
    name: 'Dr. Ali Ahmad',
    email: 'ali.ahmad@pgc.edu.pk',
    role: 'teacher',
    employeeId: 'PGC-T-001',
    department: 'Computer Science',
    qualification: 'PhD Computer Science',
    experience: 12,
    subjects: ['React Native', 'Mobile App Development', 'Software Engineering'],
    phone: '+92 300 1111111',
    address: 'Lahore, Punjab',
    avatar: 'https://i.pravatar.cc/150?img=11'
  },
  {
    id: '2',
    name: 'Prof. Hamza Sheikh',
    email: 'hamza.sheikh@pgc.edu.pk',
    role: 'teacher',
    employeeId: 'PGC-T-002',
    department: 'Computer Science',
    qualification: 'MS Database Systems',
    experience: 8,
    subjects: ['Database Systems', 'Data Structures', 'Algorithms'],
    phone: '+92 300 2222222',
    address: 'Lahore, Punjab',
    avatar: 'https://i.pravatar.cc/150?img=12'
  }
];

// Mock Courses
export const mockCourses: Course[] = [
  {
    id: '1',
    name: 'React Native Development',
    code: 'CS-401',
    creditHours: 3,
    department: 'Computer Science',
    semester: 6,
    teacher: 'Dr. Ali Ahmad',
    description: 'Learn to build cross-platform mobile applications using React Native framework',
    schedule: [
      { day: 'Monday', startTime: '09:00 AM', endTime: '10:30 AM', room: 'CS-Lab-1', type: 'lecture' },
      { day: 'Wednesday', startTime: '11:00 AM', endTime: '01:00 PM', room: 'CS-Lab-2', type: 'lab' },
      { day: 'Friday', startTime: '09:00 AM', endTime: '10:30 AM', room: 'CS-Lab-1', type: 'lecture' }
    ]
  },
  {
    id: '2',
    name: 'Database Systems',
    code: 'CS-301',
    creditHours: 4,
    department: 'Computer Science',
    semester: 6,
    teacher: 'Prof. Hamza Sheikh',
    description: 'Comprehensive study of database design, implementation, and management',
    schedule: [
      { day: 'Tuesday', startTime: '10:00 AM', endTime: '11:30 AM', room: 'Room-101', type: 'lecture' },
      { day: 'Thursday', startTime: '02:00 PM', endTime: '04:00 PM', room: 'DB-Lab', type: 'lab' },
      { day: 'Saturday', startTime: '10:00 AM', endTime: '11:30 AM', room: 'Room-101', type: 'lecture' }
    ]
  },
  {
    id: '3',
    name: 'Software Engineering',
    code: 'CS-302',
    creditHours: 3,
    department: 'Computer Science',
    semester: 6,
    teacher: 'Dr. Ali Ahmad',
    description: 'Principles and practices of software development lifecycle',
    schedule: [
      { day: 'Monday', startTime: '02:00 PM', endTime: '03:30 PM', room: 'Room-201', type: 'lecture' },
      { day: 'Wednesday', startTime: '02:00 PM', endTime: '03:30 PM', room: 'Room-201', type: 'lecture' },
    ]
  },
  {
    id: '4',
    name: 'Data Structures & Algorithms',
    code: 'CS-201',
    creditHours: 4,
    department: 'Computer Science',
    semester: 6,
    teacher: 'Prof. Hamza Sheikh',
    description: 'Fundamental data structures and algorithmic techniques',
    schedule: [
      { day: 'Tuesday', startTime: '08:00 AM', endTime: '09:30 AM', room: 'Room-102', type: 'lecture' },
      { day: 'Thursday', startTime: '09:00 AM', endTime: '11:00 AM', room: 'CS-Lab-3', type: 'lab' },
    ]
  }
];

// Mock Assignments
export const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Mobile App UI Design',
    description: 'Design and implement a complete UI for a mobile application using React Native components',
    courseId: '1',
    courseName: 'React Native Development',
    dueDate: '2026-07-15',
    totalMarks: 100,
    status: 'pending',
    attachments: ['assignment_guidelines.pdf']
  },
  {
    id: '2',
    title: 'Database Schema Design',
    description: 'Create a normalized database schema for an e-commerce application',
    courseId: '2',
    courseName: 'Database Systems',
    dueDate: '2026-07-12',
    totalMarks: 80,
    status: 'submitted',
    submittedAt: '2026-07-10',
    marks: 72,
    feedback: 'Good work! Minor improvements needed in normalization.',
    attachments: ['schema_requirements.pdf']
  },
  {
    id: '3',
    title: 'SDLC Documentation',
    description: 'Prepare complete software development lifecycle documentation for a given project',
    courseId: '3',
    courseName: 'Software Engineering',
    dueDate: '2026-07-20',
    totalMarks: 120,
    status: 'pending'
  }
];

// Mock Notices
export const mockNotices: Notice[] = [
  {
    id: '1',
    title: 'Mid-Term Examination Schedule Released',
    content: 'The mid-term examination schedule for all departments has been released. Please check your student portal for detailed timings and venues.',
    type: 'exam',
    publishedBy: 'Academic Office',
    publishedAt: '2026-07-05',
    targetAudience: 'students',
    attachments: ['midterm_schedule.pdf']
  },
  {
    id: '2',
    title: 'Annual Sports Day - Registration Open',
    content: 'Registration for Annual Sports Day is now open. Students can register for various events through the sports department office or online portal.',
    type: 'event',
    publishedBy: 'Sports Department',
    publishedAt: '2026-07-06',
    targetAudience: 'all',
    attachments: ['sports_day_events.pdf']
  },
  {
    id: '3',
    title: 'Library Renovation Notice',
    content: 'The main library will be closed for renovation from July 10-15. Students can access books from the auxiliary library during this period.',
    type: 'general',
    publishedBy: 'Library Administration',
    publishedAt: '2026-07-07',
    targetAudience: 'all'
  }
];

// Mock Results
export const mockResults: Result[] = [
  {
    id: '1',
    studentId: '1',
    courseId: '1',
    courseName: 'React Native Development',
    examType: 'mid',
    totalMarks: 100,
    obtainedMarks: 85,
    grade: 'A',
    gpa: 3.7,
    publishedAt: '2026-06-15'
  },
  {
    id: '2',
    studentId: '1',
    courseId: '2',
    courseName: 'Database Systems',
    examType: 'mid',
    totalMarks: 100,
    obtainedMarks: 92,
    grade: 'A+',
    gpa: 4.0,
    publishedAt: '2026-06-15'
  },
  {
    id: '3',
    studentId: '1',
    courseId: '3',
    courseName: 'Software Engineering',
    examType: 'quiz',
    totalMarks: 50,
    obtainedMarks: 45,
    grade: 'A',
    gpa: 3.7,
    publishedAt: '2026-06-20'
  }
];

// Mock Events
export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Symposium 2026',
    description: 'Annual technology symposium featuring latest trends in AI, Machine Learning, and Mobile Development',
    date: '2026-07-25',
    time: '09:00 AM',
    location: 'Main Auditorium',
    type: 'seminar',
    organizer: 'Computer Science Department',
    image: 'https://picsum.photos/400/200?random=1'
  },
  {
    id: '2',
    title: 'Programming Contest',
    description: 'Inter-departmental programming contest with exciting prizes',
    date: '2026-07-18',
    time: '10:00 AM',
    location: 'Computer Lab Block',
    type: 'competition',
    organizer: 'CS Society',
    image: 'https://picsum.photos/400/200?random=2'
  },
  {
    id: '3',
    title: 'Cultural Night',
    description: 'Annual cultural celebration with performances, food stalls, and activities',
    date: '2026-08-05',
    time: '06:00 PM',
    location: 'College Ground',
    type: 'social',
    organizer: 'Student Affairs',
    image: 'https://picsum.photos/400/200?random=3'
  }
];

// Helper functions
export const getCurrentUser = (): Student => mockStudents[0];

export const getCoursesByStudent = (studentId: string): Course[] => {
  return mockCourses; // In real app, filter by student enrollment
};

export const getAssignmentsByStudent = (studentId: string): Assignment[] => {
  return mockAssignments; // In real app, filter by student enrollment
};

export const getResultsByStudent = (studentId: string): Result[] => {
  return mockResults.filter(result => result.studentId === studentId);
};

export const getPendingAssignments = (studentId: string): Assignment[] => {
  return mockAssignments.filter(assignment => assignment.status === 'pending');
};

export const getRecentNotices = (limit: number = 5): Notice[] => {
  return mockNotices.slice(0, limit);
};

export const getUpcomingEvents = (limit: number = 3): Event[] => {
  return mockEvents.slice(0, limit);
};