# 목소리를 시간에 맞춰 놓고 배경음악(music.py)과 효과음을 섞음. 실행: python3 sound.py 소리.wav 시간표.json
import sys,wave,array,math,random,subprocess,json,os
import numpy as np
import music,sfx  # 배경음악, 효과음 (numpy 필요)
BGM,DUCK=.27,.38  # 음악 크기, 말할 때 음악을 줄이는 비율
FX,FXDUCK=.95,.55  # 효과음 크기, 말할 때 효과음을 줄이는 비율
NOMUSIC='--no-music' in sys.argv  # 목소리와 효과음만 (인스타그램 음원을 얹을 때)
R=44100;random.seed(5);here=os.path.dirname(os.path.abspath(__file__))
def load(i):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'{here}/voice/{i}.wav','-af','highpass=f=70,loudnorm=I=-15:TP=-1.5','-ar',str(R),'-ac','1','-f','s16le','-'])
    x=array.array('h',raw);h=R//30;e=[math.sqrt(sum(v*v for v in x[k:k+h:4])/(h/4)) for k in range(0,len(x),h)];m=max(e);on=[k for k,v in enumerate(e) if v>.05*m]
    a,z=max(0,on[0]-1),min(len(e),on[-1]+4);return [v/32767 for v in x[a*h:z*h]],[round(min(1,v/m),3) for v in e[a:z]],a/30
FACES=False  # 표정 카드 장면(4번)을 넣을지. True로 바꾸면 다시 들어감
V=[load(i) for i in range(1,7)]
if not FACES:V[3]=([],[],0)
d=[len(v[1])/30 for v in V]
# 말 앞뒤 쉼: [장면 시작→말, 말 끝→다음 장면]
PAD=[(.35,.75),(.1,.3),(.12,.35),(.12,.45) if FACES else (0,0),(.12,.45),(.15,2.1)];t=0;S=[];C=[0]
for (a,z),l in zip(PAD,d):S.append(round(t+a,3));t+=a+l+z;C.append(round(t,3))
END=math.ceil(C[-1]*30)/30
# 낱말이 시작하는 때(원본 파일 기준 초)
CUE={3:[.54,1.62,2.9,4.9],4:[.62,1.84,3.1,4.3,5.82],5:[.65,2.05,3.9,5.5]}
cue={k:[round(S[k-1]+max(0,x-V[k-1][2]),3) for x in v] for k,v in CUE.items()}
L=[dict(at=s,dur=l,env=v[1]) for s,l,v in zip(S,d,V)];cueS={str(k):v for k,v in cue.items()}
if not FACES:cue[4]=cueS['4']=[]
json.dump(dict(C=C,END=END,cue=cue,lines=L),open(sys.argv[2],'w'))
e=S[5]+d[5]+.1;n=int(R*END)+1
fx=sfx.render(C,cueS,L,END)[:n];bgm=music.render(C,e,END)[:n]
bgm*=BGM/np.sqrt((bgm[int(C[1]*R):int(C[5]*R)]**2).mean())*.42
bgm=bgm*0 if NOMUSIC else bgm
voice=np.zeros(n);talk=np.zeros(n)
for s,(x,_,_) in zip(S,V):
    if not len(x):continue
    s=int(s*R);x=np.array(x)[:n-s];voice[s:s+len(x)]+=x;talk[max(0,s-int(.1*R)):s+len(x)]=1
w=int(.16*R);k=np.cumsum(np.concatenate([np.zeros(w),talk]));h=(k[w:]-k[:-w])/w;g=1-(1-DUCK)*h;gf=1-(1-FXDUCK)*h   # 부드럽게 줄였다 키움
o=bgm*g[:,None]+fx*FX*gf[:,None]+voice[:,None]*.95
o*=np.minimum(1,(n-np.arange(n))/(.4*R))[:,None];o/=max(1,np.abs(o).max()/.93)
v=int(C[1]*R);on=talk>0;db=lambda z:20*np.log10(np.sqrt((z**2).mean()))
if not NOMUSIC:print('목소리 - 음악 크기 차이(dB):',round(db(voice[on]*.95)-db((bgm*g[:,None])[on].mean(1)),1))
print('목소리 - 효과음 크기 차이(dB):',round(db(voice[on]*.95)-db((fx*FX*gf[:,None])[on].mean(1)),1))
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((o*32767).astype('<i2').tobytes());w.close()
