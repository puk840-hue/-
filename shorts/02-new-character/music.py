# 배경음악: 우쿨렐레 + 휘파람 + 글로켄 + 베이스 + 박수 (전부 직접 합성, 저작권 걱정 없음)
# 공개 순간(C[1])에 곡이 시작해 몇 마디 뒤 마지막 장면(C[5])에 딱 닿도록 빠르기를 정함
import numpy as np
R=44100;rng=np.random.default_rng(4);hz=lambda k:440*2**((k-69)/12)
def pluck(k,d,bright=.5,damp=.996):                          # 줄 튕기는 소리
    f=hz(k);P=int(R/f);n=int(d*R*1.02)+P*2;y=np.zeros(n+P+1);x=rng.uniform(-1,1,P+1)
    for _ in range(int((1-bright)*6)):x=.5*(x+np.roll(x,1))
    y[:P+1]=x-x.mean();i=P+1
    while i<n:y[i:i+P]=damp*.5*(y[i-P:i]+y[i-P-1:i-1])[:len(y[i:i+P])];i+=P
    r=f*(P+.5)/R;m=int(d*R);z=np.interp(np.arange(m)*r,np.arange(len(y)),y)
    return z*np.minimum(1,(m-np.arange(m))/800)/(np.abs(z).max()+1e-9)
def tone(k,d,parts,decay,att=.003):
    q=np.arange(int(d*R))/R;return sum(a*np.exp(-q*decay*(1+.6*i))*np.sin(2*np.pi*hz(k)*m*q) for i,(m,a) in enumerate(parts))*np.minimum(1,q/att)*np.minimum(1,(d-q)/.01)
def whistle(k,d,prev=None):
    q=np.arange(int(d*R))/R;f=hz(k)*np.ones_like(q)
    if prev:f=hz(prev)+(hz(k)-hz(prev))*np.minimum(1,q/.05)
    f=f*(1+.007*np.minimum(1,q/.25)*np.sin(2*np.pi*5.6*q));br=np.convolve(rng.normal(0,1,len(q)),np.ones(6)/6,'same')
    return (np.sin(2*np.pi*np.cumsum(f)/R)+.06*np.sin(4*np.pi*np.cumsum(f)/R)+.035*br)*np.minimum(1,q/.03)*np.minimum(1,(d-q)/.05)
def hiss(d,decay,hp=True):
    x=rng.normal(0,1,int(d*R));x=np.diff(x,prepend=0) if hp else np.convolve(x,np.ones(5)/5,'same')-np.convolve(x,np.ones(40)/40,'same');return x*np.exp(-np.arange(len(x))/R*decay)
def kick():
    q=np.arange(int(.2*R))/R;return np.sin(2*np.pi*(52*q+70*(1-np.exp(-q*32))/32))*np.exp(-q*17)
def clap():
    x=np.zeros(int(.22*R))
    for t,v in((0,.6),(.011,.7),(.024,1)):
        h=hiss(.19,34,False);s=int(t*R);x[s:s+len(h)]+=v*h[:len(x)-s]
    return x
