import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Loader2,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { LESSONS, TOPICS, getLessonById, getTopicById } from "../data/curriculum";
import { QUESTION_BANK } from "../data/questions";
import type { QuizAttempt, QuizQuestion, StudentProgress } from "../types";
import { classifyGrade, formatDuration } from "../utils/storage";

interface QuizReviewViewProps {
  initialTopicId?: string;
  initialLessonId?: string;
  autoStartRequest?: { count: number; nonce: number } | null;
  progress: StudentProgress;
  onSaveQuizResult: (
    attempt: QuizAttempt,
    wrongIdsAdded: string[],
    correctedIds: string[]
  ) => void;
  onNavigateToResults: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const QuizReviewView: React.FC<QuizReviewViewProps> = ({
  initialTopicId = "all",
  initialLessonId = "all",
  autoStartRequest = null,
  progress,
  onSaveQuizResult,
  onNavigateToResults,
}) => {
  const [topicId, setTopicId] = useState<string>(initialTopicId);
  const [lessonId, setLessonId] = useState<string>(initialLessonId);
  const [difficulty, setDifficulty] = useState<string>("Tất cả");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [immediateFeedback, setImmediateFeedback] = useState<boolean>(true);

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [sessionMode, setSessionMode] = useState<"review" | "wrong-review" | "ai-generated">(
    "review"
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [savedNotice, setSavedNotice] = useState<string>("");

  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>("");

  useEffect(() => {
    if (initialTopicId) setTopicId(initialTopicId);
    if (initialLessonId) setLessonId(initialLessonId);
  }, [initialTopicId, initialLessonId]);

  useEffect(() => {
    if (!autoStartRequest) return;
    const targetCount = autoStartRequest.count;
    setTopicId("all");
    setLessonId("all");
    setDifficulty("Tất cả");
    setQuestionCount(targetCount);

    // Build 40% Nhận biết, 40% Thông hiểu, 20% Vận dụng mix from QUESTION_BANK
    const nbCount = Math.round(targetCount * 0.4);
    const thCount = Math.round(targetCount * 0.4);
    const vdCount = Math.max(0, targetCount - nbCount - thCount);

    const nbPool = shuffleArray(QUESTION_BANK.filter((q) => q.difficulty === "Nhận biết"));
    const thPool = shuffleArray(QUESTION_BANK.filter((q) => q.difficulty === "Thông hiểu"));
    const vdPool = shuffleArray(QUESTION_BANK.filter((q) => q.difficulty === "Vận dụng"));

    const chosen: QuizQuestion[] = [
      ...nbPool.slice(0, nbCount),
      ...thPool.slice(0, thCount),
      ...vdPool.slice(0, vdCount),
    ];
    const usedIds = new Set(chosen.map((q) => q.id));
    if (chosen.length < targetCount) {
      const remaining = shuffleArray(QUESTION_BANK.filter((q) => !usedIds.has(q.id)));
      chosen.push(...remaining.slice(0, targetCount - chosen.length));
    }

    setAiError("");
    setSavedNotice("");
    setSessionMode("review");
    setSessionQuestions(shuffleArray(chosen).slice(0, targetCount));
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
    setElapsedSeconds(0);
  }, [autoStartRequest]);

  const lessonsInTopic = useMemo(() => {
    if (topicId === "all") return LESSONS;
    return LESSONS.filter((l) => l.topicId === topicId);
  }, [topicId]);

  useEffect(() => {
    if (lessonId !== "all" && !lessonsInTopic.some((l) => l.id === lessonId)) {
      setLessonId("all");
    }
  }, [lessonsInTopic, lessonId]);

  const matchingBankQuestions = useMemo(() => {
    return QUESTION_BANK.filter((q) => {
      if (topicId !== "all" && q.topicId !== topicId) return false;
      if (lessonId !== "all" && q.lessonId !== lessonId) return false;
      if (difficulty !== "Tất cả" && q.difficulty !== difficulty) return false;
      return true;
    });
  }, [topicId, lessonId, difficulty]);

  const wrongQuestionsPool = useMemo(() => {
    return QUESTION_BANK.filter((q) => progress.wrongQuestionIds.includes(q.id));
  }, [progress.wrongQuestionIds]);

  const inSession = sessionQuestions.length > 0;

  useEffect(() => {
    if (!inSession || submitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [inSession, submitted]);

  const startBankSession = (mode: "review" | "wrong-review") => {
    setAiError("");
    setSavedNotice("");
    const sourcePool = mode === "wrong-review" ? wrongQuestionsPool : matchingBankQuestions;
    if (sourcePool.length === 0) {
      setAiError("Không có câu hỏi phù hợp với bộ lọc hiện tại. Em hãy thử mở rộng bộ lọc hoặc dùng Cô Ra AI tạo câu hỏi mới nhé.");
      return;
    }
    const picked = shuffleArray(sourcePool).slice(0, questionCount);
    setSessionMode(mode);
    setSessionQuestions(picked);
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);
    setElapsedSeconds(0);
  };

  const startAiGeneratedSession = async () => {
    setAiLoading(true);
    setAiError("");
    setSavedNotice("");
    try {
      const topicObj = topicId !== "all" ? getTopicById(topicId) : undefined;
      const lessonObj = lessonId !== "all" ? getLessonById(lessonId) : undefined;
      const res = await fetch("/api/ai/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicId,
          topicTitle: topicObj?.title || "Tổng hợp Lịch sử 10",
          lessonTitle: lessonObj?.title,
          difficulty,
          count: Math.min(questionCount, 10),
        }),
      });
      const data = (await res.json()) as {
        questions?: QuizQuestion[];
        error?: string;
      };
      if (!res.ok || !data.questions || data.questions.length === 0) {
        setAiError(data.error || "Cô Ra AI chưa tạo được bộ câu hỏi. Em thử lại nhé.");
        return;
      }
      setSessionMode("ai-generated");
      setSessionQuestions(data.questions);
      setAnswers({});
      setCurrentIdx(0);
      setSubmitted(false);
      setElapsedSeconds(0);
    } catch {
      setAiError("Không thể kết nối tới Cô Ra AI. Vui lòng kiểm tra lại kết nối.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleSelectOption = (questionId: string, optIdx: number) => {
    if (submitted) return;
    if (immediateFeedback && answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optIdx }));
  };

