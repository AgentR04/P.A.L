// Core onboarding types for P.A.L. system

export type PhaseType = 'docs' | 'fees' | 'hostel' | 'academics';

export type TaskStatus = 'not-started' | 'in-progress' | 'completed' | 'overdue';

export type TrafficLightStatus = 'green' | 'yellow' | 'red';

export type DocumentType = 
  | '10th_marksheet'
  | '12th_marksheet'
  | 'transfer_certificate'
  | 'aadhar_card'
  | 'photo'
  | 'character_certificate'
  | 'income_certificate'
  | 'caste_certificate'
  | 'domicile_certificate';

export interface Task {
  id: string;
  title: string;
  description: string;
  phase: PhaseType;
  status: TaskStatus;
  deadline?: string; // ISO date string
  isRequired: boolean;
  orderIndex: number;
  documentType?: DocumentType;
  completedAt?: string;
}

export interface Phase {
  id: PhaseType;
  name: string;
  description: string;
  orderIndex: number;
  isLocked: boolean;
  completionPercentage: number;
  tasks: Task[];
}

export interface OnboardingJourney {
  studentId: string;
  currentPhase: PhaseType;
  overallProgress: number;
  phases: Phase[];
  startedAt: string;
  estimatedCompletionDate?: string;
}

export interface UploadedDocument {
  id: string;
  studentId: string;
  documentType: DocumentType;
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
  verificationStatus: TrafficLightStatus;
  extractedData?: Record<string, any>;
  discrepancies?: string[];
  reviewedBy?: string;
  reviewedAt?: string;
  rejectionReason?: string;
}

export interface Student {
  id: string;
  admissionNumber: string;
  name: string;
  email: string;
  mobile: string;
  branch: string;
  hostelBlock?: string;
  isDayScholar: boolean;
  registeredAt: string;
  lastActive: string;
  onboardingJourney: OnboardingJourney;
  mentorId?: string;
}

export interface NotificationPreferences {
  whatsapp: boolean;
  email: boolean;
  inApp: boolean;
  quietHoursStart?: string; // HH:mm format
  quietHoursEnd?: string;
}

export interface StudentProfile extends Student {
  interests?: string[];
  notificationPreferences: NotificationPreferences;
}
