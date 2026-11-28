import React, { useState } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { PracticeResult, StudentProgress } from "../types";

interface PracticeViewProps {
  progress: StudentProgress;
  initialTab?: "p1" | "p2" | "p3";
  onSavePractice: (
    key: "practice1" | "practice2" | "practice3",
    result: PracticeResult
  ) => void;
}

interface TimelineCard {
  id: string;
  label: string;
  eraHint: string;
  correctOrder: number;
  yearLabel: string;
}

const INITIAL_TIMELINE_CARDS: TimelineCard[] = [
  {
    id: "t4",
    label: "Vua Lý Thái Tổ ban Chiếu dời đô về Thăng Long",
    eraHint: "Văn minh Đại Việt",
    correctOrder: 4,
    yearLabel: "Năm 1010",
  },
  {
    id: "t1",
    label: "Nhà nước Ai Cập cổ đại thống nhất, chữ tượng hình ra đời",
    eraHint: "Văn minh phương Đông cổ đại",
    correctOrder: 1,
    yearLabel: "Khoảng 3200 TCN",
  },
  {
    id: "t6",
    label: "Tim Berners-Lee phát minh World Wide Web (Cách mạng công nghiệp 3.0)",
    eraHint: "Cách mạng công nghiệp hiện đại",
    correctOrder: 6,
    yearLabel: "Năm 1989",
  },
  {
    id: "t2",
    label: "Nhà nước Văn Lang ra đời trên cơ sở văn hóa Đông Sơn",
    eraHint: "Văn minh cổ trên đất Việt Nam",
    correctOrder: 2,
    yearLabel: "Khoảng TK VII TCN",
  },
  {
    id: "t5",
    label: "Giêm Oát hoàn thiện động cơ hơi nước (Cách mạng công nghiệp lần 1)",
    eraHint: "Cách mạng công nghiệp cận đại",
    correctOrder: 5,
    yearLabel: "Năm 1784",
  },
  {
    id: "t3",
    label: "Đại hội Ô-lim-pích đầu tiên và sự phát triển các thành bang Hy Lạp",
    eraHint: "Văn minh phương Tây cổ đại",
    correctOrder: 3,
    yearLabel: "Năm 776 TCN",
  },
];

const MATCHING_ITEMS = [
  {
    id: "m1",
    artifact: "Chữ hình nêm & Bộ luật Ham-mu-ra-bi",
    correctCivilization: "Lưỡng Hà cổ đại",
  },
  {
    id: "m2",
    artifact: "Thánh địa Mỹ Sơn & chữ Chăm cổ",
    correctCivilization: "Văn minh Chăm-pa",
  },
  {
    id: "m3",
    artifact: "Thương cảng quốc tế Óc Eo",
    correctCivilization: "Văn minh Phù Nam",
  },
  {
    id: "m4",
    artifact: "Quốc triều hình luật & chữ Nôm",
    correctCivilization: "Văn minh Đại Việt",
  },
  {
    id: "m5",
    artifact: "Hệ chữ số gồm số 0 & Sử thi Ma-ha-bha-ra-ta",
    correctCivilization: "Ấn Độ cổ đại",
  },
];

const MATCHING_OPTIONS = [
  "Lưỡng Hà cổ đại",
  "Ấn Độ cổ đại",
  "Văn minh Chăm-pa",
  "Văn minh Phù Nam",
  "Văn minh Đại Việt",
];