  const handleSubmitQuiz = () => {
    if (submitted || sessionQuestions.length === 0) return;

    let correctCount = 0;
    const wrongAdded: string[] = [];
    const corrected: string[] = [];

    sessionQuestions.forEach((q) => {
      const chosen = answers[q.id];
      if (chosen === q.correctIndex) {
        correctCount += 1;
        if (!q.isAiGenerated) corrected.push(q.id);
      } else {
        if (!q.isAiGenerated) wrongAdded.push(q.id);
      }
    });

    const score10 = Math.round((correctCount / sessionQuestions.length) * 100) / 10;
    const topicLabel =
      topicId === "all"
        ? "Tổng hợp Lịch sử 10"
        : getTopicById(topicId)?.title || "Lịch sử 10";

    const attempt: QuizAttempt = {
      id: `quiz-${Date.now()}`,
      date: new Date().toISOString(),
      mode: sessionMode,
      topicId,
      topicTitle:
        sessionMode === "wrong-review"
          ? "Ôn lại câu từng sai"
          : sessionMode === "ai-generated"
            ? `${topicLabel} (AI tạo đề)`
            : topicLabel,
      totalQuestions: sessionQuestions.length,
      correctCount,
      score10,
      durationSeconds: elapsedSeconds,
      difficulty,
    };

    onSaveQuizResult(attempt, wrongAdded, corrected);
    setSubmitted(true);
    setSavedNotice("Đã lưu kết quả ôn tập vào hồ sơ học tập của em.");
  };

  const answeredCount = sessionQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctTotal = sessionQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const finalScore =
    sessionQuestions.length > 0
      ? Math.round((correctTotal / sessionQuestions.length) * 100) / 10
      : 0;

