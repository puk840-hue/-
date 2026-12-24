# 목소리를 시간에 맞춰 놓고 직접 합성한 음악과 효과음을 섞음. 실행: python3 sound.py 소리.wav 시간표.json
import sys,wave,array,math,random,subprocess,json,os
R=44100;random.seed(5);here=os.path.dirname(os.path.abspath(__file__))
def load(i):
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'{here}/voice/{i}.wav','-af','highpass=f=70,loudnorm=I=-15:TP=-1.5','-ar',str(R),'-ac','1','-f','s16le','-'])
    x=array.array('h',raw);h=R//30;e=[math.sqrt(sum(v*v for v in x[k:k+h:4])/(h/4)) for k in range(0,len(x),h)];m=max(e);on=[k for k,v in enumerate(e) if v>.05*m]
    a,z=max(0,on[0]-1),min(len(e),on[-1]+4);return [v/32767 for v in x[a*h:z*h]],[round(min(1,v/m),3) for v in e[a:z]],a/30
V=[load(i) for i in range(1,7)];d=[len(v[1])/30 for v in V]
# 말 앞뒤 쉼: [장면 시작→말, 말 끝→다음 장면]
PAD=[(.35,.75),(.1,.3),(.12,.35),(.12,.45),(.12,.45),(.15,2.1)];t=0;S=[];C=[0]
for (a,z),l in zip(PAD,d):S.append(round(t+a,3));t+=a+l+z;C.append(round(t,3))
END=math.ceil(C[-1]*30)/30
# 낱말이 시작하는 때(원본 파일 기준 초)
CUE={3:[.5,1.5,2.68],4:[.5,1.4,2.12,2.76],5:[.6,1.6,2.33,3.33]}
cue={k:[round(S[k-1]+max(0,x-V[k-1][2]),3) for x in v] for k,v in CUE.items()}
json.dump(dict(C=C,END=END,cue=cue,lines=[dict(at=s,dur=l,env=v[1]) for s,l,v in zip(S,d,V)]),open(sys.argv[2],'w'))
b=[0.0]*(int(R*END)+1)
def note(t,f,v=.2,d=.5):
    s=int(t*R)
    for i in range(int(d*1.6*R)):
        if s+i>=len(b):break
        q=i/R;b[s+i]+=v*math.exp(-q/(d*.35))*min(1,i/90)*(math.sin(2*math.pi*f*q)+.2*math.exp(-q*9)*math.sin(2*math.pi*f*3.93*q))
def pop(t,f0,f1,v=.3,d=.1):
    s=int(t*R);p=0;n=int(d*R)
    for i in range(n):
        k=i/n;p+=2*math.pi*(f0+(f1-f0)*k)/R
        if s+i<len(b):b[s+i]+=v*math.sin(p)*math.sin(math.pi*k)**.6
def noise(t,v,d,lp=.35,rise=False):
    s=int(t*R);y=0;n=int(d*R)
    for i in range(n):
        k=i/n;y+=lp*(random.uniform(-1,1)-y)
        if 0<=s+i<len(b):b[s+i]+=v*y*(math.sin(math.pi*k)**2 if rise else math.exp(-k*5))
N=lambda k:440*2**((k-69)/12)
# 도입: 두구두구 북소리가 점점 커짐
t=.1;i=0
while t<C[1]-.08:pop(t,120,70,.10+.16*t/C[1],.07);t+=.125 if t<C[1]-.8 else .0625
for i,k in enumerate((72,76,79,84,88)):note(C[1]+.02+.05*i,N(k),.2,.9)
noise(C[1],.6,.45)
# 본편: 통통 튀는 실로폰 (분당 120박)
CH=[(60,64,67),(57,60,64),(65,69,72),(67,71,74)];MEL=[84,79,76,79,81,79,76,72,77,81,84,81,83,79,74,79]
t=C[1]+.5;i=0
while t<C[5]-.1:
    ch=CH[(i//4)%4]
    if i%2==0:note(t,N(ch[0]-12),.16,.5)
    else:note(t,N(ch[1]),.07,.25);note(t,N(ch[2]),.07,.25)
    if i%4!=3:note(t,N(MEL[i%16]),.075,.4)
    noise(t+.125,.05,.04,.9);t+=.25;i+=1
for c in C[2:6]:noise(c-.17,.45,.36,.25,True)               # 장면 넘어가는 바람 소리
for k in (3,4,5):
    for j,x in enumerate(cue[k]):pop(x-.03,380+90*j,760+120*j,.22);note(x,N(84+[0,4,7,12][j]),.08,.4)
for i,k in enumerate((72,76,79,84)):note(C[5]+.05+.08*i,N(k),.16,.7)
e=S[5]+d[5]+.1
for i,k in enumerate((79,84,88,91)):note(e+.09*i,N(k),.15,.9)
for k in (48,60,64,67,72):note(e+.45,N(k),.13,1.5)
m=max(map(abs,b));b=[v/m*.42 for v in b];F=int(.5*R)
for s,(x,_,_) in zip(S,V):
    s=int(s*R)
    for i,v in enumerate(x):
        if s+i<len(b):b[s+i]=b[s+i]*.5+v*.95
m=max(1,max(map(abs,b))/.93)
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R)
w.writeframes(array.array('h',(int(v/m*32767*min(1,(len(b)-i)/F)) for i,v in enumerate(b))).tobytes());w.close()
