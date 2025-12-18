export interface Student {
  id: string;
  name: string;
  fatherName: string;
  cnic: string; // Guardian CNIC
  class: string;
  section: string;
  rollNo: string;
  admissionDate: string;
  monthlyFee: number;
  contactNumber: string;
  address: string;
  photo?: string; // Base64
  dateOfBirth?: string;
  previousSchool?: string;
}

export interface FeeTransaction {
  id: string;
  studentId: string;
  amount: number;
  month: string; // Format: YYYY-MM
  date: string;
  type: 'Tuition' | 'Admission' | 'Exam' | 'Other';
  status: 'Paid' | 'Partial';
}

export interface AttendanceRecord {
  date: string; // YYYY-MM-DD
  records: {
    [studentId: string]: 'Present' | 'Absent' | 'Late' | 'Leave';
  };
}

export interface Exam {
  id: string;
  title: string;
  date: string;
  class: string;
  subjects: Subject[];
}

export interface Subject {
  id: string;
  name: string;
  totalMarks: number;
}

export interface Result {
  examId: string;
  studentId: string;
  marks: {
    [subjectId: string]: number;
  };
}

export interface AppSettings {
  schoolName: string;
  schoolAddress?: string;
  schoolContact?: string;
  schoolLogo?: string; // Base64
  principalSignature?: string; // Base64
  controllerExamsSignature?: string; // Base64
  accountantSignature?: string; // Base64
  watermark?: string; // Base64 (Dedicated Result Card Watermark)
}

export interface AppState {
  students: Student[];
  fees: FeeTransaction[];
  attendance: AttendanceRecord[];
  exams: Exam[];
  results: Result[];
  session: string;
  settings: AppSettings;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  REGISTRATION = 'REGISTRATION',
  STUDENTS = 'STUDENTS',
  FEES = 'FEES',
  ATTENDANCE = 'ATTENDANCE',
  EXAMS = 'EXAMS',
  ID_CARDS = 'ID_CARDS',
  SETTINGS = 'SETTINGS',
}