from supertonic import TTS
import copy,subprocess,sys,numpy as np
T="안녕하세요! 배움메이커 빵쌤입니다. 오늘은 뭘 만들어 볼까요? 좋은 생각이 났어요!"
t=TTS(auto_download=True);S={n:t.get_voice_style(voice_name=n) for n in ("M1","M2","M3","M4","M5","F1","F2","F4")}
def mix(o,k):
    s=copy.copy(S["M1"])
    if o:
        for a in("ttl","dp"):setattr(s,a,(getattr(S["M1"],a)*(1-k)+getattr(S[o],a)*k).astype(np.float32))
    return s
# 이름: (섞는 목소리, 비율, 빠르기, 높이(반음), 대사)
V={"1":(None,0,1.05,0,T),"2":("F2",.35,1.1,0,T),"3":("M4",.5,1.12,0,T),"4":("M5",.4,.93,0,T),"5":("M2",.45,1.0,0,T),"6":("M3",.45,1.18,1,T),"7":("F2",.25,1.08,3.5,T),"8":("F4",.3,1.05,0,T.replace("! 배움","! <laugh> 배움"))}
for k,(o,m,sp,st,x) in V.items():
    w,d=t.synthesize(x,voice_style=mix(o,m),lang="ko",speed=sp,total_steps=16);t.save_audio(w,"v4/x.wav")
    r=2**(st/12);subprocess.check_call(["ffmpeg","-loglevel","error","-y","-i","v4/x.wav","-af",f"rubberband=pitch={r}" if st else "anull",f"v4/{k}.wav"])
import os;os.remove("v4/x.wav")
