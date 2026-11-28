import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Flag,
  Loader2,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { TOPICS, getTopicById } from "../data/curriculum";
import { QUESTION_BANK } from "../data/questions";
import type { ExamAttempt, ExamTopicBreakdown, QuizQuestion } from "../types";
import { classifyGrade, formatDuration } from "../utils/storage";

interface MockExamViewProps {
  onSaveExamResult: (attempt: ExamAttempt, wrongIdsAdded: string[]) => void;
  onNavigateToResults: () => void;
}

type ExamPreset = "15p" | "45p" | "hk";

const OPTION_LETTERS = ["A", "B", "C", "D"];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  onSaveExamResult,
  onNavigateToResults,
}) => {
  const [preset, setPreset] = useState<ExamPreset>("15p");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("all");
  const [includeAiQuestions, setIncludeAiQuestions] = useState<boolean>(false);

  const [examQuestions, setExamQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [totalDurationSeconds, setTotalDurationSeconds] = useState<number>(0);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<boolean>(false);
  const [loadingAi, setLoadingAi] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const presetMeta: Record<
    ExamPreset,
    { title: string; minutes: number; count: number; description: string }
  > = {
    "15p": {
      title: "Kiểm tra thường xuyên (15 phút)",
      minutes: 15,
      count: 10,
      description: "10 câu hỏi trọng tâm theo chủ đề lựa chọn hoặc tổng hợp nhanh.",
    },
    "45p": {
      title: "Kiểm tra định kì / Giữa kì (45 phút)",
      minutes: 45,
      count: 25,
      description: "25 câu hỏi cân đối mức độ Nhận biết – Thông hiểu – Vận dụng.",
    },
    hk: {
      title: "Thi thử Học kì Tổng hợp (45 phút)",
      minutes: 45,
      count: 30,
      description: "30 câu bao phủ toàn bộ 7 chủ đề chương trình Lịch sử 10.",
    },
  };

  const inExam = examQuestions.length > 0;

  const finalizeExam = (currentAnswers: Record<string, number>, questions: QuizQuestion[]) => {
    if (submitted || questions.length === 0) return;

    let correctCount = 0;
    const wrongIds: string[] = [];
    const topicMap = new Map<string, { title: string; correct: number; total: number }>();

    questions.forEach((q) => {
      const tTitle = getTopicById(q.topicId)?.title || "Tổng hợp Lịch sử 10";
      const entry = topicMap.get(q.topicId) || { title: tTitle, correct: 0, total: 0 };
      entry.total += 1;

      if (currentAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
        entry.correct += 1;
      } else if (!q.isAiGenerated) {
        wrongIds.push(q.id);
      }
      topicMap.set(q.topicId, entry);
    });

    const score10 = Math.round((correctCount / questions.length) * 100) / 10;
    const breakdown: ExamTopicBreakdown[] = Array.from(topicMap.entries()).map(
      ([topicId, val]) => ({
        topicId,
        topicTitle: val.title,
        correct: val.correct,
        total: val.total,
      })
    );

    const usedSeconds = Math.max(1, totalDurationSeconds - secondsLeft);
    const attempt: ExamAttempt = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      examType: preset,
      title: presetMeta[preset].title,
      totalQuestions: questions.length,
      correctCount,
      score10,
      durationSeconds: usedSeconds,
      topicBreakdown: breakdown,
    };

    onSaveExamResult(attempt, wrongIds);
    setSubmitted(true);
    setShowConfirmSubmit(false);
  };

  useEffect(() => {
    if (!inExam || submitted) return;
    if (secondsLeft <= 0) {
      finalizeExam(answers, examQuestions);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inExam, submitted, secondsLeft]);

  const startExam = async () => {
    setErrorMsg("");
    const meta = presetMeta[preset];
    let pool = QUESTION_BANK;
    if (preset === "15p" && selectedTopicId !== "all") {
      const filtered = QUESTION_BANK.filter((q) => q.topicId === selectedTopicId);
      if (filtered.length >= 4) pool = filtered;
    }

    let chosen = shuffle(pool).slice(0, meta.count);

    if (includeAiQuestions) {
      setLoadingAi(true);
      try {
        const aiCount = Math.min(5, meta.count);
        const topicTitle =
          preset === "15p" && selectedTopicId !== "all"
            ? getTopicById(selectedTopicId)?.title
            : "Tổng hợp Lịch sử 10";
        const res = await fetch("/api/ai/generate-quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topicId: preset === "15p" ? selectedTopicId : "all",
            topicTitle,
            difficulty: "Tất cả",
            count: aiCount,
          }),
        });
        const data = (await res.json()) as {
          questions?: QuizQuestion[];
          error?: string;
        };
        if (!res.ok || !data.questions) {
          setErrorMsg(
            data.error || "Không tạo được phần câu hỏi AI. Đề vẫn dùng ngân hàng chuẩn hoặc em thử lại."
          );
          setLoadingAi(false);
          return;
        }
        chosen = shuffle([
          ...data.questions,
          ...chosen.slice(0, Math.max(0, meta.count - data.questions.length)),
        ]);
      } catch {
        setErrorMsg("Mất kết nối tới Cô Ra AI khi tạo đề thi mới.");
        setLoadingAi(false);
        return;
      } finally {
        setLoadingAi(false);
      }
    }

    const totalSec = meta.minutes * 60;
    setExamQuestions(chosen);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setTotalDurationSeconds(totalSec);
    setSecondsLeft(totalSec);
    setSubmitted(false);
    setShowConfirmSubmit(false);
  };

  if (!inExam) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2b1d0e]">
              Phòng kiểm tra thử Lịch sử 10
            </h1>
            <p className="text-sm md:text-base text-[#5c4328] mt-1">
              Mô phỏng bài kiểm tra chính thức tại Trường THCS, THPT Ngôi Sao với đồng hồ đếm ngược, đánh dấu câu phân vân và bảng điểm chi tiết theo chủ đề.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(["15p", "45p", "hk"] as ExamPreset[]).map((key) => {
              const info = presetMeta[key];
              const active = preset === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPreset(key)}
                  className={`text-left rounded-xl border p-5 transition-colors space-y-2 ${
                    active
                      ? "border-[#801812] bg-[#f8efd7] ring-1 ring-[#801812]"
                      : "border-[#d9b56c] bg-[#fbf6e8] hover:bg-[#f3ead3]"
                  }`}
                >
                  <div className="text-xs font-bold text-[#801812] tabular-nums">
                    {info.minutes} phút · {info.count} câu hỏi
                  </div>
                  <h2 className="text-lg font-bold text-[#2b1d0e]">{info.title}</h2>
                  <p className="text-sm text-[#5c4328]">{info.description}</p>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#e7d8b5]">
            {preset === "15p" && (
              <div>
                <label className="block text-xs font-bold text-[#5c4328] mb-1.5">
                  Phạm vi đề kiểm tra 15 phút
                </label>
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#fbf6e8] border border-[#d9b56c] rounded-lg text-[#2b1d0e]"
                >
                  <option value="all">Tổng hợp ngẫu nhiên 7 chủ đề</option>
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex items-center">
              <label className="inline-flex items-center gap-2 text-sm text-[#2b1d0e] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAiQuestions}
                  onChange={(e) => setIncludeAiQuestions(e.target.checked)}
                  className="w-4 h-4 accent-[#801812]"
                />
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#801812]" />
                  Bổ sung câu hỏi mới do Cô Ra AI biên soạn vào đề thi
                </span>
              </label>
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={loadingAi}
              onClick={startExam}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] disabled:opacity-60 transition-colors"
            >
              {loadingAi ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ClipboardCheck className="w-4 h-4" />
              )}
              {loadingAi ? "Đang khởi tạo đề thi..." : "Bắt đầu làm bài kiểm tra"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = examQuestions[currentIdx];
  const answeredCount = examQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctTotal = examQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const finalScore = Math.round((correctTotal / examQuestions.length) * 100) / 10;
  const gradeInfo = classifyGrade(finalScore);
  const isUrgent = !submitted && secondsLeft <= 60;

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[#801812]">
            {presetMeta[preset].title}
          </div>
          <div className="text-sm font-bold text-[#2b1d0e] tabular-nums">
            Đã làm {answeredCount}/{examQuestions.length} câu
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!submitted ? (
            <>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-bold tabular-nums ${
                  isUrgent
                    ? "bg-red-50 text-red-900 border-red-300"
                    : "bg-[#fbf6e8] text-[#2b1d0e] border-[#d9b56c]"
                }`}
              >
                <Clock className="w-4 h-4" />
                Còn lại: {formatDuration(secondsLeft)}
              </div>
              <button
                type="button"
                onClick={() => setShowConfirmSubmit(true)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors whitespace-nowrap"
              >
                Nộp bài thi
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setExamQuestions([])}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Làm đề kiểm tra khác
            </button>
          )}
        </div>
      </div>

      {/* Confirm Early Submit Modal */}
      {showConfirmSubmit && !submitted && (
        <div
          role="dialog"
          aria-modal="true"
          className="rounded-xl border border-[#801812] bg-[#fffdf7] p-5 shadow-md space-y-3"
        >
          <h3 className="text-lg font-bold text-[#2b1d0e]">
            Xác nhận nộp bài kiểm tra?
          </h3>
          <p className="text-sm text-[#5c4328]">
            Em đã trả lời <strong className="tabular-nums">{answeredCount}/{examQuestions.length}</strong> câu hỏi. Sau khi nộp, hệ thống sẽ chấm điểm và lưu vào bảng kết quả học tập.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => finalizeExam(answers, examQuestions)}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c]"
            >
              Đồng ý nộp bài
            </button>
            <button
              type="button"
              onClick={() => setShowConfirmSubmit(false)}
              className="px-4 py-2 text-sm font-semibold text-[#5c4328] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3]"
            >
              Quay lại làm tiếp
            </button>
          </div>
        </div>
      )}

      {/* Result Banner */}
      {submitted && (
        <div className="rounded-xl border border-[#c9ab73] bg-[#fffdf7] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#801812]">
                Phiếu chấm điểm kiểm tra thử – Cô Ra AI
              </div>
              <h2 className="text-2xl font-bold text-[#2b1d0e] tabular-nums">
                Điểm số: {finalScore}/10 ({correctTotal}/{examQuestions.length} câu đúng)
              </h2>
              <p className="text-sm text-[#5c4328]">
                Kết quả đã được lưu tự động vào mục Kết quả học tập.
              </p>
            </div>
            <div className={`px-4 py-2 rounded-lg border text-sm font-bold ${gradeInfo.toneClass}`}>
              Xếp loại: {gradeInfo.label}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-2 border-t border-[#e7d8b5]">
            {Array.from(
              examQuestions.reduce((map, q) => {
                const tTitle = getTopicById(q.topicId)?.title || "Lịch sử 10";
                const cur = map.get(q.topicId) || { title: tTitle, correct: 0, total: 0 };
                cur.total += 1;
                if (answers[q.id] === q.correctIndex) cur.correct += 1;
                map.set(q.topicId, cur);
                return map;
              }, new Map<string, { title: string; correct: number; total: number }>())
            ).map(([tid, info]) => (
              <div
                key={tid}
                className="rounded-lg border border-[#e7d8b5] bg-[#fbf6e8] px-3 py-2 text-xs flex items-center justify-between gap-2"
              >
                <span className="font-semibold text-[#2b1d0e] truncate">
                  {info.title}
                </span>
                <span className="font-bold text-[#801812] tabular-nums shrink-0">
                  {info.correct}/{info.total}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNavigateToResults}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c]"
            >
              Xem báo cáo & biểu đồ kết quả
            </button>
            <button
              type="button"
              onClick={() => setExamQuestions([])}
              className="px-4 py-2 text-sm font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3]"
            >
              Chọn đề thi mới
            </button>
          </div>
        </div>
      )}

      {/* Grid Layout: Question + Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#801812]">
              Câu {currentIdx + 1}/{examQuestions.length} · Mức độ: {currentQ.difficulty}
            </span>
            {!submitted && (
              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded border transition-colors ${
                  flagged[currentQ.id]
                    ? "bg-amber-100 text-amber-900 border-amber-400"
                    : "bg-[#fbf6e8] text-[#5c4328] border-[#d9b56c] hover:bg-[#f3ead3]"
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {flagged[currentQ.id] ? "Đã đánh dấu xem lại" : "Đánh dấu xem lại"}
              </button>
            )}
          </div>

          <h3 className="text-lg md:text-xl font-bold text-[#2b1d0e] leading-relaxed">
            {currentQ.question}
          </h3>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, oIdx) => {
              const isChosen = answers[currentQ.id] === oIdx;
              const isRight = currentQ.correctIndex === oIdx;

              let style =
                "border-[#d9b56c] bg-[#fbf6e8] text-[#2b1d0e] hover:bg-[#f3ead3]";
              if (submitted) {
                if (isRight) {
                  style =
                    "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                } else if (isChosen && !isRight) {
                  style = "border-red-400 bg-red-50 text-red-950";
                } else {
                  style = "border-[#e7d8b5] bg-[#fffdf7] text-[#5c4328]";
                }
              } else if (isChosen) {
                style =
                  "border-[#801812] bg-[#f3e3be] text-[#2b1d0e] font-semibold";
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={submitted}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }))
                  }
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-colors flex items-start justify-between gap-3 ${style}`}
                >
                  <span className="text-sm md:text-base">
                    <strong className="mr-2">{OPTION_LETTERS[oIdx]}.</strong>
                    {opt}
                  </span>
                  {submitted && isRight && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Đúng
                    </span>
                  )}
                  {submitted && isChosen && !isRight && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-800 shrink-0 mt-0.5">
                      <XCircle className="w-4 h-4" />
                      Sai
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="rounded-lg border border-[#d9b56c] bg-[#fbf6e8] p-4 text-sm text-[#2b1d0e]">
              <strong className="text-[#801812]">Giải thích đáp án: </strong>
              {currentQ.explanation}
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-[#e7d8b5]">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              Câu trước
            </button>
            <button
              type="button"
              disabled={currentIdx === examQuestions.length - 1}
              onClick={() =>
                setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] disabled:opacity-40"
            >
              Câu tiếp
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Side Question Navigator */}
        <aside className="lg:col-span-4 rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-5 space-y-4 h-fit">
          <h3 className="text-base font-bold text-[#2b1d0e]">
            Bảng câu hỏi ({answeredCount}/{examQuestions.length})
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {examQuestions.map((q, idx) => {
              const chosen = answers[q.id] !== undefined;
              const isFlag = Boolean(flagged[q.id]);
              let cls = "bg-[#fbf6e8] text-[#2b1d0e] border-[#d9b56c]";
              if (submitted) {
                cls =
                  answers[q.id] === q.correctIndex
                    ? "bg-emerald-50 text-emerald-900 border-emerald-400"
                    : "bg-red-50 text-red-900 border-red-400";
              } else if (isFlag) {
                cls = "bg-amber-100 text-amber-950 border-amber-500";
              } else if (chosen) {
                cls = "bg-[#ebd6ab] text-[#2b1d0e] border-[#801812]";
              }
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-md border text-xs font-bold tabular-nums ${cls} ${
                    idx === currentIdx ? "ring-2 ring-[#801812]" : ""
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[#5c4328] space-y-1 pt-2 border-t border-[#e7d8b5]">
            <div>• Nền đậm: Đã chọn đáp án</div>
            <div>• Nền vàng cam: Đã đánh dấu xem lại</div>
            <div>• Hết giờ hệ thống tự động thu bài và chấm điểm</div>
          </div>
        </aside>
      </div>
    </div>
  );
};
