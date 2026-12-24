"""빵쌤 목소리. bright = 4-8(웃음기, 인사·신나는 장면), clear = 4-3(또렷, 질문·설명).
실행: python speak.py 대본.json 출력폴더   대본: [{"voice":"bright","text":"...","speed":1.05(생략 가능)}, ...]
필요: pip install supertonic  (Supertonic 3, OpenRAIL-M: AI 음성이라고 밝히기)"""
import sys,json,copy,numpy as np
from supertonic import TTS
VOICE={"bright":("F4",.3,1.05),"clear":("M4",.5,1.12)}
t=TTS(auto_download=True)
def style(o,k):
    a,b=t.get_voice_style(voice_name="M1"),t.get_voice_style(voice_name=o);s=copy.copy(a)
    for x in("ttl","dp"):setattr(s,x,(getattr(a,x)*(1-k)+getattr(b,x)*k).astype(np.float32))
    return s
for i,l in enumerate(json.load(open(sys.argv[1]))):
    np.random.seed(l.get("seed",1));o,k,sp=VOICE[l["voice"]]
    w,d=t.synthesize(l["text"],voice_style=style(o,k),lang="ko",speed=l.get("speed",sp),total_steps=16);t.save_audio(w,f"{sys.argv[2]}/{i+1}.wav")
