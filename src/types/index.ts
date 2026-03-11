export interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: ToolCategory;
  gradient: string;
  popular?: boolean;
}

export type ToolCategory = 
  | 'planning'
  | 'assessment'
  | 'content'
  | 'communication'
  | 'differentiation';

export interface LessonPlanInput {
  topic: string;
  grade: string;
  subject: string;
  duration: string;
  objectives?: string;
  language: string;
}

export interface AssessmentInput {
  topic: string;
  grade: string;
  subject: string;
  questionCount: number;
  questionType: 'multiple-choice' | 'short-answer' | 'mixed';
  difficulty: 'easy' | 'medium' | 'hard';
  language: string;
}

export interface RubricInput {
  assignmentType: string;
  grade: string;
  criteria: string[];
  scoreLevels: number;
  language: string;
}

export interface AdaptationInput {
  content: string;
  originalGrade: string;
  targetGrade: string;
  subject: string;
  language: string;
}

export interface ActivityInput {
  topic: string;
  grade: string;
  subject: string;
  activityType: 'group' | 'individual' | 'hands-on' | 'digital';
  duration: string;
  language: string;
}

export interface GeneratedContent {
  title: string;
  content: string;
  timestamp: Date;
}
