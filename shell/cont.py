import sys
from PIL import Image
d,o,*n=sys.argv[1:]
ims=[Image.open(f'{d}/{x}.png').convert('RGB') for x in n]; w=1000; h=int(w*ims[0].height/ims[0].width)
s=Image.new('RGB',(w*2,h*((len(ims)+1)//2)))
for i,m in enumerate(ims): s.paste(m.resize((w,h)),((i%2)*w,(i//2)*h))
s.save(o)
