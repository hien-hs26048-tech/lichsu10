import express from "express";
import type { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = "gemini-4-hydrogen";

function createAiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function mapGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  if (lower.includes("403") || lower.includes("permission_denied")) {
    return {
      status: 403,
      message:
        "Không có quyền truy cập dịch vụ AI. Vui lòng kiểm tra cấu hình GEMINI_API_KEY trong Settings > Secrets.",
    };
  }
  if (lower.includes("400") || lower.includes("api_key_invalid")) {
    return {
      status: 400,
      message:
        "Khóa API không hợp lệ. Vui lòng kiểm tra lại GEMINI_API_KEY trong Settings > Secrets.",
    };
  }
  if (lower.includes("429") || lower.includes("resource_exhausted")) {
    return {
      status: 429,
      message:
        "Hệ thống AI tạm thời đạt giới hạn lượt yêu cầu. Học sinh vui lòng đợi ít giây rồi thử lại.",
    };
  }
  if (lower.includes("404") || lower.includes("not_found")) {
    return {
      status: 404,
      message: "Không tìm thấy mô hình AI được cấu hình.",
    };
  }
  return {
    status: 500,
    message: `Không thể kết nối Cô Ra AI lúc này (${raw}). Vui lòng thử lại sau.`,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    const ai = createAiClient();
    res.json({
      ok: true,
      aiConfigured: Boolean(ai),
      model: MODEL_NAME,
    });
  });

  // 1. Trợ lý AI - Cô Ra AI multi-turn chat
  app.post("/api/ai/chat", async (req: Request, res: Response) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.",
      });
      return;
    }

    try {
      const { messages, lessonContext } = req.body as {
        messages?: Array<{ role: "user" | "assistant"; content: string }>;
        lessonContext?: string;
      };

      if (!Array.isArray(messages) || messages.length === 0) {
        res.status(400).json({ error: "Nội dung tin nhắn không hợp lệ." });
        return;
      }

      const systemInstruction = [
        "Bạn là Cô Ra AI (CÔ RA AI – TRỢ LÝ HỌC LỊCH SỬ) – giáo viên Lịch sử giàu kinh nghiệm tại Trường THCS, THPT Ngôi Sao.",
        "Nhiệm vụ: Hướng dẫn học sinh lớp 10 học tập môn Lịch sử theo Chương trình GDPT 2018 (các chủ đề: Lịch sử và Sử học, Vai trò của Sử học, Văn minh thế giới cổ - trung đại, Các cuộc cách mạng công nghiệp, Văn minh Đông Nam Á, Văn minh trên đất nước Việt Nam trước năm 1858, Cộng đồng các dân tộc Việt Nam).",
        "Phong cách giao tiếp: Dịu dàng, chuẩn mực sư phạm, xưng 'Cô Ra' hoặc 'Cô' và gọi học sinh là 'em'. Trả lời rõ ràng, súc tích, có mốc thời gian, sự kiện, nhân vật chính xác và gợi mở tư duy lịch sử.",
        "Trình bày bằng tiếng Việt chuẩn mực, sử dụng gạch đầu dòng hoặc đánh số khi cần hệ thống ý, không dùng ký hiệu code hay thuật ngữ kỹ thuật dư thừa.",
        lessonContext
          ? `Ngữ cảnh bài học đang mở: ${lessonContext}`
          : "",
      ]
        .filter(Boolean)
        .join("\n");

      const conversationPrompt = messages
        .slice(-12)
        .map((m) =>
          m.role === "user" ? `Học sinh: ${m.content}` : `Cô Ra AI: ${m.content}`
        )
        .join("\n\n");

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: conversationPrompt,
        config: {
          systemInstruction,
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: "Cô Ra AI chưa trả về nội dung. Vui lòng thử lại." });
        return;
      }

      res.json({ reply });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 2. Tạo câu hỏi trắc nghiệm bằng Gemini API
  app.post("/api/ai/generate-quiz", async (req: Request, res: Response) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.",
      });
      return;
    }

    try {
      const { topicId, topicTitle, lessonTitle, difficulty, count } = req.body as {
        topicId?: string;
        topicTitle?: string;
        lessonTitle?: string;
        difficulty?: string;
        count?: number;
      };

      const safeCount = Math.min(Math.max(Number(count) || 5, 1), 15);
      const diffLabel =
        difficulty && difficulty !== "Tất cả"
          ? difficulty
          : "Kết hợp Nhận biết, Thông hiểu và Vận dụng";

      const prompt = [
        `Hãy biên soạn đúng ${safeCount} câu hỏi trắc nghiệm khách quan môn Lịch sử lớp 10 (Chương trình GDPT 2018 Việt Nam).`,
        topicTitle ? `Chủ đề: ${topicTitle}.` : "Phạm vi: Tổng hợp Lịch sử lớp 10.",
        lessonTitle ? `Trọng tâm bài học: ${lessonTitle}.` : "",
        `Mức độ nhận thức yêu cầu: ${diffLabel}.`,
        "Mỗi câu hỏi phải có đúng 4 phương án trả lời rõ ràng, chỉ 1 phương án đúng, đi kèm lời giải thích sư phạm ngắn gọn của Cô Ra AI.",
        "Không thêm tiền tố A., B., C., D. vào trong nội dung chuỗi phương án.",
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            "Bạn là Cô Ra AI, giáo viên Lịch sử Trường THCS, THPT Ngôi Sao. Hãy tạo bộ câu hỏi trắc nghiệm Lịch sử 10 chính xác tuyệt đối về mốc thời gian, sự kiện, nhận định khoa học lịch sử.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: {
                  type: Type.STRING,
                  description: "Nội dung câu hỏi trắc nghiệm bằng tiếng Việt.",
                },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Đúng 4 phương án lựa chọn.",
                },
                correctIndex: {
                  type: Type.INTEGER,
                  description: "Chỉ số đáp án đúng từ 0 đến 3.",
                },
                explanation: {
                  type: Type.STRING,
                  description: "Giải thích vì sao đáp án đó đúng.",
                },
                difficulty: {
                  type: Type.STRING,
                  description: "Một trong 3 giá trị: Nhận biết, Thông hiểu, Vận dụng.",
                },
              },
              required: [
                "question",
                "options",
                "correctIndex",
                "explanation",
                "difficulty",
              ],
            },
          },
        },
      });

      const rawText = (response.text ?? "[]").trim();
      const parsed = JSON.parse(rawText) as Array<{
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
        difficulty: string;
      }>;

      const normalized = parsed
        .filter(
          (item) =>
            item &&
            typeof item.question === "string" &&
            Array.isArray(item.options) &&
            item.options.length === 4
        )
        .slice(0, safeCount)
        .map((item, idx) => ({
          id: `ai-q-${Date.now()}-${idx}`,
          topicId: topicId || "general",
          lessonId: "ai-generated",
          difficulty:
            item.difficulty === "Thông hiểu" || item.difficulty === "Vận dụng"
              ? item.difficulty
              : "Nhận biết",
          question: item.question.trim(),
          options: item.options.map((o) => o.replace(/^[A-D]\.\s*/i, "").trim()) as [
            string,
            string,
            string,
            string
          ],
          correctIndex:
            typeof item.correctIndex === "number" &&
            item.correctIndex >= 0 &&
            item.correctIndex <= 3
              ? item.correctIndex
              : 0,
          explanation: item.explanation?.trim() || "Đáp án phù hợp với kiến thức Lịch sử 10.",
          isAiGenerated: true,
        }));

      if (normalized.length === 0) {
        res.status(502).json({
          error: "Không thể phân tích câu hỏi AI trả về. Vui lòng thử tạo lại.",
        });
        return;
      }

      res.json({ questions: normalized });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 3. Chấm điểm & nhận xét bài thực hành tự luận
  app.post("/api/ai/grade-practice", async (req: Request, res: Response) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.",
      });
      return;
    }

    try {
      const { practiceTitle, promptText, rubric, studentAnswer, maxScore } = req.body as {
        practiceTitle?: string;
        promptText?: string;
        rubric?: string[];
        studentAnswer?: string;
        maxScore?: number;
      };

      if (!studentAnswer || studentAnswer.trim().length < 10) {
        res.status(400).json({
          error: "Bài làm quá ngắn. Em hãy viết tối thiểu 1-2 câu hoàn chỉnh để Cô Ra chấm bài nhé.",
        });
        return;
      }

      const targetMax = Number(maxScore) || 10;

      const evalPrompt = [
        `Đề bài thực hành: ${practiceTitle || "Thực hành Lịch sử 10"}`,
        `Yêu cầu đề bài:\n${promptText || ""}`,
        `Tiêu chí chấm điểm:\n${(rubric || []).map((r, i) => `${i + 1}. ${r}`).join("\n")}`,
        `Thang điểm tối đa cho phần này: ${targetMax} điểm.`,
        `Bài làm của học sinh:\n"""\n${studentAnswer.trim()}\n"""`,
        "Hãy chấm điểm công tâm, khích lệ theo đúng tinh thần sư phạm của Cô Ra AI – Trường THCS, THPT Ngôi Sao.",
      ].join("\n\n");

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: evalPrompt,
        config: {
          systemInstruction:
            "Bạn là Cô Ra AI, giáo viên Lịch sử Trường THCS, THPT Ngôi Sao. Chấm bài theo thang điểm được giao (làm tròn 0.5 điểm), chỉ ra điểm mạnh, điểm cần bổ sung và gợi ý bài làm chuẩn.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: {
                type: Type.NUMBER,
                description: `Điểm số đạt được từ 0 đến ${targetMax}.`,
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Các ưu điểm trong bài làm của học sinh.",
              },
              improvements: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Những ý cần bổ sung hoặc chỉnh sửa cho chính xác hơn.",
              },
              detailedFeedback: {
                type: Type.STRING,
                description: "Lời nhận xét tổng quát của Cô Ra AI.",
              },
              modelAnswer: {
                type: Type.STRING,
                description: "Đoạn gợi ý hướng làm bài chuẩn ngắn gọn.",
              },
            },
            required: [
              "score",
              "strengths",
              "improvements",
              "detailedFeedback",
              "modelAnswer",
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim()) as {
        score: number;
        strengths: string[];
        improvements: string[];
        detailedFeedback: string;
        modelAnswer: string;
      };

      const clampedScore = Math.min(
        targetMax,
        Math.max(0, Math.round((Number(parsed.score) || 0) * 2) / 2)
      );

      res.json({
        score: clampedScore,
        maxScore: targetMax,
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
        improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
        detailedFeedback: parsed.detailedFeedback || "Cô Ra đã hoàn thành chấm bài cho em.",
        modelAnswer: parsed.modelAnswer || "",
      });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 4. Giải thích chuyên sâu bài học
  app.post("/api/ai/explain-lesson", async (req: Request, res: Response) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          "Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập trong Settings > Secrets.",
      });
      return;
    }

    try {
      const { lessonTitle, topicTitle, focusMode } = req.body as {
        lessonTitle?: string;
        topicTitle?: string;
        focusMode?: "deep" | "mnemonic" | "exam";
      };

      const modeInstruction =
        focusMode === "mnemonic"
          ? "Hãy chia sẻ mẹo ghi nhớ nhanh các mốc thời gian, từ khóa và cách phân biệt khái niệm dễ nhầm trong bài này."
          : focusMode === "exam"
            ? "Hãy chỉ ra các dạng câu hỏi trắc nghiệm Thông hiểu/Vận dụng và câu hỏi liên hệ thực tiễn thường gặp ở bài này kèm hướng tư duy trả lời."
            : "Hãy phân tích chuyên sâu bản chất, nguyên nhân – kết quả và liên hệ ý nghĩa thực tiễn ngày nay của bài học này.";

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Chủ đề: ${topicTitle || "Lịch sử 10"}\nBài học: ${lessonTitle || ""}\n\n${modeInstruction}`,
        config: {
          systemInstruction:
            "Bạn là Cô Ra AI – giáo viên Lịch sử Trường THCS, THPT Ngôi Sao. Trình bày ngắn gọn (khoảng 180-260 chữ), mạch lạc, ấm áp, dễ hiểu cho học sinh lớp 10.",
        },
      });

      res.json({ explanation: response.text?.trim() || "" });
    } catch (err) {
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SỬ HỌC AI – LỊCH SỬ 10 đang chạy tại http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Không thể khởi động máy chủ:", err);
  process.exit(1);
});
