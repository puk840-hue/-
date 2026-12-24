# 효과음 모음: 전부 직접 합성 (저작권 걱정 없음). 화면 움직임이 일어나는 순간에 맞춰 놓음
import numpy as np
R=44100;rng=np.random.default_rng(11)
T=lambda d:np.arange(int(d*R))/R
def fade(x,a=.003,z=.01):
    q=np.arange(len(x))/R;return x*np.minimum(1,q/a)*np.minimum(1,(len(x)/R-q)/z)
def band(d,lo,hi):                                            # 원하는 높이만 남긴 잡음
    n=int(d*R);F=np.fft.rfft(rng.normal(0,1,n));f=np.fft.rfftfreq(n,1/R);F*=np.exp(-(np.maximum(0,lo-f)/(lo*.3))**2-(np.maximum(0,f-hi)/(hi*.3))**2);x=np.fft.irfft(F,n);return x/np.abs(x).max()
def glide(fs,d,wob=0,wf=0,h=.25):                             # 음이 미끄러지는 소리
    q=T(d);f=np.interp(q,np.linspace(0,d,len(fs)),fs)*(1+wob*np.sin(2*np.pi*wf*q));p=2*np.pi*np.cumsum(f)/R;return fade(np.sin(p)+h*np.sin(2*p),.006,.03)
def whoosh(d=.42,up=True,lo=300,hi=5200):                     # 휙: 어두운 바람에서 밝은 바람으로
    n=int(d*R);k=np.arange(n)/n;a,b=band(d,lo,900),band(d,1800,hi);m=k if up else 1-k;return (a*(1-m)+b*m)*np.sin(np.pi*k)**2
def pop(f=520,d=.09):return glide([f,f*2.1],d)*np.exp(-T(d)*14)
def thud(f=95,d=.24):q=T(d);return np.sin(2*np.pi*(f*.55*q+f*.6*(1-np.exp(-q*30))/30))*np.exp(-q*16)+.25*band(d,300,1500)*np.exp(-q*70)
def ting(f=2400,d=.9):q=T(d);return fade(sum(a*np.sin(2*np.pi*f*m*q)*np.exp(-q*c) for m,a,c in((1,1,6),(1.503,.45,8),(2.76,.3,12),(4.1,.15,18))),.001)
def boing(f=170,d=.62):q=T(d);p=2*np.pi*np.cumsum(f*(1+.9*q/d)*(1+.33*np.exp(-q*3)*np.sin(2*np.pi*15*q)))/R;return fade((np.sin(p)+.5*np.sin(2*p)+.3*np.sin(3*p))*np.exp(-q*4.5))
def click(b=1):q=T(.03);return band(.03,1500*b,5200*b)*np.exp(-q*190)+.5*np.sin(2*np.pi*260*b*q)*np.exp(-q*160)
def snap():q=T(.12);return band(.12,1300,3400)*np.exp(-q*75)+.35*np.sin(2*np.pi*1750*q)*np.exp(-q*85)
def wood(f=900):q=T(.13);return (np.sin(2*np.pi*f*q)+.4*np.sin(2*np.pi*f*2.6*q))*np.exp(-q*42)
def clap():
    x=np.zeros(int(.2*R))
    for t,v in((0,.6),(.01,.8),(.021,1)):h=band(.17,800,3200)*np.exp(-T(.17)*36);s=int(t*R);x[s:s+len(h)]+=v*h[:len(x)-s]
    return x
def crash(d=1.7):q=T(d);return band(d,3500,13000)*(np.exp(-q*3.2)+.6*np.exp(-q*20))
def popper():                                                 # 폭죽: 펑 + 종이 바스락
    x=np.zeros(int(1.1*R));q=T(.3);b=band(.3,200,6000)*np.exp(-q*30)*1.2+thud(130,.3)[:len(q)];x[:len(b)]+=b
    for _ in range(46):
        t=.06+rng.random()**1.7*.9;h=band(.02,3000,9000)*np.exp(-T(.02)*230);s=int(t*R);h=h[:max(0,len(x)-s)];x[s:s+len(h)]+=h*.32*(1-t)
    return x
def paper(d=.3):n=int(d*R);k=np.arange(n)/n;g=.45+.55*np.abs(np.sin(2*np.pi*(15*k+6*k*k)));return band(d,1500,8000)*np.sin(np.pi*k)**.8*g
def shutter():x=np.zeros(int(.2*R));a=click(.8);x[:len(a)]+=a;s=int(.075*R);b=click(1.15);x[s:s+len(b)]+=b*.8;return x
def typing(d,n):
    x=np.zeros(int((d+.1)*R));ts=np.sort(np.linspace(0,d,n)+rng.uniform(-.018,.018,n)).clip(0)
    for t in ts:c=click(rng.uniform(.75,1.2))*rng.uniform(.6,1);s=int(t*R);x[s:s+len(c)]+=c
    return x
