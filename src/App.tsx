import React, { useEffect, useState } from "react";
import { Menu, MessageSquare, X } from "lucide-react";
import { getLessonById, LESSONS } from "./data/curriculum";
import type {
  ChatMessage,
  ExamAttempt,
  ModuleId,
  PracticeResult,
  QuizAttempt,
  StudentProgress,
} from "./types";
import {
  createInitialProgress,
  loadProgress,
  resetStoredProgress,
  saveProgress,
} from "./utils/storage";
import { HomeView } from "./components/HomeView";
import { TopicsView } from "./components/TopicsView";
import { LessonSummaryView } from "./components/LessonSummaryView";
import { QuizReviewView } from "./components/QuizReviewView";
import { MockExamView } from "./components/MockExamView";
import { PracticeView } from "./components/PracticeView";
import { ResultsView } from "./components/ResultsView";
import { AiTutorView } from "./components/AiTutorView";

const NAV_ITEMS: Array<{ id: ModuleId; label: string }> = [
  { id: "home", label: "Trang chủ" },
  { id: "topics", label: "Kho chủ đề" },
  { id: "summary", label: "Tóm tắt bài học" },
  { id: "quiz", label: "Ôn tập trắc nghiệm" },
  { id: "exam", label: "Kiểm tra thử" },
  { id: "practice", label: "Ba bài thực hành" },
  { id: "results", label: "Kết quả học tập" },
  { id: "ai", label: "Trợ lý AI" },
];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("home");
  const [progress, setProgress] = useState<StudentProgress>(() => loadProgress());
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LESSONS[0].id);
  const [quizTopicId, setQuizTopicId] = useState<string>("all");
  const [quizLessonId, setQuizLessonId] = useState<string>("all");
  const [quizAutoStart, setQuizAutoStart] = useState<{
    count: number;
    nonce: number;
  } | null>(null);
  const [practiceTab, setPracticeTab] = useState<"p1" | "p2" | "p3">("p1");
  const [aiLessonId, setAiLessonId] = useState<string>("all");
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleNavigate = (mod: ModuleId) => {
    setActiveModule(mod);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateProfile = (studentName: string, className: string) => {
    setProgress((prev) => ({ ...prev, studentName, className }));
  };

  const handleOpenLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    handleNavigate("summary");
  };

  const handleToggleCompleteLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  };

  const handleToggleBookmarkLesson = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessons.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessons: exists
          ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessons, lessonId],
      };
    });
  };

  const handleStartTopicQuiz = (topicId: string, lessonId = "all") => {
    setQuizAutoStart(null);
    setQuizTopicId(topicId);
    setQuizLessonId(lessonId);
    handleNavigate("quiz");
  };

  const handleStartBalancedQuiz = (count: number) => {
    setQuizTopicId("all");
    setQuizLessonId("all");
    setQuizAutoStart({ count, nonce: Date.now() });
    handleNavigate("quiz");
  };

  const handleOpenPractice = (tab: "p1" | "p2" | "p3") => {
    setPracticeTab(tab);
    handleNavigate("practice");
  };

  const handleAskAiAboutLesson = (lessonId: string) => {
    const lesson = getLessonById(lessonId);
    setAiLessonId(lessonId);
    if (lesson) {
      setAiInitialPrompt(
        `Cô Ra ơi, hãy tóm tắt ngắn gọn các ý trọng tâm nhất và dạng câu hỏi hay gặp trong ${lesson.title} giúp em với ạ.`
      );
    }
    handleNavigate("ai");
  };

  const handleSaveQuizResult = (
    attempt: QuizAttempt,
    wrongIdsAdded: string[],
    correctedIds: string[]
  ) => {
    setProgress((prev) => {
      const wrongSet = new Set(prev.wrongQuestionIds);
      wrongIdsAdded.forEach((id) => wrongSet.add(id));
      correctedIds.forEach((id) => wrongSet.delete(id));
      return {
        ...prev,
        quizHistory: [...prev.quizHistory, attempt],
        wrongQuestionIds: Array.from(wrongSet),
      };
    });
  };

  const handleSaveExamResult = (
    attempt: ExamAttempt,
    wrongIdsAdded: string[]
  ) => {
    setProgress((prev) => {
      const wrongSet = new Set(prev.wrongQuestionIds);
      wrongIdsAdded.forEach((id) => wrongSet.add(id));
      return {
        ...prev,
        examHistory: [...prev.examHistory, attempt],
        wrongQuestionIds: Array.from(wrongSet),
      };
    });
  };

  const handleSavePractice = (
    key: "practice1" | "practice2" | "practice3",
    result: PracticeResult
  ) => {
    setProgress((prev) => ({
      ...prev,
      practiceResults: {
        ...prev.practiceResults,
        [key]: result,
      },
    }));
  };

  const handleUpdateMessages = (chatHistory: ChatMessage[]) => {
    setProgress((prev) => ({ ...prev, chatHistory }));
  };

  const handleClearMessages = () => {
    const fresh = createInitialProgress();
    setProgress((prev) => ({ ...prev, chatHistory: fresh.chatHistory }));
  };

  const handleResetProgress = () => {
    const fresh = resetStoredProgress();
    setProgress(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col text-[#3b1a0c]">
      {/* Sticky Navigation Header shown across sub-modules so Home matches the mockup cleanly */}
      {activeModule !== "home" && (
        <header className="sticky top-0 z-30 border-b border-[#d9b56c] bg-[#fffaf0]/95 backdrop-blur-xs no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between gap-6 py-2.5 border-b border-[#efe0b8]">
              <button
                type="button"
                onClick={() => handleNavigate("home")}
                className="text-left text-lg sm:text-xl font-bold tracking-tight text-[#801812] whitespace-nowrap shrink-0 cursor-pointer"
              >
                SỬ HỌC AI – LỊCH SỬ 10
              </button>

              <div className="hidden md:flex items-center gap-2 text-xs text-[#5c3a21] whitespace-nowrap">
                <span>Trường THCS, THPT Ngôi Sao</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#801812]">Giáo viên: Cô Ra AI</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleNavigate("ai")}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#801812] rounded-full hover:bg-[#64110c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Hỏi Cô Ra AI
                </button>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  className="lg:hidden p-2 rounded-lg border border-[#d9b56c] bg-[#fdf5dd] text-[#3b1a0c]"
                  aria-label="Mở danh mục phân hệ"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <nav
              aria-label="Điều hướng các phân hệ học tập"
              className="hidden lg:flex items-center gap-1 py-2 overflow-x-auto"
            >
              {NAV_ITEMS.map((item) => {
                const active = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`px-3 py-1.5 text-sm rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-[#801812] text-white font-bold"
                        : "text-[#5c3a21] hover:text-[#3b1a0c] hover:bg-[#f4e2b2]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {mobileMenuOpen && (
              <nav
                aria-label="Menu di động"
                className="lg:hidden py-3 grid grid-cols-2 gap-2 border-t border-[#efe0b8]"
              >
                {NAV_ITEMS.map((item) => {
                  const active = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.id)}
                      className={`px-3 py-2 text-sm text-left rounded-md border transition-colors ${
                        active
                          ? "bg-[#801812] text-white border-[#801812] font-bold"
                          : "bg-[#fdf5dd] text-[#3b1a0c] border-[#d9b56c]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            )}
          </div>
        </header>
      )}

      {/* Main Content */}
      <main
        className={
          activeModule === "home"
            ? "flex-1 w-full"
            : "flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 md:py-8"
        }
      >
        {activeModule === "home" && (
          <HomeView
            progress={progress}
            onUpdateProfile={handleUpdateProfile}
            onNavigate={handleNavigate}
            onOpenLesson={handleOpenLesson}
            onStartBalancedQuiz={handleStartBalancedQuiz}
            onOpenPractice={handleOpenPractice}
          />
        )}

        {activeModule === "topics" && (
          <TopicsView
            progress={progress}
            onOpenLesson={handleOpenLesson}
            onToggleComplete={handleToggleCompleteLesson}
            onToggleBookmark={handleToggleBookmarkLesson}
            onStartTopicQuiz={(topicId) => handleStartTopicQuiz(topicId)}
            onAskAiAboutLesson={handleAskAiAboutLesson}
          />
        )}

        {activeModule === "summary" && (
          <LessonSummaryView
            selectedLessonId={selectedLessonId}
            progress={progress}
            onSelectLesson={(id) => setSelectedLessonId(id)}
            onToggleComplete={handleToggleCompleteLesson}
            onStartLessonQuiz={(topicId, lessonId) =>
              handleStartTopicQuiz(topicId, lessonId)
            }
            onAskAiAboutLesson={handleAskAiAboutLesson}
          />
        )}

        {activeModule === "quiz" && (
          <QuizReviewView
            initialTopicId={quizTopicId}
            initialLessonId={quizLessonId}
            autoStartRequest={quizAutoStart}
            progress={progress}
            onSaveQuizResult={handleSaveQuizResult}
            onNavigateToResults={() => handleNavigate("results")}
          />
        )}

        {activeModule === "exam" && (
          <MockExamView
            onSaveExamResult={handleSaveExamResult}
            onNavigateToResults={() => handleNavigate("results")}
          />
        )}

        {activeModule === "practice" && (
          <PracticeView
            progress={progress}
            initialTab={practiceTab}
            onSavePractice={handleSavePractice}
          />
        )}

        {activeModule === "results" && (
          <ResultsView
            progress={progress}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeModule === "ai" && (
          <AiTutorView
            messages={progress.chatHistory}
            initialLessonId={aiLessonId}
            initialPrompt={aiInitialPrompt}
            onConsumeInitialPrompt={() => setAiInitialPrompt("")}
            onUpdateMessages={handleUpdateMessages}
            onClearMessages={handleClearMessages}
          />
        )}
      </main>

      {/* Quiet Editorial Footer with Quick Module Access */}
      <footer className="border-t border-[#d9b56c] bg-[#fffaf0]/90 py-3 px-4 sm:px-6 text-xs text-[#5c3a21] no-print">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>
            SỬ HỌC AI – LỊCH SỬ 10 · Trường THCS, THPT Ngôi Sao
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`hover:text-[#801812] hover:underline cursor-pointer ${
                  activeModule === item.id ? "font-bold text-[#801812]" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span>Giáo viên: Cô Ra AI · CÔ RA AI – TRỢ LÝ HỌC LỊCH SỬ</span>
        </div>
      </footer>
    </div>
  );
}