UKE={'C':(67,60,64,72),'G':(67,62,67,71),'Am':(69,60,64,69),'F':(69,60,65,69)};ROOT={'C':48,'G':43,'Am':45,'F':41}
def render(C,e,END):
    n=int(END*R)+1;out=np.zeros((n,2));bars=max(8,round((C[5]-C[1])*128/240));beat=(C[5]-C[1])/bars/4   # 분당 128박에 가까운 마디 수
    def put(t,x,v,pan=0):
        s=int(t*R)
        if s<0 or s>=n:return
        x=x[:n-s];out[s:s+len(x),0]+=x*v*np.sqrt((1-pan)/2)*1.41;out[s:s+len(x),1]+=x*v*np.sqrt((1+pan)/2)*1.41
    def strum(t,ch,v,up=False,d=.5):
        for j,k in enumerate(UKE[ch][::-1] if up else UKE[ch]):put(t+j*.011,pluck(k,d,.55),v*(.8 if up else 1),-.3)
    # 도입: 살금살금 걷는 소리
    t0=C[1]-6*beat
    for i,k in enumerate((45,52,51,50,49,48)):
        put(t0+i*beat,pluck(k,.35,.2,.985),.34);put(t0+(i+.5)*beat,pluck(k+24,.16,.3,.97),.13,.3)
    for i in range(12):put(t0+i*beat/2,hiss(.05,70),.05,.4)
    # 본편
    MEL=[[(0,79,.5),(.5,76,.5),(1,79,1),(2.5,81,.5),(3,79,1)],[(0,74,.5),(.5,76,.5),(1,79,1.5),(3,74,.5),(3.5,76,.5)],[(0,76,.5),(.5,72,.5),(1,76,1),(2.5,79,.5),(3,81,1)],[(0,81,1),(1,79,.5),(1.5,77,.5),(2,81,1.5)],
         [(0,84,.5),(.5,79,.5),(1,84,1),(2.5,83,.5),(3,81,1)],[(0,79,.5),(.5,74,.5),(1,79,1.5),(3,81,.5),(3.5,83,.5)],[(0,84,1),(1,81,.5),(1.5,79,.5),(2,76,1),(3,81,1)],[(0,81,.5),(.5,84,.5),(1,81,1),(2.5,79,.5),(3,77,1)],[(0,79,.5),(.5,81,.5),(1,83,1),(2,86,1),(3,83,1)]]
    prev=None
    CH=('C','G','Am','F','C','G','Am','F','G');order=(list(range(8))+{0:[],1:[8],2:[7,8],3:[0,7,8],4:[0,1,7,8]}.get(bars-8,[0,1,2,3]*9))[:bars]
    for b,m in enumerate(order):
        ch=CH[m]
        T=C[1]+b*4*beat;r=ROOT[ch]
        for p,up,v in((0,0,.15),(1,0,.12),(1.55,1,.10),(2.55,1,.11),(3,0,.13),(3.55,1,.09)):strum(T+p*beat,ch,v,up)
        for p,k in((0,r),(1.5,r+7),(2,r+12 if r<46 else r),(3.5,r+7)):put(T+p*beat,tone(k,.42,((1,1),(2,.45),(3,.15)),6),.30)
        for p in(0,2,2.5):put(T+p*beat,kick(),.42)
        for p in(1,3):put(T+p*beat,clap(),.20,.12)
        for i in range(8):put(T+i*beat/2+(.05*beat if i%2 else 0),hiss(.06,60),.05 if i%2 else .028,.45)
        for p,k,d in MEL[m]:
            if b%4<2 or b>bars-3:put(T+p*beat,whistle(k,d*beat*.92,prev),.105,.1)
            else:put(T+p*beat,tone(k+12,.9,((1,1),(2.76,.35),(5.4,.12)),5),.12,.25)
            prev=k
        if b>3:
            for p in(0,2):put(T+p*beat,tone(UKE[ch][3]+12,.8,((1,1),(2.76,.3)),5),.06,-.45)
    # 마지막 장면: 잦아들었다가 이름이 나올 때 마무리
    q=(e-C[5])/3
    strum(C[5],'F',.13);put(C[5],tone(41,.6,((1,1),(2,.4)),4),.28);put(C[5],kick(),.4)
    strum(C[5]+q,'G',.13);put(C[5]+q,tone(43,.6,((1,1),(2,.4)),4),.28)
    for i in range(4):put(C[5]+2*q+i*q/4,clap(),.08+.04*i)
    strum(e,'C',.2,d=1.6);put(e,tone(36,1.4,((1,1),(2,.5),(3,.2)),2.2),.34);put(e,kick(),.5);put(e,clap(),.2)
    for i,k in enumerate((79,81,84)):put(e+(0,.5,1)[i]*beat,whistle(k,(.45,.45,1.3)[i]*beat,None if i==0 else (79,81)[i-1]),.11,.1)
    put(e+3*beat,clap(),.18,.1);strum(e+3*beat,'C',.16,d=.7);put(e+3*beat,tone(48,.4,((1,1),(2,.4)),6),.28)
    # 작은 방 울림
    wet=np.zeros_like(out)
    for d,g in((.023,.22),(.037,.18),(.053,.14),(.079,.10),(.113,.06)):s=int(d*R);wet[s:]+=g*out[:-s][:,::-1]
    return out+wet
