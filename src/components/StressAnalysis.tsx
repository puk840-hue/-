import { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Brain, Target, Briefcase, Users, GraduationCap, Loader2, ChevronRight, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import Markdown from 'react-markdown';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface AnalysisResult {
  stressors: { title: string; description: string }[];
  summary: string;
  workTips: { category: string; tip: string }[];
  counselingAdvice: string;
}

interface Props {
  messages: Message[];
}

export default function StressAnalysis({ messages }: Props) {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const performAnalysis = async () => {
    if (messages.length < 2) {
      setError("분석을 위해 더 많은 대화가 필요합니다. 상담을 조금 더 진행해 주세요.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `다음은 교사와 AI 상담사 간의 대화 내용입니다. 이 내용을 바탕으로 교사의 스트레스 요인을 분석하고, 업무 및 수업에 적용할 수 있는 구체적인 조언을 제공해 주세요.
        
        대화 내용:
        ${messages.map(m => `${m.role === 'user' ? '교사' : '상담사'}: ${m.text}`).join('\n')}
        `,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              stressors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "스트레스 요인 제목" },
                    description: { type: Type.STRING, description: "요인에 대한 상세 설명" }
                  },
                  required: ["title", "description"]
                }
              },
              summary: { type: Type.STRING, description: "전체적인 심리 상태 요약" },
              workTips: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING, description: "적용 분야 (업무, 상담, 수업 등)" },
                    tip: { type: Type.STRING, description: "구체적인 실천 팁" }
                  },
                  required: ["category", "tip"]
                }
              },
              counselingAdvice: { type: Type.STRING, description: "추가적인 자기 상담/치유 조언" }
            },
            required: ["stressors", "summary", "workTips", "counselingAdvice"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      setAnalysis(result);
    } catch (err) {
      console.error("Analysis error:", err);
      setError("분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {!analysis && !isLoading && (
        <div className="p-8 bg-white rounded-2xl border border-indigo-100 shadow-sm text-center">
          <Brain className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">마음 정밀 분석</h3>
          <p className="text-gray-500 mb-6">지금까지의 대화를 바탕으로 선생님의 스트레스 요인을 분석하고 <br/> 업무와 수업에 도움이 되는 맞춤형 가이드를 생성합니다.</p>
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2 justify-center">
              <AlertCircle size={16} /> {error}
            </div>
          )}
          <button
            onClick={performAnalysis}
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            분석 시작하기
          </button>
        </div>
      )}

      {isLoading && (
        <div className="p-12 bg-white rounded-2xl border border-indigo-100 shadow-sm text-center">
          <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mx-auto mb-4" />
          <p className="text-indigo-600 font-medium italic">선생님의 마음을 깊이 들여다보는 중입니다...</p>
        </div>
      )}

      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Stressors */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analysis.stressors.map((s, i) => (
              <div key={i} className="p-5 bg-rose-50 rounded-xl border border-rose-100">
                <div className="w-8 h-8 bg-rose-500 text-white rounded-lg flex items-center justify-center mb-3 text-xs font-bold">
                  {i + 1}
                </div>
                <h4 className="font-bold text-rose-900 mb-1">{s.title}</h4>
                <p className="text-xs text-rose-700 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </section>

          {/* Summary & Advice */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-2xl border border-indigo-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-indigo-600">
                <Target size={20} />
                <h3 className="font-bold">심리 상태 요약</h3>
              </div>
              <div className="text-sm text-gray-700 leading-relaxed prose prose-indigo">
                <Markdown>{analysis.summary}</Markdown>
              </div>
            </div>
            <div className="p-6 bg-indigo-900 text-white rounded-2xl shadow-xl">
              <div className="flex items-center gap-2 mb-4 text-indigo-200">
                <Brain size={20} />
                <h3 className="font-bold">자기 치유 조언</h3>
              </div>
              <p className="text-sm text-indigo-100 leading-relaxed italic">
                "{analysis.counselingAdvice}"
              </p>
            </div>
          </div>

          {/* Work Application */}
          <section className="p-6 bg-white rounded-2xl border border-emerald-100 shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-emerald-600">
              <Briefcase size={20} />
              <h3 className="font-bold text-lg">업무 및 수업 적용 가이드</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysis.workTips.map((tip, i) => (
                <div key={i} className="flex gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100 group hover:bg-emerald-100 transition-colors">
                  <div className="mt-1">
                    {tip.category.includes('수업') ? <GraduationCap className="text-emerald-500" size={20} /> : 
                     tip.category.includes('상담') ? <Users className="text-emerald-500" size={20} /> : 
                     <Briefcase className="text-emerald-500" size={20} />}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">{tip.category}</span>
                    <p className="text-sm text-emerald-900 font-medium mt-1">{tip.tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="text-center">
            <button
              onClick={() => setAnalysis(null)}
              className="text-sm text-gray-400 hover:text-indigo-600 transition-colors flex items-center gap-1 mx-auto"
            >
              다시 분석하기 <ChevronRight size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
