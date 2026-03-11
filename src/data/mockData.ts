import { User, Department, Program, Semester, Course, Module, Unit, CurriculumDocument, DocumentVersion, WorkflowStage, WorkflowInstance, WorkflowStep, ApprovalLog, Notification, StampedDocument } from '@/types';

export const departments: Department[] = [
  { id: 'dept-1', name: 'Information Technology', code: 'IT' },
  { id: 'dept-2', name: 'Electrical Engineering', code: 'EE' },
  { id: 'dept-3', name: 'Mechanical Engineering', code: 'ME' },
  { id: 'dept-4', name: 'Civil Engineering', code: 'CE' },
];

export const users: User[] = [
  { id: 'user-1', email: 'admin@ftvet.edu.et', name: 'Dr. Abebe Kebede', role: 'administrator', createdAt: '2024-01-10' },
  { id: 'user-2', email: 'developer@ftvet.edu.et', name: 'Tigist Hailu', role: 'curriculum_developer', departmentId: 'dept-1', createdAt: '2024-02-15' },
  { id: 'user-3', email: 'head@ftvet.edu.et', name: 'Dr. Solomon Tadesse', role: 'department_head', departmentId: 'dept-1', createdAt: '2024-01-20' },
  { id: 'user-4', email: 'committee@ftvet.edu.et', name: 'Prof. Marta Girma', role: 'committee_member', createdAt: '2024-03-01' },
  { id: 'user-5', email: 'viewer@ftvet.edu.et', name: 'Public User', role: 'public_viewer', createdAt: '2024-06-01' },
];

export const programs: Program[] = [
  { id: 'prog-1', name: 'Information Technology', code: 'IT-BSc', level: 'BSc', departmentId: 'dept-1', duration: '4 years', status: 'Active', description: 'Bachelor of Science in Information Technology covering software development, networking, and database systems.', createdAt: '2024-01-15' },
  { id: 'prog-2', name: 'Electrical & Electronics Technology', code: 'EE-Dip', level: 'Diploma', departmentId: 'dept-2', duration: '3 years', status: 'Active', description: 'Diploma in Electrical & Electronics Technology with focus on power systems and automation.', createdAt: '2024-02-01' },
  { id: 'prog-3', name: 'Automotive Technology', code: 'ME-BSc', level: 'BSc', departmentId: 'dept-3', duration: '4 years', status: 'Active', description: 'Bachelor of Science in Automotive Technology.', createdAt: '2024-03-10' },
  { id: 'prog-4', name: 'Construction Technology', code: 'CE-MSc', level: 'MSc', departmentId: 'dept-4', duration: '2 years', status: 'Archived', description: 'Master of Science in Construction Technology Management.', createdAt: '2023-09-01' },
];

export const semesters: Semester[] = [
  { id: 'sem-1', programId: 'prog-1', name: 'Semester 1', number: 1 },
  { id: 'sem-2', programId: 'prog-1', name: 'Semester 2', number: 2 },
  { id: 'sem-3', programId: 'prog-1', name: 'Semester 3', number: 3 },
  { id: 'sem-4', programId: 'prog-1', name: 'Semester 4', number: 4 },
  { id: 'sem-5', programId: 'prog-2', name: 'Semester 1', number: 1 },
  { id: 'sem-6', programId: 'prog-2', name: 'Semester 2', number: 2 },
];

export const courses: Course[] = [
  { id: 'crs-1', semesterId: 'sem-1', programId: 'prog-1', title: 'Introduction to Programming', code: 'IT-1011', creditHours: 4, description: 'Fundamentals of programming using Python.', contactHours: 6 },
  { id: 'crs-2', semesterId: 'sem-1', programId: 'prog-1', title: 'Computer Fundamentals', code: 'IT-1012', creditHours: 3, description: 'Overview of computer hardware and software.', contactHours: 4 },
  { id: 'crs-3', semesterId: 'sem-2', programId: 'prog-1', title: 'Data Structures & Algorithms', code: 'IT-2021', creditHours: 4, description: 'Study of data organization and algorithm design.', contactHours: 6 },
  { id: 'crs-4', semesterId: 'sem-2', programId: 'prog-1', title: 'Database Systems', code: 'IT-2022', creditHours: 3, description: 'Relational databases, SQL, and normalization.', contactHours: 5 },
  { id: 'crs-5', semesterId: 'sem-3', programId: 'prog-1', title: 'Web Development', code: 'IT-3031', creditHours: 4, description: 'Full-stack web application development.', contactHours: 6 },
  { id: 'crs-6', semesterId: 'sem-5', programId: 'prog-2', title: 'Circuit Analysis', code: 'EE-1011', creditHours: 4, description: 'AC/DC circuit analysis fundamentals.', contactHours: 6 },
];

