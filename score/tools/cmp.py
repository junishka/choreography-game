import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from m import *
v=get(P+'design/gemini-music/sketch/laying-out-sketch-v2.mp3');X=get(sys.argv[1]);J=json.load(open(sys.argv[1][:-3]+'json'));T0=J[0]['grid']
def F(x):
    q=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/sr);return ' '.join('%2.0f%%'%(100*q[(f>=a)&(f<b)].sum()/q.sum()) for a,b in((20,500),(500,1500),(1500,9000)))
def line(n,x,o):
    m=x.mean(1);r=[db(np.sqrt((m[int((o+i*8.8)*sr):int((o+i*8.8+8.8)*sr)]**2).mean())) for i in range(6)];h=[db(np.sqrt((m[int((o+i*.4)*sr):int((o+i*.4+.4)*sr)]**2).mean())) for i in range(132)]
    print(n,'bars rel. to bar 4:',' '.join('%+.1f'%(q-r[3]) for q in r),'| pulse %.2f'%ac(m[int(o*sr):int((o+52.8)*sr)])[.4],'| <500 500-1500 >1500:',F(m[int(o*sr):int((o+52.8)*sr)]),'| range 5-95 %.1f'%(np.percentile(h,95)-np.percentile(h,5)),'| rms %.1f peak %.2f'%(db(np.sqrt((m**2).mean())),abs(x).max()))
line('sketch',v,0);line('live  ',X,T0)
a=v.mean(1)[:int(52.8*sr)];b=X.mean(1)[int(T0*sr):][:len(a)]
def sp(x):
    n=4096;k=len(x)//1024-4;return np.array([np.abs(np.fft.rfft(x[i*1024:i*1024+n]*np.hanning(n)))[:900] for i in range(k)])
A,B=sp(a),sp(b);print('spectrogram correlation %.3f'%np.corrcoef(A.ravel(),B.ravel())[0,1])
n=1<<22;c=np.fft.irfft(np.fft.rfft(a,n)*np.conj(np.fft.rfft(b,n)));i=int(np.argmax(c[:4000])),int(np.argmax(c[-4000:]));print('offset ms',1000*(i[0] if c[i[0]]>c[-4000+i[1]] else i[1]-4000)/sr,'waveform corr %.2f'%(c.max()/np.sqrt((a**2).sum()*(b**2).sum())))
