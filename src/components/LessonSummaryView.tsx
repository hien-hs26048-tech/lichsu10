import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  Loader2,
  MessageSquare,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { LESSONS, TOPICS, getLessonById, getTopicById } from "../data/curriculum";
import type { StudentProgress } from "../types";

interface LessonSummaryViewProps {
  selectedLessonId: string;
  progress: StudentProgress;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onStartLessonQuiz: (topicId: string, lessonId: string) => void;
  onAskAiAboutLesson: (lessonId: string) => void;
}

export const LessonSummaryView: React.FC<LessonSummaryViewProps> = ({
  selectedLessonId,
  progress,
  onSelectLesson,
  onToggleComplete,
  onStartLessonQuiz,
  onAskAiAboutLesson,
}) => {
  const lesson = getLessonById(selectedLessonId) || LESSONS[0];
  const topic = getTopicById(lesson.topicId) || TOPICS[0];
  const lessonIndex = LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIndex > 0 ? LESSONS[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < LESSONS.length - 1 ? LESSONS[lessonIndex + 1] : null;

  const isCompleted = progress.completedLessons.includes(lesson.id);

  const [aiMode, setAiMode] = useState<"deep" | "mnemonic" | "exam" | null>(null);
  const [aiText, setAiText] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState("");

  useEffect(() => {
    setAiText("");
    setAiError("");
    setAiMode(null);
    setSpeechNotice("");
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [lesson.id]);

  const handleSpeakSummary = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeechNotice("Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói tiếng Việt.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToRead = [
      lesson.title,
      ...lesson.summarySections.map((s) => `${s.heading}. ${s.content}`),
      lesson.studyTip,
    ].join(". ");

    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = "vi-VN";
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechNotice("Không thể phát giọng đọc trên thiết bị này.");
    };
    setSpeechNotice("");
    setIsSpeaking(true);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleExplainWithAi = async (mode: "deep" | "mnemonic" | "exam") => {
    setAiMode(mode);
    setAiLoading(true);
    setAiError("");
    try {
      const res = await fetch("/api/ai/explain-lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonTitle: lesson.title,
          topicTitle: topic.title,
          focusMode: mode,
        }),
      });
      const data = (await res.json()) as { explanation?: string; error?: string };
      if (!res.ok || data.error) {
        setAiError(data.error || "Không thể nhận phân tích từ Cô Ra AI.");
      } else {
        setAiText(data.explanation || "");
      }
    } catch {
      setAiError("Mất kết nối tới máy chủ Cô Ra AI. Vui lòng thử lại.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Lesson Sidebar Selector */}
      <aside className="lg:col-span-4 space-y-3">
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-4 space-y-3">
          <h2 className="text-base font-bold text-[#2b1d0e]">
            Mục lục 12 bài học
          </h2>
          <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
            {TOPICS.map((t) => (
              <div key={t.id} className="space-y-1.5">
                <div className="text-xs font-bold text-[#801812]">
                  {t.title}
                </div>
                <div className="space-y-1">
                  {t.lessonIds.map((lid) => {
                    const item = getLessonById(lid);
                    if (!item) return null;
                    const active = item.id === lesson.id;
                    const done = progress.completedLessons.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectLesson(item.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm border transition-colors flex items-start justify-between gap-2 ${
                          active
                            ? "bg-[#801812] text-white border-[#801812] font-semibold"
                            : "bg-[#fbf6e8] text-[#2b1d0e] border-[#e7d8b5] hover:bg-[#f3ead3]"
                        }`}
                      >
                        <span className="leading-snug">{item.title}</span>
                        {done && (
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              active ? "text-amber-200" : "text-emerald-700"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Lesson Content */}
      <article className="lg:col-span-8 space-y-6">
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e7d8b5] pb-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#801812] flex items-center gap-2 flex-wrap">
                <span>{topic.title}</span>
                <span aria-hidden="true">·</span>
                <span>{lesson.period}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  {lesson.durationMinutes} phút
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#2b1d0e]">
                {lesson.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSpeakSummary}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
              >
                {isSpeaking ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
                {isSpeaking ? "Dừng đọc" : "Nghe tóm tắt"}
              </button>
              <button
                type="button"
                onClick={() => onToggleComplete(lesson.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? "bg-emerald-50 text-emerald-900 border-emerald-300"
                    : "bg-[#801812] text-white border-[#801812] hover:bg-[#64110c]"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Circle className="w-4 h-4" />
                )}
                {isCompleted ? "Đã hoàn thành bài học" : "Đánh dấu hoàn thành"}
              </button>
            </div>
          </div>

          {speechNotice && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-sm text-amber-900">
              {speechNotice}
            </div>
          )}

          {/* Objectives */}
          <div className="rounded-lg border border-[#e7d8b5] bg-[#fbf6e8] p-4 space-y-2">
            <h2 className="text-base font-bold text-[#6e1c13]">
              Mục tiêu cần đạt
            </h2>
            <ul className="space-y-1 text-sm text-[#2b1d0e]">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx}>• {obj}</li>
              ))}
            </ul>
          </div>

          {/* Core Summary Sections */}
          <div className="space-y-5">
            {lesson.summarySections.map((sec, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="text-xl font-bold text-[#2b1d0e]">{sec.heading}</h2>
                <p className="text-base text-[#2b1d0e] leading-relaxed">{sec.content}</p>
                <ul className="rounded-lg border border-[#e7d8b5] bg-[#fcf9ef] p-3.5 space-y-1.5 text-sm text-[#5c4328]">
                  {sec.keyPoints.map((kp, pIdx) => (
                    <li key={pIdx} className="leading-relaxed">
                      <span className="font-bold text-[#801812]">Ý chính:</span> {kp}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Timeline & Key Terms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-lg border border-[#e7d8b5] bg-[#fbf6e8] p-4 space-y-3">
              <h3 className="text-base font-bold text-[#6e1c13]">
                Mốc thời gian tiêu biểu
              </h3>
              <ul className="space-y-2.5 text-sm">
                {lesson.timeline.map((item, idx) => (
                  <li key={idx} className="border-b border-[#e7d8b5] last:border-b-0 pb-2 last:pb-0">
                    <div className="font-bold text-[#801812] tabular-nums">{item.year}</div>
                    <div className="text-[#2b1d0e]">{item.event}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#e7d8b5] bg-[#fbf6e8] p-4 space-y-3">
              <h3 className="text-base font-bold text-[#6e1c13]">
                Thuật ngữ & Khái niệm cốt lõi
              </h3>
              <dl className="space-y-2.5 text-sm">
                {lesson.keyTerms.map((term, idx) => (
                  <div key={idx} className="border-b border-[#e7d8b5] last:border-b-0 pb-2 last:pb-0">
                    <dt className="font-bold text-[#2b1d0e]">{term.term}</dt>
                    <dd className="text-[#5c4328] mt-0.5">{term.definition}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Primary Source & Teacher Tip */}
          <div className="rounded-lg border border-[#d9b56c] bg-[#f8efd7] p-4 space-y-2">
            <div className="text-xs font-bold text-[#6e1c13] flex items-center gap-1.5">
              <BookMarked className="w-4 h-4" />
              Tư liệu lịch sử trích dẫn
            </div>
            <blockquote className="text-base italic text-[#2b1d0e]">
              “{lesson.primarySource.quote}”
            </blockquote>
            <div className="text-xs text-[#5c4328] text-right font-semibold">
              — {lesson.primarySource.source}
            </div>
          </div>

          <div className="rounded-lg border border-[#d9b56c] bg-[#fffaf0] p-4 text-sm text-[#2b1d0e]">
            <span className="font-bold text-[#801812]">Lời nhắn của Cô Ra AI: </span>
            {lesson.studyTip}
          </div>

          {/* Interactive AI Deep Explanation */}
          <div className="rounded-xl border border-[#c9ab73] bg-[#fbf6e8] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#2b1d0e] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#801812]" />
                Cô Ra AI giảng mở rộng cho bài này
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => handleExplainWithAi("deep")}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                    aiMode === "deep"
                      ? "bg-[#801812] text-white border-[#801812]"
                      : "bg-[#fffdf7] text-[#6e1c13] border-[#d9b56c] hover:bg-[#f3ead3]"
                  }`}
                >
                  Phân tích chuyên sâu
                </button>
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => handleExplainWithAi("mnemonic")}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                    aiMode === "mnemonic"
                      ? "bg-[#801812] text-white border-[#801812]"
                      : "bg-[#fffdf7] text-[#6e1c13] border-[#d9b56c] hover:bg-[#f3ead3]"
                  }`}
                >
                  Mẹo nhớ nhanh
                </button>
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={() => handleExplainWithAi("exam")}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                    aiMode === "exam"
                      ? "bg-[#801812] text-white border-[#801812]"
                      : "bg-[#fffdf7] text-[#6e1c13] border-[#d9b56c] hover:bg-[#f3ead3]"
                  }`}
                >
                  Trọng tâm ra đề
                </button>
              </div>
            </div>

            {aiLoading && (
              <div className="flex items-center gap-2 text-sm text-[#5c4328] py-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#801812]" />
                Cô Ra AI đang soạn phần hướng dẫn cho em...
              </div>
            )}

            {aiError && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{aiError}</span>
              </div>
            )}

            {aiText && !aiLoading && (
              <div className="rounded-lg border border-[#e7d8b5] bg-[#fffdf7] p-4 text-sm text-[#2b1d0e] whitespace-pre-line leading-relaxed">
                {aiText}
              </div>
            )}
          </div>

          {/* Bottom Actions & Prev/Next */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#e7d8b5]">
            <div className="flex items-center gap-2">
              {prevLesson && (
                <button
                  type="button"
                  onClick={() => onSelectLesson(prevLesson.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Bài {prevLesson.number}
                </button>
              )}
              {nextLesson && (
                <button
                  type="button"
                  onClick={() => onSelectLesson(nextLesson.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
                >
                  Bài {nextLesson.number}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onAskAiAboutLesson(lesson.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#6e1c13] border border-[#c9ab73] bg-[#fffdf7] rounded-lg hover:bg-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                Hỏi thêm Cô Ra AI
              </button>
              <button
                type="button"
                onClick={() => onStartLessonQuiz(lesson.topicId, lesson.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors whitespace-nowrap shrink-0"
              >
                <Layers className="w-4 h-4" />
                Làm trắc nghiệm bài này
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};
