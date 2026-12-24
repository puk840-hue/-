# 목소리(voice/*.wav)를 시간에 맞춰 놓고, 직접 합성한 실로폰 소리와 효과음을 섞음
# 실행: python3 sound.py 소리.wav 시간표.json
import sys,wave,array,math,random,subprocess,json,os
R=44100;random.seed(3);here=os.path.dirname(os.path.abspath(__file__))
def load(i):
    # 크기를 맞추고 앞뒤 빈 소리를 잘라냄. e = 1/30초마다의 크기(0~1)
    raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',f'{here}/voice/{i}.wav','-af','highpass=f=70,loudnorm=I=-15:TP=-1.5','-ar',str(R),'-ac','1','-f','s16le','-'])
    x=array.array('h',raw);h=R//30;e=[math.sqrt(sum(v*v for v in x[k:k+h:4])/(h/4)) for k in range(0,len(x),h)];m=max(e);on=[k for k,v in enumerate(e) if v>.05*m]
    a,z=max(0,on[0]-1),min(len(e),on[-1]+4);return [v/32767 for v in x[a*h:z*h]],[round(min(1,v/m),3) for v in e[a:z]]
V=[load(i) for i in (1,2,3)];dur=[len(e)/30 for _,e in V]
S1=1.1;T1=round(S1+dur[0]+.3,2);S2=T1+.2;T2=round(S2+dur[1]+.5,2);S3=T2+.25;T3=round(S3+dur[2]+.35,2);D=math.ceil((T3+2.3)*30)/30
def gap(e): # 가장 긴 쉼이 끝나는 때 (둘째 줄 자막 시작)
    best=(0,0);k=0
    while k<len(e):
        j=k
        while j<len(e) and e[j]<.08:j+=1
        if j<len(e) and k>0:best=max(best,(j-k,j))
        k=j+1
    return best[1]/30 if best[0]>5 else None
json.dump(dict(T1=T1,T2=T2,T3=T3,END=D,lines=[dict(at=s,dur=d,env=v[1],gap=gap(v[1])) for s,d,v in zip((S1,S2,S3),dur,V)]),open(sys.argv[2],'w'))
b=[0.0]*(int(R*D)+1)
def note(t,f,v=.2,d=.5,h=((1,1),(3.93,.22),(9.2,.05))):
    s=int(t*R)
    for i in range(int(d*2.2*R)):
        if s+i>=len(b):break
        e=math.exp(-i/R/(d*.35))*min(1,i/90)
        b[s+i]+=v*e*sum(a*math.exp(-i/R*(k-1)*3)*math.sin(2*math.pi*f*k*i/R) for k,a in h)
def pop(t,f0,f1,v=.3,d=.12):
    s=int(t*R);p=0;n=int(d*R)
    for i in range(n):
        k=i/n;p+=2*math.pi*(f0+(f1-f0)*k)/R;b[s+i]+=v*math.sin(p)*math.sin(math.pi*min(1,k*1.0))**.7*(1-k)
C,Dn,E,G,A,c,d,e,g=523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5,1568
B=.25
for t,f in ((0,C),(.475,E),(.95,G)):note(t,f,.2)
tune=[(1.25,c),(1.5,G),(1.75,A),(2.0,G),(2.5,E),(2.75,G),(3.0,c),(3.5,G),(4.0,E),(4.5,Dn),(5.0,E),(5.5,Dn)]
tune=[(t,f) for t,f in tune if t<T2-.1]
for t,f in tune:note(t,f,.05)
for t,f in ((1.25,C/2),(2.25,A/4),(3.25,G/4*1),(4.0,A/4),(5.0,G/4),(T2+.7,C/2)):note(t,f,.08,.9)
pop(.475,180,90,.25);pop(.95,200,85,.35)            # 폴짝, 착지
pop(T1+.1,420,760,.18)                               # 물음표
for i,f in enumerate((e,g,2093)):note(T2+.08+.07*i,f,.17,.9)   # 전구 반짝
for i,f in enumerate((C,E,G,c,e)):note(T3+.08+.09*i,f,.17,.8)
for f in (C,E,G,c):note(T3+.63,f,.12,1.6)
note(T3+.63,C/2,.18,1.6)
s=int((T3+.08)*R);y=0                                   # 꽃가루 펑
for i in range(int(.3*R)):
    y+=.35*(random.uniform(-1,1)-y);b[s+i]+=.35*y*math.exp(-i/R/.06)
m=max(map(abs,b));b=[v/m*.42 for v in b]                 # 음악은 작게
for s,(x,_) in zip((S1,S2,S3),V):
    s=int(s*R)
    for i,v in enumerate(x):b[s+i]=b[s+i]*.55+v*.95
m=max(1,max(map(abs,b))/.93);F=int(.5*R)
out=array.array('h',(int(v/m*32767*min(1,(len(b)-i)/F)) for i,v in enumerate(b)))
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes(out.tobytes());w.close()