export const modules: Module[] = [
  { id: 'mod-1', courseId: 'crs-1', title: 'Python Basics', code: 'IT-1011-M1', contactHours: 12 },
  { id: 'mod-2', courseId: 'crs-1', title: 'Control Flow', code: 'IT-1011-M2', contactHours: 10 },
  { id: 'mod-3', courseId: 'crs-1', title: 'Functions & Modules', code: 'IT-1011-M3', contactHours: 8 },
  { id: 'mod-4', courseId: 'crs-3', title: 'Arrays & Linked Lists', code: 'IT-2021-M1', contactHours: 12 },
  { id: 'mod-5', courseId: 'crs-3', title: 'Trees & Graphs', code: 'IT-2021-M2', contactHours: 14 },
];

export const units: Unit[] = [
  { id: 'unit-1', moduleId: 'mod-1', title: 'Variables & Data Types', description: 'Understanding Python data types', learningOutcomes: ['Define and use variables', 'Distinguish between data types', 'Perform type conversions'] },
  { id: 'unit-2', moduleId: 'mod-1', title: 'Operators & Expressions', description: 'Arithmetic, comparison, and logical operators', learningOutcomes: ['Apply arithmetic operators', 'Use comparison operators', 'Build compound expressions'] },
  { id: 'unit-3', moduleId: 'mod-2', title: 'Conditional Statements', description: 'if/elif/else and decision making', learningOutcomes: ['Write conditional statements', 'Implement nested conditions'] },
];

export const workflowStages: WorkflowStage[] = [
  { id: 'stage-1', name: 'Author Submission', order: 1, requiredRole: 'curriculum_developer' },
  { id: 'stage-2', name: 'Department Head Review', order: 2, requiredRole: 'department_head' },
  { id: 'stage-3', name: 'Curriculum Committee', order: 3, requiredRole: 'committee_member' },
  { id: 'stage-4', name: 'Academic Senate', order: 4, requiredRole: 'committee_member' },
  { id: 'stage-5', name: 'Final Publication', order: 5, requiredRole: 'administrator' },
];

export const documents: CurriculumDocument[] = [
  { id: 'doc-1', documentId: 'CURR-IT-4039', title: 'Introduction to Programming - Course Specification', type: 'Course Specification', programId: 'prog-1', departmentId: 'dept-1', courseId: 'crs-1', currentVersion: 3, status: 'Published', submittedBy: 'user-2', createdAt: '2024-06-10', updatedAt: '2025-01-15' },
  { id: 'doc-2', documentId: 'CURR-IT-4040', title: 'Data Structures & Algorithms - Course Specification', type: 'Course Specification', programId: 'prog-1', departmentId: 'dept-1', courseId: 'crs-3', currentVersion: 2, status: 'Approved', submittedBy: 'user-2', createdAt: '2024-08-20', updatedAt: '2025-02-01' },
  { id: 'doc-3', documentId: 'CURR-IT-4041', title: 'IT Program Curriculum Framework 2025', type: 'Curriculum Framework', programId: 'prog-1', departmentId: 'dept-1', currentVersion: 1, status: 'Under Review', submittedBy: 'user-2', createdAt: '2025-01-05', updatedAt: '2025-02-20' },
  { id: 'doc-4', documentId: 'CURR-IT-4042', title: 'Web Development - Module Guide', type: 'Module Guide', programId: 'prog-1', departmentId: 'dept-1', courseId: 'crs-5', currentVersion: 1, status: 'Submitted', submittedBy: 'user-2', createdAt: '2025-02-01', updatedAt: '2025-02-28' },
  { id: 'doc-5', documentId: 'CURR-EE-3021', title: 'Circuit Analysis - Course Specification', type: 'Course Specification', programId: 'prog-2', departmentId: 'dept-2', courseId: 'crs-6', currentVersion: 1, status: 'Draft', submittedBy: 'user-2', createdAt: '2025-03-01', updatedAt: '2025-03-05' },
  { id: 'doc-6', documentId: 'CURR-IT-4043', title: 'Database Systems - Course Specification', type: 'Course Specification', programId: 'prog-1', departmentId: 'dept-1', courseId: 'crs-4', currentVersion: 1, status: 'Revision Requested', submittedBy: 'user-2', createdAt: '2025-01-20', updatedAt: '2025-02-15' },
  { id: 'doc-7', documentId: 'CURR-IT-4044', title: 'IT Program Accreditation Report', type: 'Accreditation Document', programId: 'prog-1', departmentId: 'dept-1', currentVersion: 1, status: 'Rejected', submittedBy: 'user-2', createdAt: '2024-11-01', updatedAt: '2025-01-10' },
];

