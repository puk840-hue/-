import { Heart, Sparkles, Coffee, Sun } from 'lucide-react';

const AFFIRMATIONS = [
  "선생님의 존재만으로도 아이들에게는 큰 힘이 됩니다.",
  "오늘 하루도 충분히 잘 해내셨습니다.",
  "완벽하지 않아도 괜찮습니다. 당신은 이미 훌륭한 교사입니다.",
  "잠시 쉬어가는 것은 포기가 아니라 더 멀리 가기 위한 준비입니다.",
  "당신의 따뜻한 말 한마디가 누군가의 인생을 바꿀 수 있습니다.",
  "자신을 먼저 돌보는 것이 학생들을 돌보는 첫걸음입니다.",
  "오늘의 실수는 내일의 더 큰 지혜가 될 것입니다.",
  "당신의 열정은 보이지 않는 곳에서 빛나고 있습니다."
];

export default function DailyAffirmation() {
  const today = new Date().getDate();
  const affirmation = AFFIRMATIONS[today % AFFIRMATIONS.length];

  return (
    <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100 shadow-lg">
      <div className="flex items-center gap-2 mb-4 text-amber-600">
        <Sparkles size={20} />
        <h3 className="font-bold">오늘의 한마디</h3>
      </div>
      <p className="text-lg font-medium text-amber-900 italic leading-relaxed">
        "{affirmation}"
      </p>
      <div className="mt-6 flex gap-4">
        <div className="flex items-center gap-1 text-xs text-amber-700 bg-white/50 px-2 py-1 rounded-full">
          <Heart size={12} /> 따뜻한 위로
        </div>
        <div className="flex items-center gap-1 text-xs text-amber-700 bg-white/50 px-2 py-1 rounded-full">
          <Coffee size={12} /> 휴식의 시간
        </div>
        <div className="flex items-center gap-1 text-xs text-amber-700 bg-white/50 px-2 py-1 rounded-full">
          <Sun size={12} /> 밝은 내일
        </div>
      </div>
    </div>
  );
}
