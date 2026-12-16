import base64
F=open('/tmp/v5/fonts_inline.css').read()
def img(n): return 'data:image/jpeg;base64,'+base64.b64encode(open(f'/tmp/v5/img/{n}.jpg','rb').read()).decode()
I={n:img(n) for n in ['active-lens','retire-us','genfeed','fairo','cryptobiz']}
P=[('active-lens','Active Lens','AI meeting assistant: transcripts, summaries and follow-up tasks.','AI · SaaS'),
   ('genfeed','genFEED','Platform where AI video creators show their work and get discovered.','AI · Creators'),
   ('fairo','Fairo','Invoicing, bookkeeping and reporting app from Raiffeisen Bank.','Fintech · Mobile'),
   ('retire-us','RetireUS','Financial tracking, advisor support and insights for the US market.','Fintech · Web'),
   ('cryptobiz','CryptoBiz','Crypto news, coin prices and market trends in one feed.','Web3 · Web & mobile')]
EXP=[('Product Designer at genFEED','2026 – Present'),('Product Designer at Qream','2020 – 2026'),('UX/UI Designer at Vintage','2018 – 2020'),('UX/UI Designer at Web-Mosaica','2017 – 2018')]
NOISE="data:image/svg+xml;base64,"+base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .28 0 0 0 0 .2 0 0 0 .09 0"/></filter><rect width="240" height="240" filter="url(#n)"/></svg>').decode()

def tileA(p,big=False):
    k,t,d,tag=p
    play = '<div class="chip glass"><span class="pdot"></span>Preview playing</div>' if big else ''
    return f'''<article class="tile{' big' if big else ''}"><div class="shot" style="background-image:url({I[k]})">{play}</div>
    <div class="cap"><div><h3>{t}</h3><p>{d}</p></div><span class="tag">{tag}</span></div></article>'''

A=f'''<section class="frame A" data-name="A. Темна галерея — головна">
<header class="top"><div class="me"><b>Denys Turynskyi</b><span>Product Designer</span></div>
<nav class="glass pill"><a class="on">Work</a><a>About</a><a class="hi">Say hi</a></nav>
<div class="clock"><span class="live"></span>Zagreb · 19:58</div></header>
<div class="hero"><p class="greet">Good evening.</p>
<h1>I design digital products, lately <em>AI&#8209;native</em> ones that think, talk and act.</h1>
<p class="lede">Ukrainian product designer based in Croatia. 9 years across fintech, Web3, SaaS and healthcare, from early ideas to shipped products.</p></div>
<div class="grid">{tileA(P[0],True)}{tileA(P[1])}{tileA(P[2])}{tileA(P[3])}{tileA(P[4])}</div>
<div class="exp"><h2>Experience</h2><ul>{''.join(f'<li><span>{a}</span><span>{b}</span></li>' for a,b in EXP)}</ul></div>
<footer><h2 class="say">Say hi</h2><div class="links"><span>Email</span><span>LinkedIn</span><span>Dribbble</span><span>Behance</span><span>Instagram</span></div></footer>
</section>'''

pos=[(20,50,-3,520),(585,10,2.5,450),(1005,90,-1.5,300),(170,450,1.8,480),(720,430,-2.5,500)]
def printB(i,p):
    k,t,d,tag=p; x,y,r,w=pos[i]
    stamp='<div class="stamp">Read</div>' if i==0 else ''
    return f'''<figure class="print" style="left:{x}px;top:{y}px;width:{w}px;transform:rotate({r}deg)"><i class="tape"></i>
    <div class="ph" style="background-image:url({I[k]})"></div><figcaption><b>{t}</b><span>{tag}</span></figcaption>{stamp}</figure>'''

B=f'''<section class="frame B" data-name="Б. Теплий стіл — головна">
<header class="top"><div class="me"><b>Denys Turynskyi</b><span>Product Designer</span></div>
<div class="right"><div class="pass"><span>Case passport</span><i class="s on"></i><i class="s"></i><i class="s"></i><i class="s"></i><i class="s"></i><b>1/5</b></div>
<a class="hibtn">Say hi</a></div></header>
<div class="hero"><h1>Good evening. I’m Denys, a product designer from Ukraine, living in Croatia.</h1>
<p class="lede">For 9 years I’ve designed fintech, Web3, SaaS and healthcare products. These days I’m most curious about AI-native products and agent experiences.</p></div>
<div class="desk"><p class="hint">Pick up a print to open the case. Each case you read gets a stamp in your passport, top right.</p>
{''.join(printB(i,p) for i,p in enumerate(P))}</div>
<div class="cards"><div class="card"><h2>Experience</h2><ul>{''.join(f'<li><span>{a}</span><span>{b}</span></li>' for a,b in EXP)}</ul></div>
<div class="card note"><h2>Say hi</h2><p>Open to product design roles and interesting AI products.</p><div class="links"><span>Email</span><span>LinkedIn</span><span>Dribbble</span><span>Behance</span></div></div></div>
</section>'''

S='''<section class="frame S" data-name="Взаємодії — специфікація"><h1>Як це поводиться</h1>
<div class="cols"><div><h2>А. Темна галерея</h2><ul>
<li><b>Плитка кейсу.</b> Наведення: тихе відео-превʼю стартує через 150 мс, плитка +1%, чип «Preview playing». Без наведення — статичний кадр.</li>
<li><b>Скляна навігація.</b> Пілюля висить над контентом, фон розмивається. Активний пункт підсвічений, «Say hi» відкриває поточний попап.</li>
<li><b>Персоналізація.</b> Привітання за місцевим часом відвідувача (ранок / день / вечір). Справа — твій час у Загребі.</li>
<li><b>Гра.</b> Мінімальна: кейси, які вже переглянуто, отримують тонку позначку.</li></ul></div>
<div><h2>Б. Теплий стіл</h2><ul>
<li><b>Принти.</b> Їх можна потягати (пружина, тінь росте під час drag). Клік — розгорнути кейс. Кнопки-альтернативи для клавіатури й телефону.</li>
<li><b>Паспорт кейсів.</b> За кожен прочитаний кейс — штамп «Read» на принті і крапка в паспорті. 5/5 — маленький сюрприз (напр. кіт з поточного сайту). Зберігається в браузері.</li>
<li><b>Спалах.</b> Жорстка тінь від «спалаху» зміщується за курсором — фізичне відчуття без 3D.</li>
<li><b>Читабельність.</b> Стіл — тільки на головній. Сторінки кейсів спокійні, з тією ж типографікою.</li></ul></div></div>
<p class="foot">Обидва: prefers-reduced-motion вимикає відео й пружини; на телефоні стіл стає вертикальною стрічкою.</p></section>'''

css=F+'''
*{box-sizing:border-box;margin:0;padding:0}body{background:#777;padding:40px;display:flex;gap:80px;align-items:flex-start}
.frame{flex-shrink:0;width:1440px;position:relative;overflow:hidden}
/* A */
.A{background:radial-gradient(900px 520px at 50% -80px,rgba(233,217,184,.10),transparent 70%),url(NOISE),#0B0B0C;color:#F2F0EB;font:400 17px/1.55 Geist,sans-serif;padding:28px 56px 72px}
.A .top{display:flex;align-items:center;justify-content:space-between;height:56px}
.me{display:flex;flex-direction:column;font-size:15px;line-height:1.35}.me span{color:#8E8B85}.B .me span{color:#6E665B}
.glass{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(18px);box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
.pill{display:flex;gap:4px;padding:5px;border-radius:999px;font-size:15px}.pill a{padding:8px 16px;border-radius:999px;color:#C9C6BF}.pill a.on{background:rgba(255,255,255,.12);color:#fff}.pill a.hi{color:#fff}
.clock{font:400 13px/1 "Geist Mono",monospace;color:#8E8B85;display:flex;align-items:center;gap:8px}.live{width:7px;height:7px;border-radius:50%;background:#59D38C;box-shadow:0 0 10px #59D38C}
.A .hero{padding:120px 0 96px;max-width:1040px}.greet{color:#8E8B85;font-size:18px;margin-bottom:18px}
.A h1{font:400 84px/1.02 "Instrument Serif",serif;letter-spacing:-.01em}.A h1 em{font-style:italic;color:#E9D9B8}
.A .lede{margin-top:28px;font-size:19px;color:#A9A6A0;max-width:620px}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:28px 24px}.tile{grid-column:span 2}.tile.big{grid-column:span 4}.tile:nth-child(2){grid-column:span 2}
.tile:nth-child(3),.tile:nth-child(4),.tile:nth-child(5){grid-column:span 2}
.shot{height:410px;border-radius:22px;background-size:cover;background-position:center;position:relative;border:1px solid rgba(255,255,255,.06)}
.tile:nth-child(n+3) .shot{height:300px}
.chip{position:absolute;left:18px;bottom:18px;border-radius:999px;padding:8px 14px 8px 12px;font-size:13px;display:flex;gap:8px;align-items:center;color:#fff}.pdot{width:8px;height:8px;border-radius:50%;background:#fff}
.cap{display:flex;justify-content:space-between;gap:16px;padding:16px 4px 0}.cap h3{font:500 17px/1.3 Geist}.cap p{color:#8E8B85;font-size:15px;line-height:1.45;max-width:420px}
.tag{font:400 12px/1 "Geist Mono";color:#8E8B85;border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:7px 10px;white-space:nowrap;height:fit-content}
.exp{margin-top:120px;display:grid;grid-template-columns:1fr 2fr;gap:24px}.exp h2,.A footer h2{font:400 40px/1.1 "Instrument Serif"}
.exp li{list-style:none;display:flex;justify-content:space-between;padding:18px 0;border-top:1px solid rgba(255,255,255,.1)}.exp li span:last-child{color:#8E8B85;font-family:"Geist Mono";font-size:14px}
.A footer{margin-top:110px;display:flex;justify-content:space-between;align-items:flex-end}.A .say{font-size:160px;line-height:.9;font-style:italic}
.links{display:flex;gap:22px;font-size:15px;color:#C9C6BF}
/* B */
.B{background:#ECE5D8 url(NOISE);color:#1D1A16;font:400 17px/1.55 Geist,sans-serif;padding:28px 56px 72px}
.B .top{display:flex;justify-content:space-between;align-items:center;height:56px}.B .me b{font:400 17px/1.3 "Libre Baskerville",serif}
.right{display:flex;gap:16px;align-items:center}
.pass{display:flex;align-items:center;gap:7px;font-size:14px;background:#F6F1E8;border:1px solid #D8CFBF;border-radius:999px;padding:9px 14px}.pass span{margin-right:6px;color:#6E665B}.pass b{font:500 13px "Geist Mono";margin-left:6px}
.s{width:12px;height:12px;border-radius:50%;border:1.5px dashed #A99C87;display:block}.s.on{background:#E2462B;border:1.5px solid #E2462B}
.hibtn{background:#1D1A16;color:#F6F1E8;border-radius:999px;padding:10px 18px;font-size:15px;box-shadow:0 2px 0 #000}
.B .hero{padding:96px 0 40px;max-width:1080px}.B h1{font:400 64px/1.12 "Libre Baskerville",serif;letter-spacing:-.02em}
.B .lede{margin-top:24px;font-size:19px;color:#5A5349;max-width:640px}
.desk{position:relative;height:850px;margin-top:56px}.hint{position:absolute;left:0;top:-40px;font-size:14px;color:#6E665B}
.print{position:absolute;background:#FBF8F2;padding:12px 12px 0;box-shadow:16px 22px 0 rgba(45,30,15,.26),0 1px 2px rgba(0,0,0,.2)}
.ph{width:100%;aspect-ratio:1.6;background-size:cover;background-position:center}
.print figcaption{display:flex;justify-content:space-between;align-items:baseline;padding:12px 4px 14px;font-size:14px}.print b{font:400 16px "Libre Baskerville"}.print figcaption span{color:#6E665B;font:400 12px "Geist Mono"}
.tape{position:absolute;top:-14px;left:50%;width:110px;height:28px;margin-left:-55px;background:rgba(230,220,195,.75);transform:rotate(-3deg);box-shadow:0 1px 1px rgba(0,0,0,.08)}
.stamp{position:absolute;right:26px;top:30px;width:96px;height:96px;border-radius:50%;border:3px solid #E2462B;color:#E2462B;display:flex;align-items:center;justify-content:center;font:600 22px "Geist";transform:rotate(-14deg);background:rgba(251,248,242,.6)}
.cards{display:grid;grid-template-columns:2fr 1fr;gap:28px;margin-top:40px}.card{background:#F6F1E8;border:1px solid #DCD2C1;border-radius:6px;padding:32px 36px;box-shadow:10px 12px 0 rgba(45,30,15,.12)}
.card h2{font:400 32px/1.2 "Libre Baskerville";margin-bottom:16px}.card li{list-style:none;display:flex;justify-content:space-between;padding:14px 0;border-top:1px dashed #CFC4B1}.card li span:last-child{color:#6E665B;font:400 14px "Geist Mono"}
.note{background:#E2462B;color:#FFF6EE;border-color:#C93A20;transform:rotate(1.5deg)}.note p{margin-bottom:28px}.note .links{color:#FFE3D6;flex-wrap:wrap;gap:12px 20px}
/* Spec */
.S{width:1200px;background:#F7F5F0;color:#1F1F1F;font:400 18px/1.55 Geist;padding:64px}.S h1{font:400 48px "Instrument Serif";margin-bottom:32px}.S .cols{display:grid;grid-template-columns:1fr 1fr;gap:48px}.S h2{font:600 20px Geist;margin-bottom:12px}.S li{margin:0 0 14px 18px}.S .foot{margin-top:24px;color:#525252}
'''.replace('NOISE',NOISE)
html=f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{A}{B}{S}</body></html>'
open('/tmp/v5/build/v5.html','w').write(html);print(len(html))
