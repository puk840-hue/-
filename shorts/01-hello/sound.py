# 직접 합성한 실로폰 소리와 효과음 (저작권 걱정 없음)
import sys,wave,array,math,random
R=44100;D=10;b=[0.0]*(R*D);random.seed(3)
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
for t,f in tune:note(t,f,.075)
for t,f in ((1.25,C/2),(2.25,A/4),(3.25,G/4*1),(4.0,A/4),(5.0,G/4)):note(t,f,.13,.9)
pop(.475,180,90,.25);pop(.95,200,85,.35)            # 폴짝, 착지
pop(3.95,420,760,.18)                               # 물음표
for i,f in enumerate((e,g,2093)):note(6.2+.07*i,f,.17,.9)   # 전구 반짝
for i,f in enumerate((C,E,G,c,e)):note(8.0+.09*i,f,.17,.8)
for f in (C,E,G,c):note(8.55,f,.12,1.6)
note(8.55,C/2,.18,1.6)
s=int(7.98*R);y=0                                   # 꽃가루 펑
for i in range(int(.3*R)):
    y+=.35*(random.uniform(-1,1)-y);b[s+i]+=.35*y*math.exp(-i/R/.06)
m=max(map(abs,b));F=int(.5*R)
out=array.array('h',(int(v/m*.7*32767*min(1,(len(b)-i)/F)) for i,v in enumerate(b)))
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes(out.tobytes());w.close()
