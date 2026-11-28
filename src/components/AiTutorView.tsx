import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Loader2,
  RotateCcw,
  Send,
} from "lucide-react";
import { LESSONS, getLessonById } from "../data/curriculum";
import type { ChatMessage } from "../types";
import { CoRaCrest } from "./HeritageArt";

interface AiTutorViewProps {
  messages: ChatMessage[];
  initialLessonId?: string;
  initialPrompt?: string;
  onConsumeInitialPrompt: () => void;
  onUpdateMessages: (messages: ChatMessage[]) => void;
  onClearMessages: () => void;
}

const SUGGESTED_PROMPTS = [
  "Phân biệt giúp em 'hiện thực lịch sử' và 'lịch sử được con người nhận thức' bằng ví dụ dễ nhớ.",
  "So sánh cơ sở hình thành và thành tựu chính của văn minh phương Đông với văn minh phương Tây cổ đại.",
  "Tóm tắt nhanh điểm khác biệt giữa 4 cuộc Cách mạng công nghiệp để ôn thi 15 phút.",
  "Vì sao văn minh Đại Việt đạt đỉnh cao rực rỡ vào thời Lý – Trần – Lê sơ?",
];

export const AiTutorView: React.FC<AiTutorViewProps> = ({
  messages,
  initialLessonId,
  initialPrompt,
  onConsumeInitialPrompt,
  onUpdateMessages,
  onClearMessages,
}) => {
  const [input, setInput] = useState("");
  const [contextLessonId, setContextLessonId] = useState<string>(
    initialLessonId || "all"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialLessonId) {
      setContextLessonId(initialLessonId);
    }
  }, [initialLessonId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setError("");
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    onUpdateMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const lessonObj =
        contextLessonId !== "all" ? getLessonById(contextLessonId) : undefined;
      const lessonContext = lessonObj
        ? `${lessonObj.title} (${lessonObj.period})`
        : undefined;

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          lessonContext,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setError(
          data.error || "Cô Ra AI chưa thể phản hồi lúc này. Em vui lòng thử lại."
        );
        return;
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
      };
      onUpdateMessages([...nextHistory, aiMsg]);
    } catch {
      setError("Không thể kết nối tới máy chủ Cô Ra AI. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim().length > 0) {
      const p = initialPrompt;
      onConsumeInitialPrompt();
      void sendMessage(p);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Sidebar: Context & Quick Questions */}
      <aside className="lg:col-span-4 space-y-4">
        <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] p-5 space-y-4">
          <div className="flex items-center gap-3">
            <CoRaCrest size="md" />
            <div>
              <h1 className="text-base font-bold text-[#2b1d0e]">
                CÔ RA AI – TRỢ LÝ HỌC LỊCH SỬ
              </h1>
              <div className="text-xs text-[#5c4328]">
                Giáo viên: Cô Ra AI · Trường THCS, THPT Ngôi Sao
              </div>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-[#e7d8b5]">
            <label className="block text-xs font-bold text-[#5c4328]">
              Neo ngữ cảnh theo bài học
            </label>
            <select
              value={contextLessonId}
              onChange={(e) => setContextLessonId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#fbf6e8] border border-[#d9b56c] rounded-lg text-[#2b1d0e]"
            >
              <option value="all">Toàn bộ chương trình Lịch sử 10</option>
              {LESSONS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 pt-2 border-t border-[#e7d8b5]">
            <div className="text-xs font-bold text-[#6e1c13]">
              Câu hỏi gợi ý thường gặp
            </div>
            <div className="space-y-2">
              {SUGGESTED_PROMPTS.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left p-2.5 text-xs text-[#2b1d0e] rounded-lg border border-[#e7d8b5] bg-[#fbf6e8] hover:bg-[#f3ead3] hover:border-[#801812] transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onClearMessages}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#6e1c13] border border-[#d9b56c] bg-[#fffdf7] rounded-lg hover:bg-[#f3ead3] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Bắt đầu cuộc trò chuyện mới
          </button>
        </div>
      </aside>

      {/* Main Chat Container */}
      <section className="lg:col-span-8 rounded-xl border border-[#d9b56c] bg-[#fffdf7] flex flex-col min-h-[560px] max-h-[76vh]">
        <div className="px-5 py-3.5 border-b border-[#e7d8b5] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#2b1d0e]">
              CÔ RA AI – TRỢ LÝ HỌC LỊCH SỬ
            </h2>
            <div className="text-xs text-[#5c4328]">
              Trao đổi trực tiếp cùng Giáo viên: Cô Ra AI · Hỏi đáp kiến thức, phân tích sự kiện và hướng dẫn làm bài
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#fbf6e8]/55">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed space-y-2 ${
                    isUser
                      ? "bg-[#801812] text-white"
                      : "bg-[#fffdf7] text-[#2b1d0e] border border-[#d9b56c]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-xs opacity-80">
                    <span className="font-bold">
                      {isUser ? "Học sinh" : "Cô Ra AI"}
                    </span>
                    {!isUser && (
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="inline-flex items-center gap-1 hover:underline"
                        title="Sao chép câu trả lời"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3" /> Đã chép
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Sao chép
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <div className="whitespace-pre-line">{msg.content}</div>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-xl border border-[#d9b56c] bg-[#fffdf7] px-4 py-3 text-sm text-[#5c4328] flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#801812]" />
                Cô Ra AI đang soạn câu trả lời cho em...
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="p-4 border-t border-[#e7d8b5] bg-[#fffdf7] flex items-end gap-3"
        >
          <textarea
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void sendMessage(input);
              }
            }}
            placeholder="Nhập câu hỏi Lịch sử 10 của em (Nhấn Enter để gửi, Shift+Enter để xuống dòng)..."
            className="flex-1 px-3.5 py-2.5 text-sm bg-[#fbf6e8] border border-[#c9ab73] rounded-lg text-[#2b1d0e] focus:outline-none focus:ring-2 focus:ring-[#801812] resize-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#801812] rounded-lg hover:bg-[#64110c] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            Gửi câu hỏi
          </button>
        </form>
      </section>
    </div>
  );
};
