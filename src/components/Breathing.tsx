import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wind, Play, Pause, RotateCcw } from 'lucide-react';

export default function Breathing() {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'idle'>('idle');
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTimer(t => {
          if (phase === 'inhale' && t >= 4) {
            setPhase('hold');
            return 0;
          }
          if (phase === 'hold' && t >= 4) {
            setPhase('exhale');
            return 0;
          }
          if (phase === 'exhale' && t >= 4) {
            setPhase('inhale');
            return 0;
          }
          return t + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, phase]);

  const startBreathing = () => {
    setIsActive(true);
    setPhase('inhale');
    setTimer(0);
  };

  const stopBreathing = () => {
    setIsActive(false);
    setPhase('idle');
    setTimer(0);
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return '숨을 깊게 들이마시세요';
      case 'hold': return '잠시 멈추세요';
      case 'exhale': return '천천히 내뱉으세요';
      default: return '준비되셨나요?';
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-sky-50 to-indigo-50 rounded-2xl border border-sky-100 shadow-lg flex flex-col items-center text-center">
      <div className="mb-6">
        <Wind className="text-sky-400 w-12 h-12 mx-auto mb-2" />
        <h3 className="text-xl font-bold text-sky-900">4-4-4 호흡법</h3>
        <p className="text-sm text-sky-600">긴장을 풀고 마음을 가라앉혀 보세요</p>
      </div>

      <div className="relative w-48 h-48 flex items-center justify-center mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: phase === 'inhale' ? 1.5 : phase === 'hold' ? 1.5 : 0.8,
              opacity: 1,
              backgroundColor: phase === 'inhale' ? 'rgba(186, 230, 253, 0.5)' : phase === 'hold' ? 'rgba(125, 211, 252, 0.5)' : 'rgba(224, 242, 254, 0.5)'
            }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border-4 border-sky-200"
          />
        </AnimatePresence>
        <div className="z-10 flex flex-col items-center">
          <span className="text-3xl font-bold text-sky-700">{isActive ? 4 - timer : '0'}</span>
          <span className="text-xs text-sky-500 font-medium uppercase tracking-widest">{phase}</span>
        </div>
      </div>

      <div className="mb-8 h-8">
        <motion.p 
          key={phase}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sky-800 font-medium"
        >
          {getPhaseText()}
        </motion.p>
      </div>

      <div className="flex gap-4">
        {!isActive ? (
          <button
            onClick={startBreathing}
            className="flex items-center gap-2 px-6 py-3 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-all shadow-lg shadow-sky-200"
          >
            <Play size={18} /> 시작하기
          </button>
        ) : (
          <>
            <button
              onClick={() => setIsActive(!isActive)}
              className="p-3 bg-white text-sky-500 rounded-full border border-sky-200 hover:bg-sky-50 transition-all"
            >
              {isActive ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button
              onClick={stopBreathing}
              className="p-3 bg-white text-sky-500 rounded-full border border-sky-200 hover:bg-sky-50 transition-all"
            >
              <RotateCcw size={20} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
