export type UserRole = 'administrator' | 'curriculum_developer' | 'department_head' | 'committee_member' | 'public_viewer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  departmentId?: string;
  avatar?: string;
  createdAt: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface Program {
  id: string;
  name: string;
  code: string;
  level: 'Diploma' | 'BSc' | 'MSc' | 'PhD';
  departmentId: string;
  duration: string;
  status: 'Active' | 'Archived';
  description?: string;
  createdAt: string;
}

export interface Semester {
  id: string;
  programId: string;
  name: string;
  number: number;
}

export interface Course {
  id: string;
  semesterId: string;
  programId: string;
  title: string;
  code: string;
  creditHours: number;
  description: string;
  contactHours: number;
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  code: string;
  contactHours: number;
}

export interface Unit {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  learningOutcomes: string[];
}

export type DocumentStatus = 'Draft' | 'Submitted' | 'Under Review' | 'Approved' | 'Published' | 'Revision Requested' | 'Rejected';

export type DocumentType = 'Course Specification' | 'Module Guide' | 'Curriculum Framework' | 'Accreditation Document';

export interface CurriculumDocument {
  id: string;
  documentId: string;
  title: string;
  type: DocumentType;
  programId: string;
  departmentId: string;
  courseId?: string;
  currentVersion: number;
  status: DocumentStatus;
  submittedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface DocumentVersion {
  id: string;
  documentId: string;
  versionNumber: number;
  fileName: string;
  fileUrl: string;
  fileType: 'pdf' | 'docx';
  uploadedBy: string;
  uploadedAt: string;
  changeSummary: string;
}

export interface WorkflowStage {
  id: string;
  name: string;
  order: number;
  requiredRole: UserRole;
}

export interface WorkflowInstance {
  id: string;
  documentId: string;
  currentStageId: string;
  status: 'active' | 'completed' | 'rejected';
  startedAt: string;
  completedAt?: string;
}

export interface WorkflowStep {
  id: string;
  workflowInstanceId: string;
  stageId: string;
  stageName: string;
  action: 'approve' | 'reject' | 'revision' | 'submit' | 'pending';
  actorId?: string;
  actorName?: string;
  actorRole?: UserRole;
  comment?: string;
  timestamp?: string;
}

export interface ApprovalLog {
  id: string;
  documentId: string;
  actorId: string;
  actorName: string;
  actorRole: UserRole;
  action: 'submit' | 'approve' | 'reject' | 'revision' | 'comment';
  comment?: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
  documentId?: string;
  createdAt: string;
}

export interface StampedDocument {
  id: string;
  documentId: string;
  originalFileUrl: string;
  stampedFileUrl: string;
  institutionName: string;
  authority: string;
  approvalDate: string;
  verificationCode: string;
  verificationUrl: string;
  stampedAt: string;
}