  // Setup screen
  if (!inSession) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2b1d0e]">
              Ôn tập trắc nghiệm Lịch sử 10
            </h1>
            <p className="text-sm md:text-base text-[#5c4328] mt-1">
              Luyện tập theo chủ đề, độ khó hoặc yêu cầu Cô Ra AI biên soạn bộ câu hỏi mới theo đúng chương trình GDPT 2018.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#5c4328] mb-1.5">
                Chọn Chủ đề
              </label>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#fbf6e8] border border-[#d9b56c] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812]"
              >
                <option value="all">Tất cả 7 chủ đề</option>
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5c4328] mb-1.5">
                Chọn Bài học
              </label>
              <select
                value={lessonId}
                onChange={(e) => setLessonId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#fbf6e8] border border-[#d9b56c] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812]"
              >
                <option value="all">Tất cả bài trong chủ đề</option>
                {lessonsInTopic.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5c4328] mb-1.5">
                Mức độ nhận thức
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#fbf6e8] border border-[#d9b56c] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812]"
              >
                <option value="Tất cả">Tất cả mức độ</option>
                <option value="Nhận biết">Nhận biết</option>
                <option value="Thông hiểu">Thông hiểu</option>
                <option value="Vận dụng">Vận dụng</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5c4328] mb-1.5">
                Số lượng câu hỏi
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-[#fbf6e8] border border-[#d9b56c] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812]"
              >
                <option value={5}>5 câu</option>
                <option value={10}>10 câu</option>
                <option value={15}>15 câu</option>
                <option value={20}>20 câu</option>
                <option value={30}>30 câu</option>
                <option value={40}>40 câu</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#e7d8b5]">
            <label className="inline-flex items-center gap-2 text-sm text-[#2b1d0e] cursor-pointer">
              <input
                type="checkbox"
                checked={immediateFeedback}
                onChange={(e) => setImmediateFeedback(e.target.checked)}
                className="w-4 h-4 accent-[#801812]"
              />
              <span>Hiển thị đáp án & giải thích ngay sau mỗi câu chọn</span>
            </label>
            <div className="text-xs text-[#5c4328] tabular-nums">
              Hiện có {matchingBankQuestions.length} câu phù hợp trong ngân hàng chuẩn
            </div>
          </div>

          {aiError && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{aiError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startBankSession("review")}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors whitespace-nowrap shrink-0"
            >
              <Layers className="w-4 h-4" />
              Bắt đầu ôn tập ngay
            </button>

            <button
              type="button"
              disabled={aiLoading}
              onClick={startAiGeneratedSession}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#6e1c13] border border-[#c9ab73] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
            >
              {aiLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {aiLoading
                ? "Cô Ra AI đang soạn câu hỏi..."
                : `Tạo ${Math.min(questionCount, 10)} câu mới bằng Cô Ra AI`}
            </button>

            {wrongQuestionsPool.length > 0 && (
              <button
                type="button"
                onClick={() => startBankSession("wrong-review")}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#991b1b] border border-red-300 bg-red-50 rounded-lg hover:bg-red-100 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                Ôn lại {wrongQuestionsPool.length} câu từng làm sai
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Active quiz or post-submit review
  const currentQ = sessionQuestions[currentIdx];
  const chosenOption = answers[currentQ.id];
  const showExplanation =
    submitted || (immediateFeedback && chosenOption !== undefined);
  const gradeInfo = classifyGrade(finalScore);

  return (
    <div className="space-y-6">
      {/* Top Status Bar */}
      <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-[#2b1d0e] font-semibold flex items-center gap-2 flex-wrap">
          <span>
            Câu {currentIdx + 1}/{sessionQuestions.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#5c4328]">
            Đã trả lời {answeredCount}/{sessionQuestions.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#801812] tabular-nums">
            Thời gian: {formatDuration(elapsedSeconds)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!submitted ? (
            <>
              <button
                type="button"
                onClick={() => setSessionQuestions([])}
                className="px-3 py-1.5 text-xs font-semibold text-[#5c4328] border border-[#d9b56c] bg-[#fbf6e8] rounded-md hover:bg-[#f3ead3] transition-colors whitespace-nowrap"
              >
                Đổi bộ câu hỏi
              </button>
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-[#801812] rounded-md hover:bg-[#64110c] transition-colors whitespace-nowrap"
              >
                Nộp bài & Chấm điểm
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setSessionQuestions([])}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-[#801812] rounded-md hover:bg-[#64110c] transition-colors whitespace-nowrap"
            >
              Ôn tập lượt mới
            </button>
          )}
        </div>
      </div>

      {/* Post-submit summary card */}
      {submitted && (
        <div className="rounded-xl border border-[#c9ab73] bg-[#fffdf7] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#801812]">
                Kết quả ôn tập trắc nghiệm
              </div>
              <h2 className="text-2xl font-bold text-[#2b1d0e] tabular-nums">
                Đạt {finalScore}/10 điểm ({correctTotal}/{sessionQuestions.length} câu đúng)
              </h2>
              {savedNotice && (
                <p className="text-sm text-emerald-800">{savedNotice}</p>
              )}
            </div>
            <div
              className={`px-4 py-2 rounded-lg border text-sm font-bold ${gradeInfo.toneClass}`}
            >
              Xếp loại: {gradeInfo.label}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                if (sessionMode === "ai-generated") {
                  void startAiGeneratedSession();
                } else if (
                  sessionMode === "wrong-review" &&
                  wrongQuestionsPool.length > 0
                ) {
                  startBankSession("wrong-review");
                } else {
                  startBankSession("review");
                }
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {sessionMode === "ai-generated"
                ? "Tạo đề AI mới"
                : "Làm lại đề mới"}
            </button>
            <button
              type="button"
              onClick={onNavigateToResults}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] transition-colors"
            >
              Xem biểu đồ kết quả học tập
            </button>
          </div>
        </div>
      )}

      {/* Question Palette */}
      <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-4">
        <div className="text-xs font-semibold text-[#5c4328] mb-2">
          Danh sách câu hỏi
        </div>
        <div className="flex flex-wrap gap-2">
          {sessionQuestions.map((q, idx) => {
            const ans = answers[q.id];
            const isActive = idx === currentIdx;
            let btnClass = "bg-[#fbf6e8] text-[#2b1d0e] border-[#d9b56c]";
            if (submitted || (immediateFeedback && ans !== undefined)) {
              if (ans === q.correctIndex) {
                btnClass = "bg-emerald-50 text-emerald-900 border-emerald-400";
              } else if (ans !== undefined) {
                btnClass = "bg-red-50 text-red-900 border-red-400";
              }
            } else if (ans !== undefined) {
              btnClass = "bg-[#ebd6ab] text-[#2b1d0e] border-[#801812]";
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`w-9 h-9 rounded-md border text-xs font-bold tabular-nums transition-colors ${btnClass} ${
                  isActive ? "ring-2 ring-[#801812]" : ""
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5c4328]">
          <span>
            Mức độ: <strong className="text-[#801812]">{currentQ.difficulty}</strong>
            {currentQ.isAiGenerated ? " · Câu hỏi do Cô Ra AI biên soạn" : ""}
          </span>
          <span>
            {getTopicById(currentQ.topicId)?.title || "Lịch sử 10"}
          </span>
        </div>

        <h3 className="text-lg md:text-xl font-bold text-[#2b1d0e] leading-relaxed">
          Câu {currentIdx + 1}: {currentQ.question}
        </h3>

        <div className="space-y-2.5">
          {currentQ.options.map((opt, oIdx) => {
            const isChosen = chosenOption === oIdx;
            const isRight = currentQ.correctIndex === oIdx;

            let optionStyle =
              "border-[#d9b56c] bg-[#fbf6e8] text-[#2b1d0e] hover:bg-[#f3ead3]";
            if (showExplanation) {
              if (isRight) {
                optionStyle =
                  "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
              } else if (isChosen && !isRight) {
                optionStyle = "border-red-400 bg-red-50 text-red-950";
              } else {
                optionStyle = "border-[#e7d8b5] bg-[#fffdf7] text-[#5c4328]";
              }
            } else if (isChosen) {
              optionStyle =
                "border-[#801812] bg-[#f3e3be] text-[#2b1d0e] font-semibold";
            }

            return (
              <button
                key={oIdx}
                type="button"
                onClick={() => handleSelectOption(currentQ.id, oIdx)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors flex items-start justify-between gap-3 ${optionStyle}`}
              >
                <span className="text-sm md:text-base">
                  <strong className="mr-2">{OPTION_LETTERS[oIdx]}.</strong>
                  {opt}
                </span>
                {showExplanation && isRight && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Đáp án đúng
                  </span>
                )}
                {showExplanation && isChosen && !isRight && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-red-800 shrink-0 mt-0.5">
                    <XCircle className="w-4 h-4" />
                    Chưa đúng
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className="rounded-lg border border-[#d9b56c] bg-[#fbf6e8] p-4 text-sm text-[#2b1d0e] space-y-1">
            <div className="font-bold text-[#801812]">Giải thích của Cô Ra AI:</div>
            <p>{currentQ.explanation}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-[#e7d8b5]">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] disabled:opacity-40 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Câu trước
          </button>

          {currentIdx < sessionQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors"
            >
              Câu tiếp theo
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : !submitted ? (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors"
            >
              Hoàn thành & Nộp bài
            </button>
          ) : (
            <span className="text-sm font-semibold text-emerald-800">
              Đã hoàn tất xem lại
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