def render(C,cue,l,END):
    n=int(END*R)+1;o=np.zeros((n,2))
    def put(t,x,v,pan=0):
        s=int(max(0,t)*R);x=x[:max(0,n-s)];v=v/ max(1e-9,np.abs(x).max()) if len(x) else 0
        if len(x):o[s:s+len(x),0]+=x*v*np.sqrt(1-pan);o[s:s+len(x),1]+=x*v*np.sqrt(1+pan)
    def shimmer(t,v,k=9,sp=.045):                             # 반짝반짝
        for i in range(k):put(t+i*sp+rng.uniform(0,.012),ting(rng.uniform(2600,5200),.5),v*(1-.05*i),rng.uniform(-.7,.7))
    def crowd(t,d,v,k):                                       # 여러 사람 박수
        for _ in range(k):u=rng.random();put(t+u*d,clap(),v*rng.uniform(.4,1)*(1-.6*u),rng.uniform(-.8,.8))
    # [1] 실루엣: 물음표가 띠용, 북소리가 점점 빨라지고 공기가 차오름
    put(.04,glide([330,520,430,640],.42,.03,9),.20,.1)
    t=.55
    while t<C[1]-.06:k=t/C[1];put(t,thud(105+45*k,.12),.10+.32*k*k,.35*np.sin(t*22));t+=.15-.10*k
    r=whoosh(1.15,True,200,8000);m=len(r);r=band(1.15,500,7000)*np.linspace(0,1,m)**2.6;put(C[1]-1.17,r,.34);put(C[1]-1.0,glide([220,320,900],.96,.02,12,.15)*np.linspace(0,1,int(.96*R))**1.5,.13)
    # [2] 공개: 펑! 심벌, 반짝이, 착지
    put(C[1],popper(),.62,-.55);put(C[1]+.07,popper(),.52,.55);put(C[1],crash(),.30);put(C[1],thud(80,.35),.5)
    shimmer(C[1]+.22,.10,10);put(C[1]+.55,thud(110,.2),.30);put(l[1]['at']+.93,whoosh(.26),.14,-.4);put(l[1]['at']+1.25,whoosh(.26,False),.12,-.4)
    # 장면 넘김: 매번 방향과 밝기가 다른 바람
    for i,c in enumerate(sorted(set(C[2:6]))):put(c-.24,whoosh(.48,i%2==0,250+90*i,4200+1100*i),.40,(-.3,.3)[i%2]);put(c+.1,thud(120,.12),.14)
    # [3] 안경 반짝 / 머리 띠용 / 조끼 폭신 / 찰칵찰칵
    q=cue['3'];put(q[0]+.02,ting(3100,.9),.20,.2);put(q[0]+.1,ting(4150,.7),.13,.35)
    put(q[1]-.14,whoosh(.32),.24);put(q[1]+.10,boing(),.32)
    put(q[2]-.14,whoosh(.32,False),.24);put(q[2]+.14,thud(150,.2),.24);put(q[2]+.14,band(.22,400,2200)*np.exp(-T(.22)*16),.16)
    put(q[3]-.16,whoosh(.36,True,300,7000),.26);put(q[3]+.14,shutter(),.34,-.3);put(q[3]+.48,shutter(),.34,.3)
    # [4] 표정마다 다른 소리
    q=cue['4']
    if q:
        for i,x in enumerate(q[:4]):put(x-.06,pop(430+70*i),.26,(-.4,.4)[i%2])
        put(q[0]+.05,glide([700,1250],.13),.17,-.4);put(q[0]+.20,glide([850,1500],.15),.17,-.4)
        put(q[1]+.06,glide([560,500,330],.55,.025,6),.18,.4);put(q[1]+.62,glide([900,1500],.07),.13,.4)   # 시무룩, 눈물 똑
        put(q[2]+.06,wood(820),.22,-.4);put(q[2]+.21,wood(640),.22,-.4);put(q[2]+.36,wood(500),.20,-.4)
        for k in(0,1):put(q[3]+.08+.17*k,wood(430)+0,.24,.4)                                      # 똑똑
        put(q[3]+.42,glide([520,820],.16),.15,.4)
        put(q[4]+.05,thud(150,.14),.28);put(q[4]+.21,thud(125,.16),.24)                            # 두근두근
        put(q[4],whoosh(.3),.2);put(q[4]+.14,crash(.8),.10);crowd(q[4]+.1,1.0,.17,22)
    # [5] 앱: 타닥타닥 → 띠링 → 띵 / 게시판: 압정 톡톡톡 / 꾸러미: 상자 쿵, 종이 팔랑 / 모두 모여 반짝
    q=cue['5'];put(q[0]+.02,typing(.95,13),.27);put(q[0]+.10,pop(480),.20,-.5);put(q[0]+.40,ting(1760,.35),.15,.5);put(q[0]+.49,ting(2349,.6),.17,.5);put(q[0]+.72,ting(2960,1.0),.22,-.2)
    for i in range(3):put(q[1]+.10+.27*i,thud(210+30*i,.1),.30,(i-1)*.5);put(q[1]+.10+.27*i,paper(.12),.13,(i-1)*.5)
    put(q[1]+.95,glide([500,900],.12),.10,.4)
    put(q[2]-.02,thud(88,.3),.42);put(q[2]+.05,band(.14,500,2500)*np.exp(-T(.14)*22),.20)
    for i in range(4):put(q[2]+.08+.17*i,paper(.30),.24,(-.6,.6)[i%2]);put(q[2]+.10+.17*i,glide([500+90*i,980+140*i],.12),.11,(-.6,.6)[i%2])
    put(q[3]-.12,whoosh(.4),.24);put(q[3]+.10,pop(560),.24,-.5);put(q[3]+.27,pop(700),.24,.5);shimmer(q[3]+.45,.09,8,.06)
    # [6] 손 흔들기 → 폭죽과 박수 → 계정 이름 톡
    a=l[5];e=a['at']+a['dur']+.1
    for i in range(2):put(C[5]+.3+.5*i,whoosh(.24,i%2==0),.11,(-.5,.5)[i%2])
    put(e,popper(),.55,-.55);put(e+.09,popper(),.48,.55);put(e,crash(1.5),.20);put(e+.38,pop(620,.1),.30);shimmer(e+.5,.09,9,.07);crowd(e+.1,1.5,.20,48)
    for i in(0,1):put(e+(i+1)/1.8,thud(110,.18),.24)
    return o
