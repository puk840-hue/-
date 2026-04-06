import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Wind, Sparkles, Menu, X, Github, Brain } from 'lucide-react';
import Chat from './components/Chat';
import Breathing from './components/Breathing';
import DailyAffirmation from './components/DailyAffirmation';
import StressAnalysis from './components/StressAnalysis';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'healing' | 'analysis'>('chat');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '안녕하세요, 선생님. 오늘 하루도 정말 고생 많으셨어요. 어떤 이야기를 나누고 싶으신가요? 제가 곁에서 들어드릴게요.' }
  ]);

  return (
    <div className="min-h-screen bg-[#fffcf9] text-gray-800 font-sans selection:bg-rose-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-100 px-4 py-3">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-200">
              <Heart fill="currentColor" size={24} />
            </div>
            <h1 className="text-xl font-bold text-rose-900 tracking-tight">교사의 쉼터</h1>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => setActiveTab('chat')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'chat' ? 'text-rose-600' : 'text-gray-500 hover:text-rose-400'}`}
            >
              <MessageCircle size={18} /> 마음 상담
            </button>
            <button 
              onClick={() => setActiveTab('analysis')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'analysis' ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-400'}`}
            >
              <Brain size={18} /> 정밀 분석
            </button>
            <button 
              onClick={() => setActiveTab('healing')}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${activeTab === 'healing' ? 'text-rose-600' : 'text-gray-500 hover:text-rose-400'}`}
            >
              <Wind size={18} /> 힐링 공간
            </button>
          </div>

          <button 
            className="md:hidden p-2 text-gray-500"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-rose-100 p-4 space-y-4 shadow-xl"
        >
          <button 
            onClick={() => { setActiveTab('chat'); setIsMenuOpen(false); }}
            className="flex items-center gap-2 w-full p-2 text-gray-600 font-medium"
          >
            <MessageCircle size={18} /> 마음 상담
          </button>
          <button 
            onClick={() => { setActiveTab('analysis'); setIsMenuOpen(false); }}
            className="flex items-center gap-2 w-full p-2 text-gray-600 font-medium"
          >
            <Brain size={18} /> 정밀 분석
          </button>
          <button 
            onClick={() => { setActiveTab('healing'); setIsMenuOpen(false); }}
            className="flex items-center gap-2 w-full p-2 text-gray-600 font-medium"
          >
            <Wind size={18} /> 힐링 공간
          </button>
        </motion.div>
      )}

      {/* Hero Section */}
      <header className="pt-12 pb-8 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1 bg-rose-100 text-rose-600 rounded-full text-xs font-bold mb-4 uppercase tracking-widest">
            For Teachers
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-rose-950 mb-4 leading-tight">
            선생님, 오늘 하루도 <br className="md:hidden" /> 
            <span className="text-rose-500">정말 고생 많으셨어요.</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            누구보다 아이들을 사랑하는 선생님의 마음을 <br className="hidden md:block" />
            저희가 따뜻하게 안아드릴게요.
          </p>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Chat or Healing or Analysis */}
          <div className="lg:col-span-2">
            {activeTab === 'chat' ? (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Chat messages={messages} setMessages={setMessages} />
              </motion.div>
            ) : activeTab === 'analysis' ? (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <StressAnalysis messages={messages} />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <Breathing />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-white rounded-2xl border border-rose-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-rose-100 text-rose-500 rounded-lg flex items-center justify-center mb-4">
                      <Sparkles size={20} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">명상 가이드</h4>
                    <p className="text-sm text-gray-500">짧은 명상으로 마음의 평온을 찾아보세요. (준비 중)</p>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-rose-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-indigo-100 text-indigo-500 rounded-lg flex items-center justify-center mb-4">
                      <Heart size={20} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">감사 일기</h4>
                    <p className="text-sm text-gray-500">오늘 하루 감사했던 일을 기록해 보세요. (준비 중)</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-8">
            <DailyAffirmation />
            
            <div className="p-6 bg-white rounded-2xl border border-rose-100 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="text-rose-400" size={18} />
                오늘의 쉼표
              </h4>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-2 h-2 mt-2 bg-rose-400 rounded-full" />
                  <p className="text-sm text-gray-600">따뜻한 차 한 잔 마시기</p>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 mt-2 bg-rose-400 rounded-full" />
                  <p className="text-sm text-gray-600">창 밖의 하늘 1분간 바라보기</p>
                </li>
                <li className="flex gap-3">
                  <div className="w-2 h-2 mt-2 bg-rose-400 rounded-full" />
                  <p className="text-sm text-gray-600">좋아하는 노래 한 곡 듣기</p>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-rose-900 text-white rounded-2xl shadow-xl shadow-rose-200 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
                <Heart size={120} fill="white" />
              </div>
              <h4 className="font-bold mb-2 relative z-10">도움이 필요하신가요?</h4>
              <p className="text-xs text-rose-200 mb-4 relative z-10">
                전문적인 상담이 필요하시다면 언제든 연락주세요.
              </p>
              <a 
                href="tel:1393" 
                className="inline-block px-4 py-2 bg-white text-rose-900 rounded-lg text-sm font-bold hover:bg-rose-50 transition-colors relative z-10"
              >
                상담 전화 연결
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-rose-100 py-12 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <Heart size={16} />
            <span className="text-sm font-medium">교사의 쉼터 © 2026</span>
          </div>
          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-rose-500 transition-colors"><Github size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
