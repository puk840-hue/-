import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Send, User, Bot, Loader2, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import ChatSummary from './ChatSummary';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface Props {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

const SYSTEM_INSTRUCTION = `당신은 대한민국 교사들을 위한 전문 심리 상담가이자 따뜻한 동료입니다. 
교사들이 겪는 과중한 업무, 학부모 민원, 학생 지도 등의 어려움을 깊이 공감하고 위로해 주세요. 
전문적인 상담 기법(경청, 공감, 지지)을 사용하되, 친구처럼 편안하고 따뜻한 말투를 유지해 주세요. 
교사의 자존감을 높여주고, 그들의 노고가 얼마나 가치 있는지 상기시켜 주세요. 
답변은 너무 길지 않게, 하지만 진심이 느껴지도록 작성해 주세요.`;

export default function Chat({ messages, setMessages }: Props) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
        history: messages.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }))
      });

      const response: GenerateContentResponse = await chat.sendMessage({ message: userMessage });
      const botResponse = response.text || '죄송해요, 잠시 생각을 정리하는 데 시간이 걸리네요. 다시 말씀해 주시겠어요?';
      
      setMessages(prev => [...prev, { role: 'model', text: botResponse }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', text: '죄송합니다. 연결에 문제가 생겼어요. 잠시 후 다시 시도해 주세요.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([{ role: 'model', text: '안녕하세요, 선생님. 오늘 하루도 정말 고생 많으셨어요. 어떤 이야기를 나누고 싶으신가요? 제가 곁에서 들어드릴게요.' }]);
  };

  return (
    <div className="flex flex-col h-[600px] bg-white/50 backdrop-blur-sm rounded-2xl border border-rose-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-rose-50 border-b border-rose-100 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-rose-400 rounded-full flex items-center justify-center text-white">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-rose-900 leading-none">마음 쉼터 AI</h3>
            <span className="text-xs text-rose-600">선생님의 든든한 조력자</span>
          </div>
        </div>
        <button 
          onClick={resetChat}
          className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-100 rounded-full transition-colors"
          title="대화 초기화"
        >
          <RefreshCcw size={18} />
        </button>
      </div>

      {/* Summary Bar */}
      <ChatSummary messages={messages} />

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                  msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-rose-100 text-rose-600'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`p-3 rounded-2xl text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-rose-100 rounded-tl-none'
                }`}>
                  <div className="markdown-body">
                    <Markdown>{msg.text}</Markdown>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-2 items-center bg-white p-3 rounded-2xl border border-rose-100 shadow-sm">
              <Loader2 className="animate-spin text-rose-400" size={16} />
              <span className="text-xs text-rose-400">마음을 담아 생각 중...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-rose-100">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="선생님의 마음을 들려주세요..."
            className="flex-1 p-3 bg-rose-50/50 border border-rose-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-3 bg-rose-500 text-white rounded-xl hover:bg-rose-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-rose-200"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
