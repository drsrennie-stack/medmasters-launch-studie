from PIL import Image, ImageDraw, ImageFont
W=1080; CH=(27,27,29); CREAM=(245,241,232); GOLD=(216,184,120)
def F(size,w):
    f=ImageFont.truetype('/tmp/v2/fonts/pj.ttf',size); f.set_variation_by_axes([w]); return f
def ease(x): x=max(0,min(1,x)); return x*x*(3-2*x)
def head(im,l1,l2,t):
    d=ImageDraw.Draw(im); d.rectangle((0,240,W,592),fill=CH)
    a=ease(t/0.45)
    if a<=0: return
    s=86
    while s>50 and max(d.textlength(l1,font=F(s,800)), d.textlength(l2 or '',font=F(s,300)))>W-90: s-=2
    lay=Image.new('RGBA',(W,340),(0,0,0,0)); ld=ImageDraw.Draw(lay)
    ld.text((W/2,70),l1,font=F(s,800),fill=CREAM+(int(255*a),),anchor='mm')
    if l2: ld.text((W/2,70+s*1.22),l2,font=F(s,300),fill=GOLD+(int(255*a),),anchor='mm')
    im.paste(lay,(0,250+int(20*(1-a))),lay)
segs=[('a',0,75,None),('a',90,198,('Answer questions.','Stockpile ammo.')),('a',240,294,None),('b',318,426,None),
      ('a',520,610,('Every answer','explained.')),('card',0,105,('Play solo or multiplayer.','Or as a class on the projector.')),('a',622,740,None)]
n=0
for src,s0,s1,h in segs:
    for i in range(s1-s0):
        if src=='card': im=Image.open('a/%04d.jpg'%(40+i*0)).convert('RGB')
        else: im=Image.open('%s/%04d.jpg'%(src,s0+i)).convert('RGB')
        if h: head(im,h[0],h[1],i/30)
        im.save('out/%05d.jpg'%n,quality=92); n+=1
print(n,n/30)
