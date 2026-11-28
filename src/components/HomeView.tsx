import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  Download,
  Play,
  User,
} from "lucide-react";
import { LESSONS } from "../data/curriculum";
import type { ModuleId, StudentProgress } from "../types";
import {
  AiTutorBotEmblem,
  BookStackCardIcon,
  ChecklistClipboardIcon,
  DiplomaCapIcon,
  GrowthBarChartIcon,
  HeroBackdropArtwork,
  LotusScrollAccent,
  NgoiSaoCrest,
  OpenBookCardIcon,
  QuillBookEmblem,
  ScalesEmblem,
  TeacherCapEmblem,
} from "./HeritageArt";

interface HomeViewProps {
  progress: StudentProgress;
  onUpdateProfile: (name: string, className: string) => void;
  onNavigate: (module: ModuleId) => void;
  onOpenLesson: (lessonId: string) => void;
  onStartBalancedQuiz: (count: number) => void;
  onOpenPractice: (tab: "p1" | "p2" | "p3") => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  onUpdateProfile,
  onNavigate,
  onOpenLesson,
  onStartBalancedQuiz,
  onOpenPractice,
}) => {
  const [studentInput, setStudentInput] = useState(
    progress.studentName === "Học sinh Ngôi Sao" ? "" : progress.studentName
  );
  const [selectedLessonDropdownOpen, setSelectedLessonDropdownOpen] = useState(false);
  const [quizCount, setQuizCount] = useState<number>(10);

  const nextLesson =
    LESSONS.find((l) => !progress.completedLessons.includes(l.id)) || LESSONS[0];

  const handleStartLearning = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = studentInput.trim();
    if (cleaned) {
      onUpdateProfile(cleaned, progress.className || "10A1");
    }
    onOpenLesson(nextLesson.id);
  };

  const displayName = studentInput.trim() || progress.studentName;

  return (
    <div className="relative overflow-hidden pb-6">
      {/* Decorative Historical Hero Backdrop */}
      <HeroBackdropArtwork />

      <div className="relative z-10 max-w-[1320px] mx-auto px-3 sm:px-6 pt-3 md:pt-5 space-y-5">
        {/* Top Hero Header Matching Mockup */}
        <header className="grid grid-cols-1 md:grid-cols-12 items-start gap-4">
          {/* Left School Logo & Name */}
          <div className="md:col-span-3 flex items-center gap-2.5 pt-1">
            <NgoiSaoCrest />
            <span className="text-base md:text-lg font-bold text-[#6e1c13] leading-tight">
              Trường THCS, THPT Ngôi Sao
            </span>
          </div>

          {/* Center Title + Quill + Tagline */}
          <div className="md:col-span-6 flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-3 md:gap-4">
              <QuillBookEmblem />
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-[#7f1811] leading-[1.08]">
                  SỬ HỌC AI
                  <span className="block">LỊCH SỬ 10</span>
                </h1>
              </div>
            </div>

            {/* Ornamental divider */}
            <div className="mt-2 flex items-center justify-center gap-2 w-64 sm:w-80">
              <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-[#9c4c1b]" />
              <span className="text-[#801812] text-xs font-bold">❖</span>
              <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-[#9c4c1b]" />
            </div>

            <p className="mt-1.5 text-base sm:text-lg italic font-bold text-[#7f1811]">
              Học thông minh – Ôn hiệu quả – Vững tương lai
            </p>
          </div>

          {/* Right Teacher Info */}
          <div className="md:col-span-3 flex md:justify-end pt-1">
            <div className="flex flex-col items-start md:items-end text-left md:text-right">
              <div className="flex items-center gap-2">
                <TeacherCapEmblem />
                <span className="text-base md:text-lg font-bold text-[#5a2b0d]">
                  Giáo viên: <span className="italic text-[#7f1811]">Cô Ra AI</span>
                </span>
              </div>
              <p className="mt-0.5 text-sm md:text-base font-bold text-[#5a2b0d]">
                Người thực hiện: <span className="italic text-[#7f1811]">Đinh Thu Hiền 10A2</span>
              </p>
              <div className="mt-1 h-[1.5px] w-48 bg-[#b88b44]" />
              <p className="mt-1 text-sm italic font-semibold text-[#5c3a21]">
                “Khám phá quá khứ – Kiến tạo tương lai”
              </p>
            </div>
          </div>
        </header>

        {/* Center Student Greeting & Name Input Bar */}
        <section className="flex justify-center">
          <form
            onSubmit={handleStartLearning}
            className="w-full max-w-3xl rounded-2xl parchment-panel px-5 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 flex-1 min-w-[260px]">
              <div className="w-9 h-9 rounded-full bg-[#e9d29c] border border-[#c99e52] flex items-center justify-center text-[#5c3012] shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 flex-1">
                <div className="text-sm leading-tight shrink-0">
                  <div className="font-bold text-[#4a220c]">
                    {displayName && displayName !== "Học sinh Ngôi Sao"
                      ? `Xin chào, ${displayName}!`
                      : "Xin chào bạn!"}
                  </div>
                  <label
                    htmlFor="student-name-input"
                    className="font-bold text-[#4a220c]"
                  >
                    Nhập tên học sinh:
                  </label>
                </div>
                <input
                  id="student-name-input"
                  type="text"
                  value={studentInput}
                  onChange={(e) => setStudentInput(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn An"
                  className="flex-1 min-w-[160px] px-3 py-1.5 text-sm bg-[#fffdf7] border border-[#cfab66] rounded-lg text-[#2b1d0e] placeholder:italic placeholder:text-[#9a7f56] focus:outline-none focus:ring-2 focus:ring-[#801812]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-gold-cta inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Bắt đầu học
            </button>
          </form>
        </section>

        {/* ROW 1: 4 Feature Cards (Matching Mockup Proportions) */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
          {/* Card 1: Tóm tắt / Ôn tập theo chủ đề */}
          <button
            type="button"
            onClick={() => onNavigate("topics")}
            className="lg:col-span-3 rounded-2xl parchment-panel p-5 flex flex-col items-center justify-center text-center gap-2.5 hover:border-[#801812] hover:shadow-md transition-all cursor-pointer"
          >
            <OpenBookCardIcon />
            <div>
              <h2 className="text-xl font-bold text-[#4a220c] leading-snug">
                Tóm tắt
                <span className="block">Ôn tập theo chủ đề</span>
              </h2>
              <p className="mt-1.5 text-sm italic text-[#5c3a21]">
                Nắm vững kiến thức trọng tâm
              </p>
            </div>
            <span className="text-xs font-semibold text-[#801812] tabular-nums">
              Đã học {progress.completedLessons.length}/{LESSONS.length} bài
            </span>
          </button>

          {/* Card 2: Chọn bài học */}
          <div className="lg:col-span-3 rounded-2xl parchment-panel p-5 flex flex-col items-center justify-center text-center gap-2.5 relative">
            <BookStackCardIcon />
            <h2 className="text-xl font-bold text-[#4a220c]">Chọn bài học</h2>
            <button
              type="button"
              onClick={() => setSelectedLessonDropdownOpen((o) => !o)}
              className="inline-flex items-center justify-center gap-1.5 text-sm italic text-[#5c3a21] hover:text-[#801812] transition-colors cursor-pointer"
            >
              <span>Khám phá các bài học trong SGK Lịch sử 10</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  selectedLessonDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {selectedLessonDropdownOpen && (
              <div className="w-full mt-2 rounded-xl border border-[#cfa75d] bg-[#fffdf7] p-2 text-left max-h-52 overflow-y-auto shadow-md z-20 space-y-1">
                {LESSONS.map((lesson) => (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      setSelectedLessonDropdownOpen(false);
                      onOpenLesson(lesson.id);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-md text-xs text-[#3b1a0c] hover:bg-[#f6e3ae] flex items-center justify-between gap-2"
                  >
                    <span className="truncate font-medium">{lesson.title}</span>
                    {progress.completedLessons.includes(lesson.id) && (
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Card 3: Ôn tập trắc nghiệm (Wider 4-col center card) */}
          <div className="lg:col-span-4 rounded-2xl parchment-panel p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-3 border-b border-[#e5cb8d] pb-2.5">
              <ChecklistClipboardIcon />
              <h2 className="text-xl md:text-2xl font-bold text-[#4a220c]">
                Ôn tập trắc nghiệm
              </h2>
            </div>

            <div className="grid grid-cols-12 gap-3 items-center flex-1">
              {/* Radio options 10 / 20 / 30 / 40 */}
              <div className="col-span-5 space-y-1.5 pr-2 border-r border-[#dfc182]">
                {[10, 20, 30, 40].map((num) => (
                  <label
                    key={num}
                    className="flex items-center gap-2 text-sm font-semibold text-[#3b1a0c] cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="home-quiz-count"
                      checked={quizCount === num}
                      onChange={() => setQuizCount(num)}
                      className="w-4 h-4 accent-[#801812]"
                    />
                    <span className="tabular-nums">{num} câu</span>
                  </label>
                ))}
              </div>

              {/* Difficulty ratio */}
              <div className="col-span-7 space-y-1.5 pl-1">
                <div className="text-sm font-bold text-[#4a220c]">Tỷ lệ câu hỏi:</div>
                <div className="space-y-1 text-xs sm:text-sm text-[#3b1a0c]">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="tabular-nums">40% Nhận biết</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="tabular-nums">40% Thông hiểu</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="tabular-nums">20% Vận dụng</span>
                  </div>
                </div>

                <div className="pt-1.5">
                  <button
                    type="button"
                    onClick={() => onStartBalancedQuiz(quizCount)}
                    className="btn-maroon-cta inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white whitespace-nowrap cursor-pointer"
                  >
                    Bắt đầu làm bài
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Kiểm tra thử */}
          <button
            type="button"
            onClick={() => onNavigate("exam")}
            className="lg:col-span-2 rounded-2xl parchment-panel p-5 flex flex-col items-center justify-between text-center gap-2 hover:border-[#801812] hover:shadow-md transition-all cursor-pointer"
          >
            <ChecklistClipboardIcon withPencil />
            <h2 className="text-xl font-bold text-[#4a220c]">Kiểm tra thử</h2>
            <div className="flex items-center gap-2">
              <ScalesEmblem />
              <p className="text-xs italic text-[#5c3a21] text-left leading-snug">
                Đánh giá năng lực cùng Sử Học AI
              </p>
            </div>
          </button>
        </section>

        {/* ROW 2: 3 Feature Cards + Right Quote Scroll */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
          {/* Card 5: Thực hành bài tập */}
          <div className="lg:col-span-3 rounded-2xl parchment-panel p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <DiplomaCapIcon />
              <h2 className="text-lg font-bold text-[#4a220c]">
                Thực hành bài tập
              </h2>
            </div>

            <div className="space-y-1.5 text-sm text-[#3b1a0c] pl-1">
              {(
                [
                  { tab: "p1", label: "Bài 1: Thực hành" },
                  { tab: "p2", label: "Bài 2: Thực hành" },
                  { tab: "p3", label: "Bài 3: Thực hành" },
                ] as const
              ).map((item) => (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => onOpenPractice(item.tab)}
                  className="w-full text-left flex items-center gap-2 hover:text-[#801812] transition-colors cursor-pointer"
                >
                  <span className="w-4 h-4 rounded-full bg-emerald-700 text-white inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() => onOpenPractice("p1")}
                className="btn-maroon-cta inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white whitespace-nowrap cursor-pointer"
              >
                Luyện tập ngay
                <Play className="w-3 h-3 fill-current" />
              </button>
            </div>
          </div>

          {/* Card 6: Kết quả & Thống kê */}
          <div className="lg:col-span-3 rounded-2xl parchment-panel p-5 flex flex-col justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <GrowthBarChartIcon />
              <h2 className="text-lg font-bold text-[#4a220c]">
                Kết quả &amp; Thống kê
              </h2>
            </div>

            <div className="space-y-1.5 text-sm text-[#3b1a0c] pl-1">
              <button
                type="button"
                onClick={() => onNavigate("results")}
                className="w-full text-left flex items-center gap-2 hover:text-[#801812] cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-700 text-white inline-flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </span>
                <span>Xem kết quả làm bài</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("results")}
                className="w-full text-left flex items-center gap-2 hover:text-[#801812] cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-700 text-white inline-flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </span>
                <span>Biểu đồ tiến bộ</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("results")}
                className="w-full text-left flex items-center gap-2 hover:text-[#801812] cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-700 text-white inline-flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" />
                </span>
                <span>Xuất file kết quả</span>
              </button>
            </div>

            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate("results")}
                className="btn-maroon-cta inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white whitespace-nowrap cursor-pointer"
              >
                Tải file Excel/PDF
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 7: Trợ lý AI */}
          <div className="lg:col-span-3 rounded-2xl parchment-panel p-5 flex flex-col justify-between gap-2">
            <h2 className="text-lg font-bold text-[#4a220c] text-center">
              Trợ lý AI
            </h2>

            <div className="flex items-center gap-2">
              <AiTutorBotEmblem />
              <div className="rounded-xl border border-[#bcd0e6] bg-[#f4f8fd] px-3 py-2 text-xs text-[#2b3d52] leading-snug shadow-xs">
                Tạo thêm câu hỏi mới theo nhu cầu của bạn!
              </div>
            </div>

            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate("ai")}
                className="btn-maroon-cta inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-white whitespace-nowrap cursor-pointer"
              >
                Khám phá ngay
                <Play className="w-3 h-3 fill-current" />
              </button>
            </div>
          </div>

          {/* Right Scroll Quote Box */}
          <div className="lg:col-span-3 flex flex-col justify-between rounded-2xl border-2 border-[#b48036] bg-gradient-to-br from-[#f8e3ac] via-[#fdf1cc] to-[#e9c472] p-5 shadow-md relative overflow-hidden">
            {/* Rolled parchment top & bottom visual bars */}
            <div className="h-2.5 -mx-5 -mt-5 mb-3 bg-gradient-to-b from-[#b67a29] to-[#dfae56] border-b border-[#8e5b19]" />

            <div className="flex-1 flex flex-col items-center justify-center text-center px-1 space-y-2">
              <blockquote className="text-base md:text-lg italic font-bold text-[#7f1811] leading-snug">
                “Lịch sử là hành trình của dân tộc, là bài học vô giá cho hôm nay và mai sau.”
              </blockquote>
              <div className="flex items-center justify-center gap-2 w-40">
                <span className="h-[1px] flex-1 bg-[#8e4b16]" />
                <span className="text-xs text-[#7f1811]">❧</span>
                <span className="h-[1px] flex-1 bg-[#8e4b16]" />
              </div>
            </div>

            <div className="flex items-end justify-between pt-2">
              <span className="text-[11px] font-semibold text-[#6e3a16]">
                CÔ RA AI – TRỢ LÝ HỌC LỊCH SỬ
              </span>
              <LotusScrollAccent />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
