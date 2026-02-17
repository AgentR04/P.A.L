import { Phase, PhaseType, Task, TaskStatus } from '../types/onboarding';

// Default onboarding phases configuration
export const DEFAULT_PHASES: Phase[] = [
  {
    id: 'docs',
    name: 'Document Verification',
    description: 'Upload and verify all required documents for admission',
    orderIndex: 1,
    isLocked: false,
    completionPercentage: 0,
    tasks: [
      {
        id: 'docs-1',
        title: 'Upload 10th Marksheet',
        description: 'Upload clear scanned copy or photo of your 10th standard marksheet',
        phase: 'docs',
        status: 'not-started',
        deadline: '', // Set dynamically
        isRequired: true,
        orderIndex: 1,
        documentType: '10th_marksheet'
      },
      {
        id: 'docs-2',
        title: 'Upload 12th Marksheet',
        description: 'Upload clear scanned copy or photo of your 12th standard marksheet',
        phase: 'docs',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 2,
        documentType: '12th_marksheet'
      },
      {
        id: 'docs-3',
        title: 'Upload Transfer Certificate',
        description: 'Upload your original transfer certificate from previous institution',
        phase: 'docs',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 3,
        documentType: 'transfer_certificate'
      },
      {
        id: 'docs-4',
        title: 'Upload Aadhar Card',
        description: 'Upload clear copy of your Aadhar card (front and back)',
        phase: 'docs',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 4,
        documentType: 'aadhar_card'
      },
      {
        id: 'docs-5',
        title: 'Upload Passport Photo',
        description: 'Upload recent passport size photograph (white background)',
        phase: 'docs',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 5,
        documentType: 'photo'
      },
      {
        id: 'docs-6',
        title: 'Upload Character Certificate',
        description: 'Upload character certificate from previous institution',
        phase: 'docs',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 6,
        documentType: 'character_certificate'
      }
    ]
  },
  {
    id: 'fees',
    name: 'Fee Payment',
    description: 'Complete fee payment and submit proof',
    orderIndex: 2,
    isLocked: true,
    completionPercentage: 0,
    tasks: [
      {
        id: 'fees-1',
        title: 'Review Fee Structure',
        description: 'Download and review your semester fee structure',
        phase: 'fees',
        status: 'not-started',
        isRequired: true,
        orderIndex: 1
      },
      {
        id: 'fees-2',
        title: 'Complete Online Payment',
        description: 'Pay semester fees through the payment portal',
        phase: 'fees',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 2
      },
      {
        id: 'fees-3',
        title: 'Submit Payment Receipt',
        description: 'Upload payment receipt and transaction details',
        phase: 'fees',
        status: 'not-started',
        isRequired: true,
        orderIndex: 3
      },
      {
        id: 'fees-4',
        title: 'Verify Fee Clearance',
        description: 'Wait for admin verification of your fee payment',
        phase: 'fees',
        status: 'not-started',
        isRequired: true,
        orderIndex: 4
      }
    ]
  },
  {
    id: 'hostel',
    name: 'Hostel Allocation',
    description: 'Complete hostel registration and room allotment',
    orderIndex: 3,
    isLocked: true,
    completionPercentage: 0,
    tasks: [
      {
        id: 'hostel-1',
        title: 'Fill Hostel Application',
        description: 'Complete hostel accommodation application form',
        phase: 'hostel',
        status: 'not-started',
        isRequired: true,
        orderIndex: 1
      },
      {
        id: 'hostel-2',
        title: 'Review Hostel Rules',
        description: 'Read and acknowledge hostel rules and regulations',
        phase: 'hostel',
        status: 'not-started',
        isRequired: true,
        orderIndex: 2
      },
      {
        id: 'hostel-3',
        title: 'Get Room Allotment',
        description: 'Receive your hostel block and room number',
        phase: 'hostel',
        status: 'not-started',
        isRequired: true,
        orderIndex: 3
      },
      {
        id: 'hostel-4',
        title: 'Submit Medical Certificate',
        description: 'Upload medical fitness certificate for hostel admission',
        phase: 'hostel',
        status: 'not-started',
        isRequired: true,
        orderIndex: 4
      },
      {
        id: 'hostel-5',
        title: 'Complete Check-in',
        description: 'Visit hostel office and complete check-in formalities',
        phase: 'hostel',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 5
      }
    ]
  },
  {
    id: 'academics',
    name: 'Academic Setup',
    description: 'Complete course registration and academic preparations',
    orderIndex: 4,
    isLocked: true,
    completionPercentage: 0,
    tasks: [
      {
        id: 'academics-1',
        title: 'Attend Orientation Session',
        description: 'Attend mandatory orientation program on campus',
        phase: 'academics',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 1
      },
      {
        id: 'academics-2',
        title: 'Download Syllabus',
        description: 'Download your branch syllabus and course structure',
        phase: 'academics',
        status: 'not-started',
        isRequired: true,
        orderIndex: 2
      },
      {
        id: 'academics-3',
        title: 'Register Courses',
        description: 'Complete course registration for first semester',
        phase: 'academics',
        status: 'not-started',
        deadline: '',
        isRequired: true,
        orderIndex: 3
      },
      {
        id: 'academics-4',
        title: 'Get Student ID Card',
        description: 'Collect your physical student ID card from admin office',
        phase: 'academics',
        status: 'not-started',
        isRequired: true,
        orderIndex: 4
      },
      {
        id: 'academics-5',
        title: 'Setup LMS Account',
        description: 'Activate your Learning Management System account',
        phase: 'academics',
        status: 'not-started',
        isRequired: true,
        orderIndex: 5
      },
      {
        id: 'academics-6',
        title: 'Meet Your Mentor',
        description: 'Have your first meeting with assigned faculty mentor',
        phase: 'academics',
        status: 'not-started',
        isRequired: true,
        orderIndex: 6
      }
    ]
  }
];

