export type ModuleId =
  | "home"
  | "topics"
  | "summary"
  | "quiz"
  | "exam"
  | "practice"
  | "results"
  | "ai";

export type DifficultyLevel = "Nhận biết" | "Thông hiểu" | "Vận dụng";

export interface SummarySection {
  heading: string;
  content: string;
  keyPoints: string[];
}

export interface TimelineItem {
  year: string;
  event: string;
}

export interface KeyTermItem {
  term: string;
  definition: string;
}

export interface Lesson {
  id: string;
  topicId: string;
  number: number;
  title: string;
  period: string;
  durationMinutes: number;
  objectives: string[];
  summarySections: SummarySection[];
  timeline: TimelineItem[];
  keyTerms: KeyTermItem[];
  primarySource: {
    quote: string;
    source: string;
  };
  studyTip: string;
}

export interface Topic {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  lessonIds: string[];
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  lessonId: string;
  difficulty: DifficultyLevel;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  isAiGenerated?: boolean;
}

export interface QuizAttempt {
  id: string;
  date: string;
  mode: "review" | "wrong-review" | "ai-generated";
  topicId: string;
  topicTitle: string;
  totalQuestions: number;
  correctCount: number;
  score10: number;
  durationSeconds: number;
  difficulty: string;
}

export interface ExamTopicBreakdown {
  topicId: string;
  topicTitle: string;
  correct: number;
  total: number;
}

export interface ExamAttempt {
  id: string;
  date: string;
  examType: "15p" | "45p" | "hk";
  title: string;
  totalQuestions: number;
  correctCount: number;
  score10: number;
  durationSeconds: number;
  topicBreakdown: ExamTopicBreakdown[];
}

export interface PracticeResult {
  completed: boolean;
  score10: number;
  completedAt: string;
  attempts: number;
  feedback: string;
  userWorkSummary?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface StudentProgress {
  studentName: string;
  className: string;
  completedLessons: string[];
  bookmarkedLessons: string[];
  wrongQuestionIds: string[];
  quizHistory: QuizAttempt[];
  examHistory: ExamAttempt[];
  practiceResults: {
    practice1: PracticeResult | null;
    practice2: PracticeResult | null;
    practice3: PracticeResult | null;
  };
  chatHistory: ChatMessage[];
}
