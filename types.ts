
export enum Subject {
  Python = 'Python',
  EDA = 'EDA',
  SQL = 'SQL',
  PowerBI = 'Power BI',
  Statistics = 'Statistics',
}

export interface QuestionResponse {
  questionNumber: number;
  studentAnswer: string;
  correctAnswer: string[];
  isCorrect: boolean;
  subject: Subject;
}

export interface OMRResult {
  id: string;
  studentName: string;
  sheetSet: 'A' | 'B' | 'C' | 'D';
  totalScore: number;
  accuracy: number;
  completionRate: number;
  scores: Record<Subject, number>;
  answers: QuestionResponse[];
  processedAt: string;
}

export enum Tab {
  Upload = 'upload',
  Results = 'results',
  Analytics = 'analytics',
  Export = 'export',
}
