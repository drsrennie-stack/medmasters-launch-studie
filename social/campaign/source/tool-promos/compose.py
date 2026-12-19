import json, os, sys, math
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1080, 1920, 30
F = '/tmp/vs/frames/'
OUT = '/tmp/vs/out/'
os.makedirs(OUT, exist_ok=True)
CH = (27, 27, 29); CREAM = (245, 241, 232); GOLD = (216, 184, 120); SOFT = (207, 207, 211); OX = (173, 77, 63)
fx = '/tmp/vs/fonts/'
XB = lambda s: ImageFont.truetype(fx + 'f3.ttf', s)
LT = lambda s: ImageFont.truetype(fx + 'f2.ttf', s)
BD = lambda s: ImageFont.truetype(fx + 'f4.ttf', s)
CG = lambda s: ImageFont.truetype(fx + 'f1.ttf', s)

def ease(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)

def spaced(d, xy, text, font, fill, track, anchor_center=True):
    widths = [d.textlength(c, font=font) for c in text]
    total = sum(widths) + track * (len(text) - 1)
    x = xy[0] - total / 2 if anchor_center else xy[0]
    for c, w in zip(text, widths):
        d.text((x, xy[1]), c, font=font, fill=fill); x += w + track

def base():
    im = Image.new('RGB', (W, H), CH); d = ImageDraw.Draw(im)
    spaced(d, (W / 2, 96), 'LAUNCH STUDIO', CG(44), CREAM, 14)
    spaced(d, (W / 2, 160), 'BY MEDMASTERS', BD(20), GOLD, 7)
    return im

# headline: two lines, bold cream + thin gold, fades/slides in
def headline(im, l1, l2, t):
    a = ease(t / 0.45)
    if a <= 0: return
    layer = Image.new('RGBA', (W, 330), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    f1, f2 = XB(86), LT(86)
    d.text((W / 2, 70), l1, font=f1, fill=CREAM + (int(255 * a),), anchor='mm')
    if l2: d.text((W / 2, 175), l2, font=f2, fill=GOLD + (int(255 * a),), anchor='mm')
    im.paste(layer, (0, 250 + int(20 * (1 - a))), layer)

MEDIA_Y, MEDIA_H = 600, 960
def media(im, src, zoom=1.0, fit='cover', box_h=MEDIA_H):
    sw, sh = src.size
    if fit == 'cover':
        s = max(W / sw, box_h / sh) * zoom
    else:
        s = min(W * 0.86 / sw, box_h / sh) * zoom
    r = src.resize((max(1, int(sw * s)), max(1, int(sh * s))), Image.LANCZOS)
    if fit == 'cover':
        x0 = (r.width - W) // 2; y0 = (r.height - box_h) // 2
        r = r.crop((x0, y0, x0 + W, y0 + box_h)); im.paste(r, (0, MEDIA_Y))
    else:
        im.paste(r, ((W - r.width) // 2, MEDIA_Y + (box_h - r.height) // 2))

def caption(im, text):
    d = ImageDraw.Draw(im)
    d.text((W / 2, 1650), text, font=LT(34), fill=SOFT, anchor='mm')

CAP = 'Vital Strike, a review game built for a physiology class'
img = lambda n: Image.open(F + n).convert('RGB')
start = img('start.png').crop((60, 20, 1220, 700))
q = img('q.png').crop((852, 96, 1272, 650))
qh = img('q_hover.png').crop((852, 96, 1272, 650)) if os.path.exists(F + 'q_hover_crop') else q
qr = img('q_right.png').crop((852, 96, 1272, 800))

def seq(name):
    L = json.load(open(F + name + '.json'))
    return [(r, n) for n, r in L]
hit = seq('hit'); sink = seq('sink') if os.path.exists(F + 'sink.json') else hit
def at(L, r):
    best = min(L, key=lambda x: abs(x[0] - r)); return best[1]

hit_len = hit[-1][0]; sink_len = sink[-1][0]
SINK_FROM = 4.6
segs = [
    ('hook', 3.0), ('q', 3.6), ('hit', hit_len), ('sink', sink_len - SINK_FROM), ('why', 3.4), ('end', 4.2)
]
frame = 0; cache = {}
for name, dur in segs:
    n = int(round(dur * FPS))
    for i in range(n):
        t = i / FPS; im = base()
        if name == 'hook':
            media(im, start, zoom=1.0 + 0.06 * t / dur, fit='contain')
            headline(im, 'Review day.', 'Make it a battle.', t); caption(im, CAP)
        elif name == 'q':
            src = q if t < 1.6 else qr
            media(im, src, zoom=1.0, fit='contain')
            headline(im, 'Answer right.', 'Earn a shot.', t); caption(im, CAP)
        elif name == 'hit':
            fn = at(hit, t); s = cache.get(fn) or img(fn); cache = {fn: s}
            media(im, s, fit='cover', box_h=860)
            headline(im, 'Then fire.', None, t); caption(im, CAP)
        elif name == 'sink':
            fn = at(sink, SINK_FROM + t); s = cache.get(fn) or img(fn); cache = {fn: s}
            media(im, s, fit='cover', box_h=860)
            headline(im, 'Sink the fleet.', None, t); caption(im, CAP)
        elif name == 'why':
            media(im, qr, zoom=1.0 + 0.04 * t / dur, fit='contain')
            headline(im, 'Every answer', 'explained.', t); caption(im, 'Why the right answer is right, and why each wrong one is wrong')
        elif name == 'end':
            im = Image.new('RGB', (W, H), CH); d = ImageDraw.Draw(im)
            a = ease(t / 0.6); col = lambda c: tuple(int(CH[k] + (c[k] - CH[k]) * a) for k in range(3))
            d.text((W / 2, 640), 'Have a tool idea?', font=XB(84), fill=col(CREAM), anchor='mm')
            d.text((W / 2, 745), 'We build it.', font=LT(84), fill=col(GOLD), anchor='mm')
            d.text((W / 2, 900), 'Custom tools for classrooms,', font=LT(40), fill=col(SOFT), anchor='mm')
            d.text((W / 2, 956), 'clinics and small businesses.', font=LT(40), fill=col(SOFT), anchor='mm')
            d.rectangle((W / 2 - 60, 1085, W / 2 + 60, 1088), fill=col(GOLD))
            spaced(d, (W / 2, 1150), 'LAUNCH STUDIO', CG(60), col(CREAM), 18)
            spaced(d, (W / 2, 1238), 'BY MEDMASTERS', BD(24), col(GOLD), 8)
            d.text((W / 2, 1420), 'medmasterscollaborative.com', font=BD(38), fill=col(CREAM), anchor='mm')
        im.save(f'{OUT}{frame:05d}.jpg', quality=92); frame += 1
print('frames', frame, frame / FPS)
