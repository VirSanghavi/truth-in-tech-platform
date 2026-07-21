export type EducationalTrack = 
  | 'Elementary school'
  | 'Middle school'
  | 'High school'
  | 'University students'
  | 'Adult/community education'
  | 'Educators and facilitators'
  | 'Advanced policy and technology audiences';

export type ContentStatus = 'draft' | 'under review' | 'approved' | 'archived';

export type LessonDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type LessonFormat = 'Lecture' | 'Workshop' | 'Discussion' | 'Lab' | 'Seminar';

export type ProgramCompetency =
  | 'Understanding AI systems'
  | 'Evaluating evidence'
  | 'Recognizing bias and limitations'
  | 'Understanding privacy and data'
  | 'Reasoning about ethical tradeoffs'
  | 'Participating in informed public discussion'
  | 'Understanding governance and accountability'
  | 'Communicating about technology responsibly';

export interface Revision {
  id: string;
  timestamp: string;
  author: string;
  changeDescription: string;
  version: string;
}

export interface VocabularyItem {
  word: string;
  definition: string;
}

export interface InteractiveActivity {
  title: string;
  instructions: string;
  duration: string;
}

export interface CaseStudy {
  title: string;
  description: string;
  discussionPrompt: string;
}

export interface AssessmentQuestion {
  question: string;
  answers?: string[];
  correctAnswer?: string;
  rubric?: string;
}

export interface LearningTargets {
  knowledge: string[];    // What the learner should understand
  skills: string[];       // What the learner should be able to do
  judgment: string[];     // How the learner should evaluate competing claims and evidence
  application: string[];  // How the learner should apply the concept to a real-world situation
  reflection: string[];   // How the learner should consider the implications of the topic
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  order: number;
  version: string;
  status: ContentStatus;
  internalNotes: string;
  revisionHistory: Revision[];
  tags: string[];
  
  // Program mapping
  competencies: ProgramCompetency[];
  
  // Structured Learning Outcomes
  learningObjectives: LearningTargets;

  // The rest of the standard fields
  targetAgeGroup: string;
  educationalLevel: EducationalTrack;
  difficulty: LessonDifficulty;
  format: LessonFormat;
  estimatedDuration: string;
  requiredPriorKnowledge: string;
  keyConcepts: string[];
  essentialQuestions: string[];
  vocabulary: VocabularyItem[];
  instructionalExplanation: string; // Markdown text support
  discussionQuestions: string[];
  interactiveActivities: InteractiveActivity[];
  caseStudies: CaseStudy[];
  realWorldExamples: string[];
  debatePrompts: string[];
  reflectionQuestions: string[];
  assessmentQuestions: AssessmentQuestion[];
  instructorGuidance: string; // Markdown text support
  commonMisconceptions: string[];
  accessibilityConsiderations: string;
  extensionActivities: string[];
  materialsRequired: string[];
  supportingResources: string[];
  
  // Flagship Educational Program Expansion Fields
  instructionalFormat?: string;
  instructorScript?: string;
  facilitationGuidance?: string;
  timingBreakdown?: { phase: string; duration: string; description: string }[];
  classroomManagement?: string;
  studentWorksheet?: string;
  expectedStudentResponses?: string;
  enrichmentActivities?: string[];
  interdisciplinaryConnections?: string[];
  localAdaptation?: string;
  portfolioArtifactName?: string;
  portfolioArtifactDescription?: string;
}

export interface Unit {
  id: string;
  curriculumId: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface Curriculum {
  id: string;
  programId: string;
  name: string;
  description: string;
  targetAudience: EducationalTrack;
  version: string;
  status: ContentStatus;
  tags: string[];
  internalNotes: string;
  units: Unit[];
}

export interface Program {
  id: string;
  name: string;
  description: string;
}