export const documentVersions: DocumentVersion[] = [
  { id: 'ver-1', documentId: 'doc-1', versionNumber: 1, fileName: 'IT1011_CourseSpec_v1.pdf', fileUrl: '/mock/IT1011_v1.pdf', fileType: 'pdf', uploadedBy: 'user-2', uploadedAt: '2024-06-10', changeSummary: 'Initial draft submission' },
  { id: 'ver-2', documentId: 'doc-1', versionNumber: 2, fileName: 'IT1011_CourseSpec_v2.pdf', fileUrl: '/mock/IT1011_v2.pdf', fileType: 'pdf', uploadedBy: 'user-2', uploadedAt: '2024-09-15', changeSummary: 'Revised learning outcomes per committee feedback' },
  { id: 'ver-3', documentId: 'doc-1', versionNumber: 3, fileName: 'IT1011_CourseSpec_v3.pdf', fileUrl: '/mock/IT1011_v3.pdf', fileType: 'pdf', uploadedBy: 'user-2', uploadedAt: '2025-01-15', changeSummary: 'Final approved version with updated credit hours' },
  { id: 'ver-4', documentId: 'doc-2', versionNumber: 1, fileName: 'IT2021_CourseSpec_v1.docx', fileUrl: '/mock/IT2021_v1.docx', fileType: 'docx', uploadedBy: 'user-2', uploadedAt: '2024-08-20', changeSummary: 'Initial submission' },
  { id: 'ver-5', documentId: 'doc-2', versionNumber: 2, fileName: 'IT2021_CourseSpec_v2.pdf', fileUrl: '/mock/IT2021_v2.pdf', fileType: 'pdf', uploadedBy: 'user-2', uploadedAt: '2025-02-01', changeSummary: 'Converted to PDF with revisions' },
  { id: 'ver-6', documentId: 'doc-3', versionNumber: 1, fileName: 'IT_CurrFramework_2025.pdf', fileUrl: '/mock/IT_Framework.pdf', fileType: 'pdf', uploadedBy: 'user-2', uploadedAt: '2025-01-05', changeSummary: 'Initial curriculum framework' },
  { id: 'ver-7', documentId: 'doc-4', versionNumber: 1, fileName: 'IT3031_ModuleGuide_v1.pdf', fileUrl: '/mock/IT3031_guide.pdf', fileType: 'pdf', uploadedBy: 'user-2', uploadedAt: '2025-02-01', changeSummary: 'First version of web dev module guide' },
  { id: 'ver-8', documentId: 'doc-5', versionNumber: 1, fileName: 'EE1011_CourseSpec_draft.docx', fileUrl: '/mock/EE1011_draft.docx', fileType: 'docx', uploadedBy: 'user-2', uploadedAt: '2025-03-01', changeSummary: 'Draft for Circuit Analysis' },
];

export const workflowInstances: WorkflowInstance[] = [
  { id: 'wf-1', documentId: 'doc-1', currentStageId: 'stage-5', status: 'completed', startedAt: '2024-06-10', completedAt: '2025-01-15' },
  { id: 'wf-2', documentId: 'doc-2', currentStageId: 'stage-4', status: 'completed', startedAt: '2024-08-20', completedAt: '2025-02-01' },
  { id: 'wf-3', documentId: 'doc-3', currentStageId: 'stage-3', status: 'active', startedAt: '2025-01-05' },
  { id: 'wf-4', documentId: 'doc-4', currentStageId: 'stage-2', status: 'active', startedAt: '2025-02-01' },
];

