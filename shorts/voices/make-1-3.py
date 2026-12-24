import torch,time,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4);torch.manual_seed(7)
m=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32)
T="안녕하세요! 배움메이커 빵쌤입니다. 오늘은 뭘 만들어 볼까요? 좋은 생각이 났어요!"
V={"C_밝은_남자쌤":"밝고 다정한 20대 후반 한국 남자 초등학교 선생님. 웃음기 있는 경쾌한 목소리로 또박또박, 아이들에게 인사하듯 신나게 말한다.",
"D_밝은_여자쌤":"밝고 다정한 20대 후반 한국 여자 초등학교 선생님. 웃음기 있는 경쾌한 목소리로 또박또박, 아이들에게 인사하듯 신나게 말한다.",
"E_만화_캐릭터":"어린이 만화의 귀엽고 장난기 많은 소년 캐릭터 목소리. 높고 동글동글한 톤으로 호기심 가득하고 신나게, 한국어로 말한다."}
for k,i in V.items():
    t=time.time();w,sr=m.generate_voice_design(text=T,instruct=i,language="Korean");sf.write(k+".wav",w[0],sr);print(k,len(w[0])/sr,time.time()-t,flush=True)
