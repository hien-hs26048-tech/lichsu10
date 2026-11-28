import React, { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  MessageSquare,
  Search,
  Star,
} from "lucide-react";
import { LESSONS, TOPICS } from "../data/curriculum";
import type { StudentProgress } from "../types";

interface TopicsViewProps {
  progress: StudentProgress;
  onOpenLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onStartTopicQuiz: (topicId: string) => void;
  onAskAiAboutLesson: (lessonId: string) => void;
}

export const TopicsView: React.FC<TopicsViewProps> = ({
  progress,
  onOpenLesson,
  onToggleComplete,
  onToggleBookmark,
  onStartTopicQuiz,
  onAskAiAboutLesson,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicFilter, setSelectedTopicFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "completed" | "pending">("all");

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOPICS.filter((t) =>
      selectedTopicFilter === "all" ? true : t.id === selectedTopicFilter
    )
      .map((topic) => {
        const lessons = LESSONS.filter((lesson) => {
          if (lesson.topicId !== topic.id) return false;
          const isCompleted = progress.completedLessons.includes(lesson.id);
          if (statusFilter === "completed" && !isCompleted) return false;
          if (statusFilter === "pending" && isCompleted) return false;
          if (!q) return true;
          const haystack = [
            lesson.title,
            lesson.period,
            ...lesson.objectives,
            ...lesson.keyTerms.map((k) => `${k.term} ${k.definition}`),
            ...lesson.summarySections.map((s) => `${s.heading} ${s.content}`),
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(q);
        });
        return { topic, lessons };
      })
      .filter((group) => group.lessons.length > 0);
  }, [searchQuery, selectedTopicFilter, statusFilter, progress.completedLessons]);

  const totalCompleted = progress.completedLessons.length;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2b1d0e]">
              Kho chủ đề Lịch sử 10
            </h1>
            <p className="text-sm md:text-base text-[#5c4328] mt-1">
              Trọn bộ 7 chủ đề · 12 bài học chuẩn Chương trình GDPT 2018 · Đã hoàn thành{" "}
              <span className="font-bold text-[#801812] tabular-nums">
                {totalCompleted}/{LESSONS.length}
              </span>{" "}
              bài
            </p>
          </div>
        </div>

        {/* Search and Filter Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-2">
          <div className="lg:col-span-5 relative">
            <Search className="w-4 h-4 text-[#6e1c13] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm bài học, nhân vật, di sản, sự kiện..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#fbf6e8] border border-[#d9b56c] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812]"
            />
          </div>

          <div className="lg:col-span-4">
            <select
              value={selectedTopicFilter}
              onChange={(e) => setSelectedTopicFilter(e.target.value)}
              aria-label="Lọc theo chủ đề"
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

          <div className="lg:col-span-3 flex items-center gap-1 p-1 bg-[#f3ead3] rounded-lg">
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                statusFilter === "all"
                  ? "bg-[#fffdf7] text-[#2b1d0e] shadow-xs"
                  : "text-[#5c4328] hover:text-[#2b1d0e]"
              }`}
            >
              Tất cả
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter("pending")}
              className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                statusFilter === "pending"
                  ? "bg-[#fffdf7] text-[#2b1d0e] shadow-xs"
                  : "text-[#5c4328] hover:text-[#2b1d0e]"
              }`}
            >
              Chưa học
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter("completed")}
              className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                statusFilter === "completed"
                  ? "bg-[#fffdf7] text-[#2b1d0e] shadow-xs"
                  : "text-[#5c4328] hover:text-[#2b1d0e]"
              }`}
            >
              Đã xong
            </button>
          </div>
        </div>
      </div>

      {/* Topic Groups */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-8 text-center space-y-3">
          <p className="text-base font-semibold text-[#2b1d0e]">
            Không tìm thấy bài học phù hợp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedTopicFilter("all");
              setStatusFilter("all");
            }}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredTopics.map(({ topic, lessons }) => {
            const topicDone = topic.lessonIds.filter((id) =>
              progress.completedLessons.includes(id)
            ).length;
            const topicPct = Math.round((topicDone / topic.lessonIds.length) * 100);

            return (
              <section
                key={topic.id}
                className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e7d8b5] pb-4">
                  <div className="space-y-1 max-w-3xl">
                    <div className="text-xs font-semibold text-[#801812]">
                      Chủ đề {topic.number} · Hoàn thành {topicDone}/{topic.lessonIds.length} bài ({topicPct}%)
                    </div>
                    <h2 className="text-xl font-bold text-[#2b1d0e]">{topic.title}</h2>
                    <p className="text-sm text-[#5c4328]">{topic.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartTopicQuiz(topic.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#6e1c13] border border-[#c9ab73] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Layers className="w-4 h-4" />
                    Ôn trắc nghiệm chủ đề
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lessons.map((lesson) => {
                    const isDone = progress.completedLessons.includes(lesson.id);
                    const isBookmarked = progress.bookmarkedLessons.includes(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        className="rounded-lg border border-[#e7d8b5] bg-[#fbf6e8] p-4 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="text-xs text-[#5c4328] flex items-center gap-2 flex-wrap">
                              <span>{lesson.period}</span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Clock className="w-3.5 h-3.5" />
                                {lesson.durationMinutes} phút
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onToggleBookmark(lesson.id)}
                              title={isBookmarked ? "Bỏ đánh dấu lưu" : "Lưu bài học"}
                              className={`p-1 rounded hover:bg-[#efe3c4] transition-colors ${
                                isBookmarked ? "text-[#a16207]" : "text-[#8c7251]"
                              }`}
                            >
                              <Star
                                className="w-4 h-4"
                                fill={isBookmarked ? "currentColor" : "none"}
                              />
                            </button>
                          </div>

                          <h3 className="text-base font-bold text-[#2b1d0e]">
                            {lesson.title}
                          </h3>

                          <ul className="space-y-1 text-sm text-[#5c4328]">
                            {lesson.objectives.slice(0, 2).map((obj, idx) => (
                              <li key={idx} className="leading-snug">
                                • {obj}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e7d8b5]">
                          <button
                            type="button"
                            onClick={() => onToggleComplete(lesson.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                              isDone
                                ? "bg-emerald-50 text-emerald-900 border-emerald-300"
                                : "bg-[#fffdf7] text-[#5c4328] border-[#d9b56c] hover:bg-[#f3ead3]"
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Circle className="w-3.5 h-3.5" />
                            )}
                            {isDone ? "Đã học xong" : "Đánh dấu đã học"}
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onAskAiAboutLesson(lesson.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fffdf7] rounded-md hover:bg-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              Hỏi AI
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenLesson(lesson.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#801812] rounded-md hover:bg-[#64110c] transition-colors whitespace-nowrap shrink-0"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              Xem tóm tắt
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
