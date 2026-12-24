from supertonic import TTS
import time
t=TTS(auto_download=True);T="안녕하세요! 배움메이커 빵쌤입니다. 오늘은 뭘 만들어 볼까요? 좋은 생각이 났어요!"
for v in t.voice_style_names:
    s=time.time();w,d=t.synthesize(T,voice_style=t.get_voice_style(voice_name=v),lang="ko");t.save_audio(w,f"s_{v}.wav");print(v,d,round(time.time()-s,1),flush=True)