export const workflowSteps: WorkflowStep[] = [
  // doc-1 completed workflow
  { id: 'ws-1', workflowInstanceId: 'wf-1', stageId: 'stage-1', stageName: 'Author Submission', action: 'submit', actorId: 'user-2', actorName: 'Tigist Hailu', actorRole: 'curriculum_developer', timestamp: '2024-06-10T09:00:00Z' },
  { id: 'ws-2', workflowInstanceId: 'wf-1', stageId: 'stage-2', stageName: 'Department Head Review', action: 'approve', actorId: 'user-3', actorName: 'Dr. Solomon Tadesse', actorRole: 'department_head', comment: 'Good structure. Approve with minor suggestions.', timestamp: '2024-07-01T14:30:00Z' },
  { id: 'ws-3', workflowInstanceId: 'wf-1', stageId: 'stage-3', stageName: 'Curriculum Committee', action: 'approve', actorId: 'user-4', actorName: 'Prof. Marta Girma', actorRole: 'committee_member', comment: 'Meets all curriculum standards.', timestamp: '2024-09-20T10:00:00Z' },
  { id: 'ws-4', workflowInstanceId: 'wf-1', stageId: 'stage-4', stageName: 'Academic Senate', action: 'approve', actorId: 'user-4', actorName: 'Prof. Marta Girma', actorRole: 'committee_member', comment: 'Approved by senate vote.', timestamp: '2024-12-05T11:00:00Z' },
  { id: 'ws-5', workflowInstanceId: 'wf-1', stageId: 'stage-5', stageName: 'Final Publication', action: 'approve', actorId: 'user-1', actorName: 'Dr. Abebe Kebede', actorRole: 'administrator', comment: 'Published to institutional repository.', timestamp: '2025-01-15T08:00:00Z' },
  // doc-3 active workflow
  { id: 'ws-6', workflowInstanceId: 'wf-3', stageId: 'stage-1', stageName: 'Author Submission', action: 'submit', actorId: 'user-2', actorName: 'Tigist Hailu', actorRole: 'curriculum_developer', timestamp: '2025-01-05T10:00:00Z' },
  { id: 'ws-7', workflowInstanceId: 'wf-3', stageId: 'stage-2', stageName: 'Department Head Review', action: 'approve', actorId: 'user-3', actorName: 'Dr. Solomon Tadesse', actorRole: 'department_head', comment: 'Framework is comprehensive.', timestamp: '2025-01-20T15:00:00Z' },
  { id: 'ws-8', workflowInstanceId: 'wf-3', stageId: 'stage-3', stageName: 'Curriculum Committee', action: 'pending' },
  // doc-4 active workflow
  { id: 'ws-9', workflowInstanceId: 'wf-4', stageId: 'stage-1', stageName: 'Author Submission', action: 'submit', actorId: 'user-2', actorName: 'Tigist Hailu', actorRole: 'curriculum_developer', timestamp: '2025-02-01T09:00:00Z' },
  { id: 'ws-10', workflowInstanceId: 'wf-4', stageId: 'stage-2', stageName: 'Department Head Review', action: 'pending' },
];

export const approvalLogs: ApprovalLog[] = [
  { id: 'log-1', documentId: 'doc-1', actorId: 'user-2', actorName: 'Tigist Hailu', actorRole: 'curriculum_developer', action: 'submit', comment: 'Submitting course specification for review.', timestamp: '2024-06-10T09:00:00Z' },
  { id: 'log-2', documentId: 'doc-1', actorId: 'user-3', actorName: 'Dr. Solomon Tadesse', actorRole: 'department_head', action: 'approve', comment: 'Good structure. Approve with minor suggestions on learning outcomes.', timestamp: '2024-07-01T14:30:00Z' },
  { id: 'log-3', documentId: 'doc-1', actorId: 'user-4', actorName: 'Prof. Marta Girma', actorRole: 'committee_member', action: 'approve', comment: 'Meets institutional curriculum standards. Approved.', timestamp: '2024-09-20T10:00:00Z' },
  { id: 'log-4', documentId: 'doc-1', actorId: 'user-4', actorName: 'Prof. Marta Girma', actorRole: 'committee_member', action: 'approve', comment: 'Approved by Academic Senate. Passed unanimously.', timestamp: '2024-12-05T11:00:00Z' },
  { id: 'log-5', documentId: 'doc-1', actorId: 'user-1', actorName: 'Dr. Abebe Kebede', actorRole: 'administrator', action: 'approve', comment: 'Published. Stamped document generated.', timestamp: '2025-01-15T08:00:00Z' },
  { id: 'log-6', documentId: 'doc-6', actorId: 'user-3', actorName: 'Dr. Solomon Tadesse', actorRole: 'department_head', action: 'revision', comment: 'Please update credit hour distribution and add prerequisite information.', timestamp: '2025-02-15T10:00:00Z' },
  { id: 'log-7', documentId: 'doc-7', actorId: 'user-4', actorName: 'Prof. Marta Girma', actorRole: 'committee_member', action: 'reject', comment: 'Accreditation report is incomplete. Missing program outcomes assessment.', timestamp: '2025-01-10T09:00:00Z' },
];