// Helper function to calculate phase completion
export function calculatePhaseCompletion(phase: Phase): number {
  if (phase.tasks.length === 0) return 0;
  const completedTasks = phase.tasks.filter(t => t.status === 'completed').length;
  return Math.round((completedTasks / phase.tasks.length) * 100);
}

// Helper function to calculate overall journey progress
export function calculateOverallProgress(phases: Phase[]): number {
  const totalTasks = phases.reduce((sum, phase) => sum + phase.tasks.length, 0);
  const completedTasks = phases.reduce(
    (sum, phase) => sum + phase.tasks.filter(t => t.status === 'completed').length,
    0
  );
  return totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
}

// Helper function to unlock next phase
export function unlockNextPhase(phases: Phase[], completedPhaseId: PhaseType): Phase[] {
  const updatedPhases = [...phases];
  const currentPhaseIndex = updatedPhases.findIndex(p => p.id === completedPhaseId);
  
  if (currentPhaseIndex !== -1 && currentPhaseIndex < updatedPhases.length - 1) {
    updatedPhases[currentPhaseIndex + 1].isLocked = false;
  }
  
  return updatedPhases;
}

// Helper function to check if task is overdue
export function isTaskOverdue(task: Task): boolean {
  if (!task.deadline || task.status === 'completed') return false;
  return new Date(task.deadline) < new Date();
}

// Helper function to get task status with deadline check
export function getTaskStatus(task: Task): TaskStatus {
  if (task.status === 'completed') return 'completed';
  if (isTaskOverdue(task)) return 'overdue';
  return task.status;
}

// Document type labels
export const DOCUMENT_TYPE_LABELS: Record<string, string> = {
  '10th_marksheet': '10th Marksheet',
  '12th_marksheet': '12th Marksheet',
  'transfer_certificate': 'Transfer Certificate',
  'aadhar_card': 'Aadhar Card',
  'photo': 'Passport Photo',
  'character_certificate': 'Character Certificate',
  'income_certificate': 'Income Certificate',
  'caste_certificate': 'Caste Certificate',
  'domicile_certificate': 'Domicile Certificate'
};