const MATRIX_ROWS = [
  {
    id: "r1",
    criterion: "Điều kiện tự nhiên hình thành",
    eastOptions: [
      "Lưu vực các dòng sông lớn màu mỡ",
      "Quần đảo núi lửa giữa Đại Tây Dương",
    ],
    eastCorrect: 0,
    westOptions: [
      "Bán đảo ven Địa Trung Hải, nhiều cảng biển",
      "Vùng đồng bằng châu thổ sông Nin",
    ],
    westCorrect: 0,
  },
  {
    id: "r2",
    criterion: "Ngành kinh tế chủ đạo",
    eastOptions: [
      "Nông nghiệp tưới tiêu lúa nước / lúa mì",
      "Công nghiệp nặng luyện thép",
    ],
    eastCorrect: 0,
    westOptions: [
      "Thủ công nghiệp và thương mại đường biển",
      "Trồng lúa nước ven sông Hoàng Hà",
    ],
    westCorrect: 0,
  },
  {
    id: "r3",
    criterion: "Thể chế chính trị tiêu biểu",
    eastOptions: [
      "Quân chủ chuyên chế trung ương tập quyền",
      "Cộng hòa dân chủ chủ nô",
    ],
    eastCorrect: 0,
    westOptions: [
      "Dân chủ chủ nô (A-ten) hoặc Cộng hòa (La Mã)",
      "Nhà nước Pharaon thần quyền",
    ],
    westCorrect: 0,
  },
  {
    id: "r4",
    criterion: "Thành tựu khoa học – chữ viết nổi bật",
    eastOptions: [
      "Chữ tượng hình, số 0, Tứ đại phát minh",
      "Hệ chữ cái La-tinh & Luật Mười hai bảng",
    ],
    eastCorrect: 0,
    westOptions: [
      "Hệ chữ cái La-tinh, định lí Pi-ta-go, Ơ-clít",
      "Chữ hình nêm trên đất sét",
    ],
    westCorrect: 0,
  },
];