export const notifications: Notification[] = [
  { id: 'notif-1', userId: 'user-3', title: 'New Document for Review', message: 'Tigist Hailu submitted "Web Development - Module Guide" for your review.', type: 'info', read: false, documentId: 'doc-4', createdAt: '2025-02-28T10:00:00Z' },
  { id: 'notif-2', userId: 'user-2', title: 'Revision Requested', message: 'Dr. Solomon Tadesse requested revisions on "Database Systems - Course Specification".', type: 'warning', read: false, documentId: 'doc-6', createdAt: '2025-02-15T10:00:00Z' },
  { id: 'notif-3', userId: 'user-4', title: 'Document Ready for Committee Review', message: '"IT Program Curriculum Framework 2025" is ready for Curriculum Committee review.', type: 'info', read: false, documentId: 'doc-3', createdAt: '2025-01-20T16:00:00Z' },
  { id: 'notif-4', userId: 'user-2', title: 'Document Published', message: '"Introduction to Programming - Course Specification" has been published successfully.', type: 'success', read: true, documentId: 'doc-1', createdAt: '2025-01-15T08:00:00Z' },
  { id: 'notif-5', userId: 'user-2', title: 'Document Rejected', message: '"IT Program Accreditation Report" was rejected by the committee.', type: 'warning', read: true, documentId: 'doc-7', createdAt: '2025-01-10T09:00:00Z' },
  { id: 'notif-6', userId: 'user-1', title: 'Approval Completed', message: '"Data Structures & Algorithms - Course Specification" approved by Academic Senate.', type: 'success', read: false, documentId: 'doc-2', createdAt: '2025-02-01T12:00:00Z' },
];

export const stampedDocuments: StampedDocument[] = [
  {
    id: 'stamp-1',
    documentId: 'doc-1',
    originalFileUrl: '/mock/IT1011_v3.pdf',
    stampedFileUrl: '/mock/IT1011_v3_stamped.pdf',
    institutionName: 'Federal TVET Institute',
    authority: 'Academic Senate',
    approvalDate: '2025-01-15',
    verificationCode: 'FTVET-2025-IT4039-A7B3',
    verificationUrl: '/verify/FTVET-2025-IT4039-A7B3',
    stampedAt: '2025-01-15T08:05:00Z',
  },
  {
    id: 'stamp-2',
    documentId: 'doc-2',
    originalFileUrl: '/mock/IT2021_v2.pdf',
    stampedFileUrl: '/mock/IT2021_v2_stamped.pdf',
    institutionName: 'Federal TVET Institute',
    authority: 'Academic Senate',
    approvalDate: '2025-02-01',
    verificationCode: 'FTVET-2025-IT4040-C9D1',
    verificationUrl: '/verify/FTVET-2025-IT4040-C9D1',
    stampedAt: '2025-02-01T12:05:00Z',
  },
];

// Helper functions
export const getUserById = (id: string) => users.find(u => u.id === id);
export const getDepartmentById = (id: string) => departments.find(d => d.id === id);
export const getProgramById = (id: string) => programs.find(p => p.id === id);
export const getDocumentById = (id: string) => documents.find(d => d.id === id);
export const getDocumentVersions = (docId: string) => documentVersions.filter(v => v.documentId === docId);
export const getWorkflowForDocument = (docId: string) => workflowInstances.find(w => w.documentId === docId);
export const getWorkflowStepsForInstance = (instanceId: string) => workflowSteps.filter(s => s.workflowInstanceId === instanceId);
export const getApprovalLogsForDocument = (docId: string) => approvalLogs.filter(l => l.documentId === docId);
export const getNotificationsForUser = (userId: string) => notifications.filter(n => n.userId === userId);
export const getStampForDocument = (docId: string) => stampedDocuments.find(s => s.documentId === docId);
export const getSemestersForProgram = (progId: string) => semesters.filter(s => s.programId === progId);
export const getCoursesForSemester = (semId: string) => courses.filter(c => c.semesterId === semId);
export const getCoursesForProgram = (progId: string) => courses.filter(c => c.programId === progId);
export const getModulesForCourse = (courseId: string) => modules.filter(m => m.courseId === courseId);
export const getUnitsForModule = (modId: string) => units.filter(u => u.moduleId === modId);
export const getDocumentsForProgram = (progId: string) => documents.filter(d => d.programId === progId);
