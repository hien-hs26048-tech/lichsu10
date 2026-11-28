import type { StudentProgress } from "../types";

const STORAGE_KEY = "su_hoc_ai_lop10_progress_v1";

export function createInitialProgress(): StudentProgress {
  return {
    studentName: "Học sinh Ngôi Sao",
    className: "10A1",
    completedLessons: [],
    bookmarkedLessons: [],
    wrongQuestionIds: [],
    quizHistory: [],
    examHistory: [],
    practiceResults: {
      practice1: null,
      practice2: null,
      practice3: null,
    },
    chatHistory: [
      {
        id: "welcome-co-ra",
        role: "assistant",
        content:
          "Chào em! Cô là Cô Ra AI (CÔ RA AI – TRỢ LÝ HỌC LỊCH SỬ), giáo viên Lịch sử Trường THCS, THPT Ngôi Sao. Em cần cô giải thích bài học, phân tích nguyên nhân – ý nghĩa sự kiện, hay hướng dẫn làm bài thực hành Lịch sử 10 nào hôm nay?",
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

export function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const base = createInitialProgress();
    const normalizedChat =
      Array.isArray(parsed.chatHistory) && parsed.chatHistory.length > 0
        ? parsed.chatHistory.map((msg) =>
            msg.id === "welcome-co-ngoc" || msg.id === "welcome-co-ra"
              ? {
                  ...msg,
                  id: "welcome-co-ra",
                  content: msg.content.replace(/Cô Ngọc AI/g, "Cô Ra AI"),
                }
              : msg
          )
        : base.chatHistory;

    return {
      studentName: parsed.studentName || base.studentName,
      className: parsed.className || base.className,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      practiceResults: {
        practice1: parsed.practiceResults?.practice1 ?? null,
        practice2: parsed.practiceResults?.practice2 ?? null,
        practice3: parsed.practiceResults?.practice3 ?? null,
      },
      chatHistory: normalizedChat,
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function resetStoredProgress(): StudentProgress {
  const fresh = createInitialProgress();
  saveProgress(fresh);
  return fresh;
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function classifyGrade(score10: number): {
  label: string;
  toneClass: string;
} {
  if (score10 >= 9.0) {
    return {
      label: "Xuất sắc",
      toneClass: "text-emerald-900 bg-emerald-50 border-emerald-300",
    };
  }
  if (score10 >= 8.0) {
    return {
      label: "Giỏi",
      toneClass: "text-emerald-800 bg-emerald-50 border-emerald-200",
    };
  }
  if (score10 >= 6.5) {
    return {
      label: "Khá",
      toneClass: "text-amber-900 bg-amber-50 border-amber-300",
    };
  }
  if (score10 >= 5.0) {
    return {
      label: "Trung bình",
      toneClass: "text-stone-800 bg-stone-100 border-stone-300",
    };
  }
  return {
    label: "Cần cố gắng",
    toneClass: "text-red-900 bg-red-50 border-red-200",
  };
}
