import React, { useMemo, useState } from "react";
import {
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  Trash2,
} from "lucide-react";
import { LESSONS, TOPICS } from "../data/curriculum";
import type { StudentProgress } from "../types";
import { classifyGrade, formatDuration } from "../utils/storage";

interface ResultsViewProps {
  progress: StudentProgress;
  onResetProgress: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  progress,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const combinedHistory = useMemo(() => {
    const quizEntries = progress.quizHistory.map((q) => ({
      id: q.id,
      date: q.date,
      typeLabel:
        q.mode === "ai-generated"
          ? "Ôn tập (AI tạo đề)"
          : q.mode === "wrong-review"
            ? "Ôn lại câu sai"
            : "Ôn tập trắc nghiệm",
      title: q.topicTitle,
      detail: `${q.correctCount}/${q.totalQuestions} câu`,
      score10: q.score10,
      durationSeconds: q.durationSeconds,
    }));

    const examEntries = progress.examHistory.map((e) => ({
      id: e.id,
      date: e.date,
      typeLabel: "Kiểm tra thử",
      title: e.title,
      detail: `${e.correctCount}/${e.totalQuestions} câu`,
      score10: e.score10,
      durationSeconds: e.durationSeconds,
    }));

    return [...quizEntries, ...examEntries].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [progress.quizHistory, progress.examHistory]);

  const practiceList = [
    {
      key: "practice1",
      name: "Thực hành 1: Lập bảng niên biểu & Ghép nối di sản",
      data: progress.practiceResults.practice1,
    },
    {
      key: "practice2",
      name: "Thực hành 2: Phân tích tư liệu lịch sử & Di sản",
      data: progress.practiceResults.practice2,
    },
    {
      key: "practice3",
      name: "Thực hành 3: So sánh văn minh Đông – Tây cổ đại",
      data: progress.practiceResults.practice3,
    },
  ];

  const allScores = [
    ...combinedHistory.map((h) => h.score10),
    ...practiceList.filter((p) => p.data?.completed).map((p) => p.data!.score10),
  ];

  const avgScore =
    allScores.length > 0
      ? Math.round((allScores.reduce((a, b) => a + b, 0) / allScores.length) * 10) / 10
      : 0;

  const lessonCompletionPct = Math.round(
    (progress.completedLessons.length / LESSONS.length) * 100
  );

  // Per-topic completion & quiz/exam accuracy
  const topicMetrics = useMemo(() => {
    return TOPICS.map((topic) => {
      const doneLessons = topic.lessonIds.filter((id) =>
        progress.completedLessons.includes(id)
      ).length;
      const lessonPct = Math.round((doneLessons / topic.lessonIds.length) * 100);

      const topicQuizzes = progress.quizHistory.filter(
        (q) => q.topicId === topic.id
      );
      const examSlices = progress.examHistory.flatMap((e) =>
        e.topicBreakdown.filter((b) => b.topicId === topic.id && b.total > 0)
      );

      const combinedScores: number[] = [
        ...topicQuizzes.map((q) => q.score10),
        ...examSlices.map((b) => Math.round((b.correct / b.total) * 100) / 10),
      ];

      const avgTopicQuiz =
        combinedScores.length > 0
          ? Math.round(
              (combinedScores.reduce((acc, val) => acc + val, 0) /
                combinedScores.length) *
                10
            ) / 10
          : null;

      return {
        id: topic.id,
        shortTitle: `Chủ đề ${topic.number}`,
        fullTitle: topic.title,
        doneLessons,
        totalLessons: topic.lessonIds.length,
        lessonPct,
        avgTopicQuiz,
      };
    });
  }, [progress.completedLessons, progress.quizHistory, progress.examHistory]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadHtmlReport = () => {
    const nowStr = new Date().toLocaleDateString("vi-VN");
    const rowsHtml =
      combinedHistory.length > 0
        ? [...combinedHistory]
            .reverse()
            .map(
              (item) => `
          <tr>
            <td>${new Date(item.date).toLocaleString("vi-VN")}</td>
            <td>${item.typeLabel}</td>
            <td>${item.title}</td>
            <td>${item.detail}</td>
            <td><strong>${item.score10}/10</strong></td>
          </tr>`
            )
            .join("")
        : `<tr><td colspan="5" style="text-align:center">Chưa có lượt ôn tập hoặc kiểm tra nào.</td></tr>`;

    const practiceHtml = practiceList
      .map(
        (p) => `
      <tr>
        <td>${p.name}</td>
        <td>${p.data?.completed ? "Đã hoàn thành" : "Chưa nộp"}</td>
        <td><strong>${p.data?.completed ? `${p.data.score10}/10` : "—"}</strong></td>
        <td>${p.data?.feedback || "—"}</td>
      </tr>`
      )
      .join("");

    const htmlDoc = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Báo cáo kết quả học tập Lịch sử 10 - ${progress.studentName}</title>
  <style>
    body { font-family: "Times New Roman", Times, serif; background: #fbf6e8; color: #2b1d0e; margin: 32px; line-height: 1.5; }
    .sheet { max-width: 860px; margin: 0 auto; background: #fffdf7; border: 1px solid #d9b56c; padding: 32px; }
    h1, h2 { color: #6e1c13; margin-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0 24px; font-size: 14px; }
    th, td { border: 1px solid #d9b56c; padding: 8px 10px; text-align: left; }
    th { background: #f3ead3; }
    .kpi-row { display: flex; gap: 16px; margin: 16px 0; }
    .kpi { flex: 1; border: 1px solid #d9b56c; background: #fbf6e8; padding: 12px; }
  </style>
</head>
<body>
  <div class="sheet">
    <div style="text-align:center; border-bottom: 2px solid #801812; padding-bottom: 14px; margin-bottom: 18px;">
      <div style="font-weight:bold;">TRƯỜNG THCS, THPT NGÔI SAO · BỘ MÔN LỊCH SỬ 10</div>
      <h1>PHIẾU BÁO CÁO KẾT QUẢ HỌC TẬP – SỬ HỌC AI</h1>
      <div>Giáo viên hướng dẫn: <strong>Cô Ra AI</strong> · Ngày xuất báo cáo: ${nowStr}</div>
    </div>
    <p><strong>Học sinh:</strong> ${progress.studentName} &nbsp;|&nbsp; <strong>Lớp:</strong> ${progress.className}</p>
    <div class="kpi-row">
      <div class="kpi"><div>Bài học hoàn thành</div><strong style="font-size:20px;">${progress.completedLessons.length}/${LESSONS.length} (${lessonCompletionPct}%)</strong></div>
      <div class="kpi"><div>Điểm trung bình</div><strong style="font-size:20px;">${allScores.length > 0 ? `${avgScore}/10` : "Chưa có"}</strong></div>
      <div class="kpi"><div>Lượt trắc nghiệm & Thi thử</div><strong style="font-size:20px;">${combinedHistory.length}</strong></div>
    </div>
    <h2>I. Kết quả Ba bài thực hành</h2>
    <table>
      <thead><tr><th>Tên bài thực hành</th><th>Trạng thái</th><th>Điểm</th><th>Nhận xét</th></tr></thead>
      <tbody>${practiceHtml}</tbody>
    </table>
    <h2>II. Lịch sử Ôn tập trắc nghiệm & Kiểm tra thử</h2>
    <table>
      <thead><tr><th>Thời gian</th><th>Hình thức</th><th>Nội dung</th><th>Số câu đúng</th><th>Điểm</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <div style="text-align:right; margin-top: 28px;">
      <div>Xác nhận của giáo viên hướng dẫn</div>
      <div style="font-weight:bold; font-size:16px; margin-top: 8px;">Cô Ra AI</div>
    </div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Bao-cao-Lich-su-10-${progress.className}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadCsv = () => {
    const header = ["Thời gian", "Phân loại", "Nội dung", "Chi tiết", "Điểm (thang 10)"];
    const rows = [
      ...combinedHistory.map((h) => [
        new Date(h.date).toLocaleString("vi-VN"),
        h.typeLabel,
        h.title,
        h.detail,
        String(h.score10),
      ]),
      ...practiceList
        .filter((p) => p.data?.completed)
        .map((p) => [
          new Date(p.data!.completedAt).toLocaleString("vi-VN"),
          "Bài thực hành",
          p.name,
          p.data!.userWorkSummary || "Đã chấm",
          String(p.data!.score10),
        ]),
    ];

    const csvContent =
      "\uFEFF" +
      [header, ...rows]
        .map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Bang-diem-Lich-su-10-${progress.className}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Chart geometry for SVG Score Trend
  const chartPoints = combinedHistory.slice(-10);
  const svgW = 640;
  const svgH = 220;
  const padL = 40;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const coords = chartPoints.map((pt, idx) => {
    const x =
      chartPoints.length === 1
        ? padL + plotW / 2
        : padL + (idx / (chartPoints.length - 1)) * plotW;
    const y = padT + plotH - (pt.score10 / 10) * plotH;
    return { x, y, pt };
  });

  const polylineStr = coords.map((c) => `${c.x},${c.y}`).join(" ");
  const areaStr =
    coords.length > 0
      ? `${coords[0].x},${padT + plotH} ${polylineStr} ${coords[coords.length - 1].x},${padT + plotH}`
      : "";

  return (
    <div className="space-y-6">
      {/* Print-only Formal Header */}
      <div className="hidden print-only text-center border-b-2 border-[#801812] pb-4 mb-4">
        <div className="text-sm font-bold">
          TRƯỜNG THCS, THPT NGÔI SAO · BỘ MÔN LỊCH SỬ 10
        </div>
        <h1 className="text-2xl font-bold mt-1">
          PHIẾU BÁO CÁO KẾT QUẢ HỌC TẬP – SỬ HỌC AI
        </h1>
        <div className="text-sm mt-1">
          Học sinh: <strong>{progress.studentName}</strong> · Lớp:{" "}
          <strong>{progress.className}</strong> · Giáo viên: <strong>Cô Ra AI</strong>
        </div>
      </div>

      {/* Top Controls & Export Bar */}
      <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4 no-print">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2b1d0e]">
              Kết quả học tập & Xuất báo cáo
            </h1>
            <p className="text-sm md:text-base text-[#5c4328] mt-1">
              Học sinh: <strong>{progress.studentName}</strong> · Lớp{" "}
              <strong>{progress.className}</strong> · Trường THCS, THPT Ngôi Sao
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              In / Lưu PDF báo cáo
            </button>
            <button
              type="button"
              onClick={handleDownloadHtmlReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#6e1c13] border border-[#c9ab73] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3] transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Tải báo cáo (.html)
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fffdf7] rounded-lg hover:bg-[#f3ead3] transition-colors whitespace-nowrap"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Xuất bảng điểm (.csv)
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-900 border border-red-200 bg-red-50 rounded-lg hover:bg-red-100 transition-colors whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" />
              Đặt lại tiến độ
            </button>
          </div>
        </div>

        {confirmReset && (
          <div
            role="dialog"
            aria-modal="true"
            className="rounded-lg border border-red-300 bg-red-50 p-4 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="text-sm text-red-950">
              Em có chắc chắn muốn xóa toàn bộ điểm số và tiến độ học tập đã lưu trên máy này không?
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-red-700 rounded-md hover:bg-red-800"
              >
                Xác nhận xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3.5 py-1.5 text-xs font-semibold text-[#2b1d0e] border border-[#d9b56c] bg-[#fffdf7] rounded-md"
              >
                Hủy
              </button>
            </div>
          </div>
        )}
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-5">
          <div className="text-xs font-semibold text-[#5c4328]">
            Tiến độ bài học
          </div>
          <div className="text-3xl font-bold text-[#2b1d0e] mt-1 tabular-nums">
            {progress.completedLessons.length}/{LESSONS.length}
          </div>
          <div className="text-xs text-[#801812] mt-1 tabular-nums">
            Đạt {lessonCompletionPct}% chương trình
          </div>
        </div>

        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-5">
          <div className="text-xs font-semibold text-[#5c4328]">
            Điểm trung bình chung
          </div>
          <div className="text-3xl font-bold text-[#2b1d0e] mt-1 tabular-nums">
            {allScores.length > 0 ? `${avgScore}/10` : "—"}
          </div>
          <div className="text-xs text-[#5c4328] mt-1">
            {allScores.length > 0
              ? `Xếp loại: ${classifyGrade(avgScore).label}`
              : "Chưa có bài chấm điểm"}
          </div>
        </div>

        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-5">
          <div className="text-xs font-semibold text-[#5c4328]">
            Bài trắc nghiệm & Thi thử
          </div>
          <div className="text-3xl font-bold text-[#2b1d0e] mt-1 tabular-nums">
            {combinedHistory.length}
          </div>
          <div className="text-xs text-[#5c4328] mt-1 tabular-nums">
            {progress.wrongQuestionIds.length} câu đang cần ôn lại
          </div>
        </div>

        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-5">
          <div className="text-xs font-semibold text-[#5c4328]">
            Bài thực hành hoàn thành
          </div>
          <div className="text-3xl font-bold text-[#2b1d0e] mt-1 tabular-nums">
            {practiceList.filter((p) => p.data?.completed).length}/3
          </div>
          <div className="text-xs text-[#5c4328] mt-1">
            Chấm tự động & Cô Ra AI
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print-break-inside-avoid">
        {/* Chart 1: Score Trend */}
        <div className="lg:col-span-7 rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#2b1d0e]">
              Biểu đồ xu hướng điểm số (10 lần gần nhất)
            </h2>
            <p className="text-xs text-[#5c4328]">
              Theo dõi biến động điểm số các lượt ôn tập trắc nghiệm và kiểm tra thử
            </p>
          </div>

          {chartPoints.length === 0 ? (
            <div className="h-[220px] rounded-lg border border-dashed border-[#d9b56c] bg-[#fbf6e8] flex items-center justify-center text-sm text-[#5c4328] p-4 text-center">
              Chưa có dữ liệu điểm số. Em hãy làm một bài Ôn tập trắc nghiệm hoặc Kiểm tra thử để biểu đồ hiển thị tại đây.
            </div>
          ) : (
            <div className="relative">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full h-auto"
                role="img"
                aria-label="Biểu đồ đường xu hướng điểm số Lịch sử 10"
              >
                {[0, 2, 4, 6, 8, 10].map((val) => {
                  const y = padT + plotH - (val / 10) * plotH;
                  return (
                    <g key={val}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={svgW - padR}
                        y2={y}
                        stroke="#e7d8b5"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="11"
                        fill="#5c4328"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {coords.length > 1 && (
                  <>
                    <polygon points={areaStr} fill="#ebd6ab" opacity="0.45" />
                    <polyline
                      points={polylineStr}
                      fill="none"
                      stroke="#801812"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                  </>
                )}

                {coords.map(({ x, y, pt }, idx) => (
                  <g
                    key={pt.id}
                    onMouseEnter={() => setHoverIdx(idx)}
                    onMouseLeave={() => setHoverIdx(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={hoverIdx === idx ? 6.5 : 4.5}
                      fill="#801812"
                      stroke="#fffdf7"
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={svgH - 10}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#5c4328"
                    >
                      Lần {idx + 1}
                    </text>
                  </g>
                ))}
              </svg>

              {hoverIdx !== null && coords[hoverIdx] && (
                <div className="mt-2 rounded-lg border border-[#d9b56c] bg-[#fbf6e8] px-3 py-2 text-xs text-[#2b1d0e] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong>Lần {hoverIdx + 1}:</strong> {coords[hoverIdx].pt.title} ({coords[hoverIdx].pt.typeLabel})
                  </span>
                  <span className="font-bold text-[#801812] tabular-nums">
                    {coords[hoverIdx].pt.score10}/10 điểm ({coords[hoverIdx].pt.detail})
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Chart 2: Topic Mastery Bars */}
        <div className="lg:col-span-5 rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#2b1d0e]">
              Mức độ hoàn thành theo 7 Chủ đề
            </h2>
            <p className="text-xs text-[#5c4328]">
              Tỉ lệ bài đã học và điểm trắc nghiệm trung bình mỗi chủ đề
            </p>
          </div>

          <div className="space-y-3">
            {topicMetrics.map((m) => (
              <div key={m.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#2b1d0e]" title={m.fullTitle}>
                    {m.shortTitle} ({m.doneLessons}/{m.totalLessons} bài)
                  </span>
                  <span className="text-[#5c4328] tabular-nums">
                    {m.lessonPct}%
                    {m.avgTopicQuiz !== null ? ` · TB ${m.avgTopicQuiz}đ` : ""}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#efe3c4] overflow-hidden">
                  <div
                    className="h-full bg-[#801812] transition-all duration-300"
                    style={{ width: `${m.lessonPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Practice Results Table */}
      <section className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4 print-break-inside-avoid">
        <h2 className="text-lg font-bold text-[#2b1d0e] flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#801812]" />
          Bảng điểm Ba bài thực hành
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-[#f3ead3] text-[#2b1d0e]">
                <th className="border border-[#d9b56c] p-3 text-left font-bold">
                  Bài thực hành
                </th>
                <th className="border border-[#d9b56c] p-3 text-left font-bold">
                  Trạng thái
                </th>
                <th className="border border-[#d9b56c] p-3 text-left font-bold">
                  Điểm
                </th>
                <th className="border border-[#d9b56c] p-3 text-left font-bold">
                  Nhận xét & Tổng kết
                </th>
              </tr>
            </thead>
            <tbody>
              {practiceList.map((p) => (
                <tr key={p.key} className="bg-[#fffdf7]">
                  <td className="border border-[#d9b56c] p-3 font-semibold text-[#2b1d0e]">
                    {p.name}
                  </td>
                  <td className="border border-[#d9b56c] p-3 text-[#5c4328]">
                    {p.data?.completed ? "Đã hoàn thành" : "Chưa nộp"}
                  </td>
                  <td className="border border-[#d9b56c] p-3 font-bold text-[#801812] tabular-nums">
                    {p.data?.completed ? `${p.data.score10}/10` : "—"}
                  </td>
                  <td className="border border-[#d9b56c] p-3 text-[#5c4328]">
                    {p.data?.feedback || "Em hãy vào mục Ba bài thực hành để làm và nộp bài."}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quiz & Exam History Table */}
      <section className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#2b1d0e]">
          Lịch sử Ôn tập trắc nghiệm & Kiểm tra thử
        </h2>
        {combinedHistory.length === 0 ? (
          <p className="text-sm text-[#5c4328]">
            Chưa có lượt ôn tập hay bài kiểm tra thử nào được ghi nhận.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#f3ead3] text-[#2b1d0e]">
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Thời gian
                  </th>
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Hình thức
                  </th>
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Chủ đề / Đề thi
                  </th>
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Số câu đúng
                  </th>
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Thời lượng
                  </th>
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Điểm (10)
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...combinedHistory].reverse().map((item) => (
                  <tr key={item.id} className="bg-[#fffdf7]">
                    <td className="border border-[#d9b56c] p-3 text-[#5c4328] tabular-nums">
                      {new Date(item.date).toLocaleString("vi-VN")}
                    </td>
                    <td className="border border-[#d9b56c] p-3 text-[#2b1d0e]">
                      {item.typeLabel}
                    </td>
                    <td className="border border-[#d9b56c] p-3 font-semibold text-[#2b1d0e]">
                      {item.title}
                    </td>
                    <td className="border border-[#d9b56c] p-3 tabular-nums">
                      {item.detail}
                    </td>
                    <td className="border border-[#d9b56c] p-3 tabular-nums">
                      {formatDuration(item.durationSeconds)}
                    </td>
                    <td className="border border-[#d9b56c] p-3 font-bold text-[#801812] tabular-nums">
                      {item.score10}/10
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