interface AiGradeResponse {
  score: number;
  maxScore: number;
  strengths: string[];
  improvements: string[];
  detailedFeedback: string;
  modelAnswer: string;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  progress,
  initialTab = "p1",
  onSavePractice,
}) => {
  const [activeTab, setActiveTab] = useState<"p1" | "p2" | "p3">(initialTab);

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Practice 1 state
  const [timelineCards, setTimelineCards] = useState<TimelineCard[]>(
    INITIAL_TIMELINE_CARDS
  );
  const [matchingAnswers, setMatchingAnswers] = useState<Record<string, string>>({});
  const [p1Submitted, setP1Submitted] = useState(false);

  // Practice 2 state
  const [p2Answer, setP2Answer] = useState("");
  const [p2Loading, setP2Loading] = useState(false);
  const [p2Error, setP2Error] = useState("");
  const [p2Feedback, setP2Feedback] = useState<AiGradeResponse | null>(null);

  // Practice 3 state
  const [matrixAnswers, setMatrixAnswers] = useState<
    Record<string, { east?: number; west?: number }>
  >({});
  const [p3Essay, setP3Essay] = useState("");
  const [p3Loading, setP3Loading] = useState(false);
  const [p3Error, setP3Error] = useState("");
  const [p3Feedback, setP3Feedback] = useState<AiGradeResponse | null>(null);

  const moveCard = (index: number, direction: -1 | 1) => {
    if (p1Submitted) return;
    const target = index + direction;
    if (target < 0 || target >= timelineCards.length) return;
    const next = [...timelineCards];
    [next[index], next[target]] = [next[target], next[index]];
    setTimelineCards(next);
  };

  const handleGradeP1 = () => {
    let timelineCorrect = 0;
    timelineCards.forEach((c, idx) => {
      if (c.correctOrder === idx + 1) timelineCorrect += 1;
    });
    let matchingCorrect = 0;
    MATCHING_ITEMS.forEach((m) => {
      if (matchingAnswers[m.id] === m.correctCivilization) matchingCorrect += 1;
    });

    const totalItems = timelineCards.length + MATCHING_ITEMS.length; // 11
    const score10 =
      Math.round(((timelineCorrect + matchingCorrect) / totalItems) * 100) / 10;

    const feedback = `Em sắp xếp đúng ${timelineCorrect}/${timelineCards.length} mốc niên biểu và ghép nối đúng ${matchingCorrect}/${MATCHING_ITEMS.length} thành tựu di sản.`;

    onSavePractice("practice1", {
      completed: true,
      score10,
      completedAt: new Date().toISOString(),
      attempts: (progress.practiceResults.practice1?.attempts || 0) + 1,
      feedback,
      userWorkSummary: `${timelineCorrect}/${timelineCards.length} niên biểu · ${matchingCorrect}/${MATCHING_ITEMS.length} ghép nối`,
    });
    setP1Submitted(true);
  };

  const handleResetP1 = () => {
    setTimelineCards(INITIAL_TIMELINE_CARDS);
    setMatchingAnswers({});
    setP1Submitted(false);
  };

  const handleGradeP2 = async () => {
    setP2Loading(true);
    setP2Error("");
    try {
      const res = await fetch("/api/ai/grade-practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practiceTitle: "Bài thực hành 2: Phân tích tư liệu lịch sử & Di sản văn hóa",
          promptText:
            "Đọc đoạn trích Văn bia Tiến sĩ năm 1484 của Thân Nhân Trung ('Hiền tài là nguyên khí của quốc gia, nguyên khí thịnh thì thế nước mạnh mà hưng thịnh, nguyên khí suy thì thế nước yếu mà thấp hèn...') và trả lời 3 ý: (1) Bối cảnh ra đời và tác giả; (2) Giá trị tư tưởng trọng dụng nhân tài thời Lê sơ; (3) Liên hệ trách nhiệm học sinh hôm nay trong bảo tồn di sản và rèn luyện tri thức.",
          rubric: [
            "Xác định đúng tác giả Thân Nhân Trung, thời vua Lê Thánh Tông (1484) tại Văn Miếu Quốc Tử Giám (3 điểm)",
            "Phân tích được tư tưởng coi trọng hiền tài làm nền tảng phát triển bền vững của quốc gia (4 điểm)",
            "Liên hệ thực tiễn sâu sắc về bảo tồn Bia Tiến sĩ và trách nhiệm học tập của bản thân (3 điểm)",
          ],
          studentAnswer: p2Answer,
          maxScore: 10,
        }),
      });
      const data = (await res.json()) as AiGradeResponse & { error?: string };
      if (!res.ok || data.error) {
        setP2Error(data.error || "Không thể chấm bài lúc này.");
        return;
      }
      setP2Feedback(data);
      onSavePractice("practice2", {
        completed: true,
        score10: data.score,
        completedAt: new Date().toISOString(),
        attempts: (progress.practiceResults.practice2?.attempts || 0) + 1,
        feedback: data.detailedFeedback,
        userWorkSummary: p2Answer.trim().slice(0, 140),
      });
    } catch {
      setP2Error("Mất kết nối tới Cô Ra AI. Vui lòng thử lại.");
    } finally {
      setP2Loading(false);
    }
  };

  const handleGradeP3 = async () => {
    setP3Loading(true);
    setP3Error("");

    let matrixCorrect = 0;
    MATRIX_ROWS.forEach((row) => {
      const ans = matrixAnswers[row.id];
      if (ans?.east === row.eastCorrect) matrixCorrect += 1;
      if (ans?.west === row.westCorrect) matrixCorrect += 1;
    });
    const matrixScore5 = Math.round((matrixCorrect / 8) * 50) / 10;

    try {
      const res = await fetch("/api/ai/grade-practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practiceTitle: "Bài thực hành 3: So sánh văn minh Phương Đông và Phương Tây cổ đại",
          promptText:
            "Từ bảng so sánh văn minh phương Đông và phương Tây cổ đại, hãy giải thích vì sao điều kiện địa lí tự nhiên lại tạo nên sự khác biệt về kinh tế và thể chế nhà nước giữa hai khu vực này?",
          rubric: [
            "Chỉ ra mối liên hệ giữa lưu vực sông lớn ở phương Đông với nông nghiệp thủy lợi và nhà nước tập quyền (2.5 điểm)",
            "Chỉ ra mối liên hệ giữa bán đảo/biển Địa Trung Hải ở phương Tây với thương mại biển và thể chế dân chủ/cộng hòa (2.5 điểm)",
          ],
          studentAnswer: p3Essay,
          maxScore: 5,
        }),
      });
      const data = (await res.json()) as AiGradeResponse & { error?: string };
      if (!res.ok || data.error) {
        setP3Error(data.error || "Cô Ra AI chưa chấm được phần tự luận.");
        return;
      }

      const combinedScore = Math.min(
        10,
        Math.round((matrixScore5 + data.score) * 10) / 10
      );
      setP3Feedback({
        ...data,
        score: combinedScore,
        maxScore: 10,
        detailedFeedback: `Phần bảng so sánh đạt ${matrixScore5}/5 điểm (${matrixCorrect}/8 ô đúng). Phần phân tích tự luận đạt ${data.score}/5 điểm. ${data.detailedFeedback}`,
      });

      onSavePractice("practice3", {
        completed: true,
        score10: combinedScore,
        completedAt: new Date().toISOString(),
        attempts: (progress.practiceResults.practice3?.attempts || 0) + 1,
        feedback: `Bảng: ${matrixScore5}/5 · Tự luận: ${data.score}/5. ${data.detailedFeedback}`,
        userWorkSummary: `${matrixCorrect}/8 ô bảng đúng`,
      });
    } catch {
      setP3Error("Mất kết nối tới Cô Ra AI. Vui lòng thử lại.");
    } finally {
      setP3Loading(false);
    }
  };

  const p1Saved = progress.practiceResults.practice1;
  const p2Saved = progress.practiceResults.practice2;
  const p3Saved = progress.practiceResults.practice3;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#2b1d0e]">
            Ba bài thực hành Lịch sử 10
          </h1>
          <p className="text-sm md:text-base text-[#5c4328] mt-1">
            Rèn luyện năng lực thực hành bộ môn: lập niên biểu, phân tích sử liệu gốc và lập bảng so sánh các nền văn minh cùng Cô Ra AI.
          </p>
        </div>

        {/* Practice Switcher Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("p1")}
            className={`text-left rounded-lg border p-3.5 transition-colors ${
              activeTab === "p1"
                ? "border-[#801812] bg-[#801812] text-white"
                : "border-[#d9b56c] bg-[#fbf6e8] text-[#2b1d0e] hover:bg-[#f3ead3]"
            }`}
          >
            <div className="text-xs font-semibold opacity-90">
              Thực hành 1 · {p1Saved?.completed ? `Đã đạt ${p1Saved.score10}/10` : "Chưa nộp"}
            </div>
            <div className="text-sm font-bold mt-0.5">
              Lập bảng niên biểu & Ghép nối di sản
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("p2")}
            className={`text-left rounded-lg border p-3.5 transition-colors ${
              activeTab === "p2"
                ? "border-[#801812] bg-[#801812] text-white"
                : "border-[#d9b56c] bg-[#fbf6e8] text-[#2b1d0e] hover:bg-[#f3ead3]"
            }`}
          >
            <div className="text-xs font-semibold opacity-90">
              Thực hành 2 · {p2Saved?.completed ? `Đã đạt ${p2Saved.score10}/10` : "Chưa nộp"}
            </div>
            <div className="text-sm font-bold mt-0.5">
              Phân tích tư liệu lịch sử & Di sản
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("p3")}
            className={`text-left rounded-lg border p-3.5 transition-colors ${
              activeTab === "p3"
                ? "border-[#801812] bg-[#801812] text-white"
                : "border-[#d9b56c] bg-[#fbf6e8] text-[#2b1d0e] hover:bg-[#f3ead3]"
            }`}
          >
            <div className="text-xs font-semibold opacity-90">
              Thực hành 3 · {p3Saved?.completed ? `Đã đạt ${p3Saved.score10}/10` : "Chưa nộp"}
            </div>
            <div className="text-sm font-bold mt-0.5">
              So sánh văn minh Đông – Tây cổ đại
            </div>
          </button>
        </div>
      </div>

      {/* Practice 1 */}
      {activeTab === "p1" && (
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-6">
          <div className="space-y-1 border-b border-[#e7d8b5] pb-4">
            <h2 className="text-xl font-bold text-[#2b1d0e]">
              Bài thực hành 1: Sắp xếp niên biểu & Ghép nối thành tựu văn minh
            </h2>
            <p className="text-sm text-[#5c4328]">
              Phần A: Dùng nút mũi tên Lên/Xuống để sắp xếp 6 sự kiện từ sớm nhất (1) đến muộn nhất (6). Phần B: Chọn nền văn minh tương ứng với từng thành tựu.
            </p>
          </div>

          {/* Part A: Timeline Ordering */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#6e1c13]">
              Phần A. Sắp xếp trình tự thời gian (Từ cổ xưa đến hiện đại)
            </h3>
            <div className="space-y-2">
              {timelineCards.map((card, idx) => {
                const isRightPos = p1Submitted && card.correctOrder === idx + 1;
                return (
                  <div
                    key={card.id}
                    className={`rounded-lg border p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                      p1Submitted
                        ? isRightPos
                          ? "border-emerald-400 bg-emerald-50"
                          : "border-red-300 bg-red-50"
                        : "border-[#d9b56c] bg-[#fbf6e8]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-md bg-[#801812] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#2b1d0e]">
                          {card.label}
                        </div>
                        <div className="text-xs text-[#5c4328]">
                          {card.eraHint}
                          {p1Submitted && (
                            <span className="ml-2 font-bold text-[#801812]">
                              · {card.yearLabel} (Thứ tự đúng: số {card.correctOrder})
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {!p1Submitted && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveCard(idx, -1)}
                          aria-label="Di chuyển lên"
                          className="p-2 rounded border border-[#d9b56c] bg-[#fffdf7] text-[#2b1d0e] hover:bg-[#f3ead3] disabled:opacity-35"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === timelineCards.length - 1}
                          onClick={() => moveCard(idx, 1)}
                          aria-label="Di chuyển xuống"
                          className="p-2 rounded border border-[#d9b56c] bg-[#fffdf7] text-[#2b1d0e] hover:bg-[#f3ead3] disabled:opacity-35"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part B: Matching */}
          <div className="space-y-3 pt-2 border-t border-[#e7d8b5]">
            <h3 className="text-base font-bold text-[#6e1c13]">
              Phần B. Ghép nối thành tựu với nền văn minh tương ứng
            </h3>
            <div className="space-y-2.5">
              {MATCHING_ITEMS.map((item) => {
                const chosen = matchingAnswers[item.id] || "";
                const isRight = p1Submitted && chosen === item.correctCivilization;
                return (
                  <div
                    key={item.id}
                    className={`rounded-lg border p-3.5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center ${
                      p1Submitted
                        ? isRight
                          ? "border-emerald-400 bg-emerald-50"
                          : "border-red-300 bg-red-50"
                        : "border-[#d9b56c] bg-[#fbf6e8]"
                    }`}
                  >
                    <div className="md:col-span-6 text-sm font-semibold text-[#2b1d0e]">
                      {item.artifact}
                    </div>
                    <div className="md:col-span-6">
                      <select
                        disabled={p1Submitted}
                        value={chosen}
                        onChange={(e) =>
                          setMatchingAnswers((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 text-sm bg-[#fffdf7] border border-[#c9ab73] rounded-md text-[#2b1d0e]"
                      >
                        <option value="">-- Chọn nền văn minh --</option>
                        {MATCHING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {p1Submitted && !isRight && (
                        <div className="text-xs font-semibold text-emerald-900 mt-1">
                          Đáp án đúng: {item.correctCivilization}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {p1Submitted && p1Saved && (
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Điểm Bài thực hành 1: {p1Saved.score10}/10 (Đã lưu kết quả)
              </div>
              <p>{p1Saved.feedback}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {!p1Submitted ? (
              <button
                type="button"
                onClick={handleGradeP1}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c]"
              >
                Chấm điểm & Lưu bài thực hành 1
              </button>
            ) : (
              <button
                type="button"
                onClick={handleResetP1}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fbf6e8] rounded-lg hover:bg-[#f3ead3]"
              >
                <RotateCcw className="w-4 h-4" />
                Thực hành lại
              </button>
            )}
          </div>
        </div>
      )}

      {/* Practice 2 */}
      {activeTab === "p2" && (
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-5">
          <div className="space-y-1 border-b border-[#e7d8b5] pb-4">
            <h2 className="text-xl font-bold text-[#2b1d0e]">
              Bài thực hành 2: Phân tích tư liệu lịch sử & Di sản văn hóa
            </h2>
            <p className="text-sm text-[#5c4328]">
              Đọc đoạn sử liệu gốc và viết bài phân tích ngắn (khoảng 120–250 chữ) để Cô Ra AI chấm điểm theo thang 10.
            </p>
          </div>

          {p2Saved?.completed && !p2Feedback && (
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3.5 text-sm text-emerald-950">
              <strong>Lần nộp trước:</strong> Đạt{" "}
              <span className="font-bold tabular-nums">{p2Saved.score10}/10</span> điểm —{" "}
              {p2Saved.feedback}
            </div>
          )}

          <div className="rounded-lg border border-[#d9b56c] bg-[#f8efd7] p-5 space-y-2">
            <div className="text-xs font-bold text-[#6e1c13]">
              Tư liệu gốc: Bia Tiến sĩ khoa Nhâm Tuất (1442), dựng năm Hồng Đức thứ 15 (1484)
            </div>
            <blockquote className="text-base italic text-[#2b1d0e] leading-relaxed">
              “Hiền tài là nguyên khí của quốc gia, nguyên khí thịnh thì thế nước mạnh mà hưng thịnh, nguyên khí suy thì thế nước yếu mà thấp hèn. Vì thế các bậc đế vương thánh minh không đời nào không coi việc giáo dục nhân tài, kén chọn kẻ sĩ, vun trồng nguyên khí quốc gia làm công việc cần thiết trước tiên.”
            </blockquote>
            <div className="text-xs font-semibold text-[#5c4328] text-right">
              — Thân Nhân Trung, Văn Miếu – Quốc Tử Giám
            </div>
          </div>

          <div className="rounded-lg border border-[#e7d8b5] bg-[#fbf6e8] p-4 text-sm text-[#2b1d0e] space-y-1">
            <div className="font-bold text-[#801812]">Yêu cầu phân tích (3 ý):</div>
            <div>1. Nêu tác giả, triều đại ban hành và địa điểm lưu giữ di sản Bia Tiến sĩ.</div>
            <div>2. Giải thích tư tưởng “Hiền tài là nguyên khí của quốc gia” có ý nghĩa như thế nào đối với văn minh Đại Việt?</div>
            <div>3. Em đề xuất việc làm cụ thể nào để bảo tồn và phát huy giá trị di sản Bia Tiến sĩ ngày nay?</div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#2b1d0e] mb-2">
              Bài làm của em:
            </label>
            <textarea
              rows={6}
              value={p2Answer}
              onChange={(e) => setP2Answer(e.target.value)}
              placeholder="Trình bày đủ 3 ý phân tích tư liệu và liên hệ thực tiễn của em tại đây..."
              className="w-full p-3.5 text-sm bg-[#fbf6e8] border border-[#c9ab73] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812]"
            />
          </div>

          {p2Error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{p2Error}</span>
            </div>
          )}

          <button
            type="button"
            disabled={p2Loading}
            onClick={handleGradeP2}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] disabled:opacity-60"
          >
            {p2Loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {p2Loading ? "Cô Ra AI đang chấm bài..." : "Nộp bài & Chấm điểm cùng Cô Ra AI"}
          </button>

          {p2Feedback && (
            <div className="rounded-xl border border-[#c9ab73] bg-[#fbf6e8] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#2b1d0e]">
                  Nhận xét của Cô Ra AI
                </h3>
                <span className="text-lg font-bold text-[#801812] tabular-nums">
                  {p2Feedback.score}/{p2Feedback.maxScore} điểm
                </span>
              </div>
              <p className="text-sm text-[#2b1d0e]">{p2Feedback.detailedFeedback}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                  <div className="font-bold text-emerald-900 mb-1">Điểm tốt</div>
                  <ul className="space-y-1 text-emerald-950">
                    {p2Feedback.strengths.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                  <div className="font-bold text-amber-900 mb-1">Cần bổ sung</div>
                  <ul className="space-y-1 text-amber-950">
                    {p2Feedback.improvements.map((s, i) => (
                      <li key={i}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {p2Feedback.modelAnswer && (
                <div className="rounded-lg border border-[#d9b56c] bg-[#fffdf7] p-3 text-sm text-[#5c4328]">
                  <strong className="text-[#801812]">Gợi ý tham khảo: </strong>
                  {p2Feedback.modelAnswer}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Practice 3 */}
      {activeTab === "p3" && (
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-6 space-y-5">
          <div className="space-y-1 border-b border-[#e7d8b5] pb-4">
            <h2 className="text-xl font-bold text-[#2b1d0e]">
              Bài thực hành 3: So sánh văn minh Phương Đông và Phương Tây cổ đại
            </h2>
            <p className="text-sm text-[#5c4328]">
              Phần A (5 điểm): Hoàn thành bảng so sánh tiêu chí. Phần B (5 điểm): Viết đoạn lí giải nguyên nhân địa lí – lịch sử để Cô Ra AI chấm tổng hợp.
            </p>
          </div>

          {p3Saved?.completed && !p3Feedback && (
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3.5 text-sm text-emerald-950">
              <strong>Lần nộp trước:</strong> Đạt{" "}
              <span className="font-bold tabular-nums">{p3Saved.score10}/10</span> điểm —{" "}
              {p3Saved.feedback}
            </div>
          )}

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#f3ead3] text-[#2b1d0e]">
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Tiêu chí so sánh
                  </th>
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Văn minh Phương Đông cổ đại
                  </th>
                  <th className="border border-[#d9b56c] p-3 text-left font-bold">
                    Văn minh Phương Tây cổ đại (Hy Lạp – La Mã)
                  </th>
                </tr>
              </thead>
              <tbody>
                {MATRIX_ROWS.map((row) => {
                  const ans = matrixAnswers[row.id] || {};
                  return (
                    <tr key={row.id} className="bg-[#fffdf7]">
                      <td className="border border-[#d9b56c] p-3 font-bold text-[#6e1c13]">
                        {row.criterion}
                      </td>
                      <td className="border border-[#d9b56c] p-3">
                        <select
                          value={ans.east ?? ""}
                          onChange={(e) =>
                            setMatrixAnswers((prev) => ({
                              ...prev,
                              [row.id]: {
                                ...prev[row.id],
                                east: e.target.value === "" ? undefined : Number(e.target.value),
                              },
                            }))
                          }
                          className="w-full px-2.5 py-2 text-sm bg-[#fbf6e8] border border-[#c9ab73] rounded"
                        >
                          <option value="">-- Chọn đặc điểm --</option>
                          {row.eastOptions.map((o, i) => (
                            <option key={i} value={i}>
                              {o}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="border border-[#d9b56c] p-3">
                        <select
                          value={ans.west ?? ""}
                          onChange={(e) =>
                            setMatrixAnswers((prev) => ({
                              ...prev,
                              [row.id]: {
                                ...prev[row.id],
                                west: e.target.value === "" ? undefined : Number(e.target.value),
                              },
                            }))
                          }
                          className="w-full px-2.5 py-2 text-sm bg-[#fbf6e8] border border-[#c9ab73] rounded"
                        >
                          <option value="">-- Chọn đặc điểm --</option>
                          {row.westOptions.map((o, i) => (
                            <option key={i} value={i}>
                              {o}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="space-y-2 pt-2">
            <label className="block text-sm font-bold text-[#2b1d0e]">
              Phần B. Câu hỏi tổng hợp: Vì sao điều kiện tự nhiên lại tạo nên sự khác biệt về kinh tế và thể chế nhà nước giữa phương Đông và phương Tây cổ đại?
            </label>
            <textarea
              rows={4}
              value={p3Essay}
              onChange={(e) => setP3Essay(e.target.value)}
              placeholder="Viết đoạn lí giải 4–6 câu nêu rõ sự tác động của sông lớn (phương Đông) và biển Địa Trung Hải (phương Tây)..."
              className="w-full p-3.5 text-sm bg-[#fbf6e8] border border-[#c9ab73] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812]"
            />
          </div>

          {p3Error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{p3Error}</span>
            </div>
          )}

          <button
            type="button"
            disabled={p3Loading}
            onClick={handleGradeP3}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] disabled:opacity-60"
          >
            {p3Loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {p3Loading ? "Đang chấm bảng và bài viết..." : "Chấm điểm & Lưu bài thực hành 3"}
          </button>

          {p3Feedback && (
            <div className="rounded-xl border border-[#c9ab73] bg-[#fbf6e8] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#2b1d0e]">
                  Kết quả Bài thực hành 3
                </h3>
                <span className="text-lg font-bold text-[#801812] tabular-nums">
                  {p3Feedback.score}/10 điểm
                </span>
              </div>
              <p className="text-sm text-[#2b1d0e]">{p3Feedback.detailedFeedback}</p>
              {p3Feedback.modelAnswer && (
                <div className="rounded-lg border border-[#d9b56c] bg-[#fffdf7] p-3 text-sm text-[#5c4328]">
                  <strong className="text-[#801812]">Gợi ý chuẩn: </strong>
                  {p3Feedback.modelAnswer}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
