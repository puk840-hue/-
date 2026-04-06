import { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface Props {
  messages: Message[];
}

export default function ChatSummary({ messages }: Props) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Only summarize if there are at least 3 messages (initial + user + bot)
    if (messages.length < 3) return;

    const timer = setTimeout(() => {
      generateSummary();
    }, 2000); // Debounce summary generation

    return () => clearTimeout(timer);
  }, [messages.length]);

  const generateSummary = async () => {
    if (messages.length < 3) return;
    
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-preview",
        contents: `다음 대화 내용을 한 문장으로 아주 짧게 요약해줘. 교사의 현재 고민이나 상태가 드러나게 해줘.
        
        대화 내용:
        ${messages.slice(-6).map(m => `${m.role === 'user' ? '교사' : '상담사'}: ${m.text}`).join('\n')}
        `,
        config: {
          systemInstruction: "당신은 요약 전문가입니다. '현재 선생님은 ~한 상태입니다' 또는 '~에 대해 이야기하고 있습니다' 형식으로 아주 짧게 요약하세요.",
        }
      });

      setSummary(response.text?.trim() || null);
    } catch (error) {
      console.error("Summary generation error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (messages.length < 3) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="bg-rose-50/80 border-b border-rose-100 px-4 py-2 overflow-hidden"
      >
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-rose-400 flex-shrink-0" />
          {isLoading ? (
            <div className="flex items-center gap-2">
              <Loader2 size={12} className="animate-spin text-rose-300" />
              <span className="text-[11px] text-rose-300 italic">대화 요약 중...</span>
            </div>
          ) : (
            <p className="text-[11px] text-rose-700 font-medium truncate">
              {summary || "대화를 이어가시면 요약이 생성됩니다."}
            </p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
