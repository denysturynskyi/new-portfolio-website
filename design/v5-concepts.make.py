import base64,glob
F=open('/tmp/v5/fonts_inline.css').read()
b64=lambda p:'data:image/jpeg;base64,'+base64.b64encode(open(p,'rb').read()).decode()
I={n:b64(f'/tmp/v5/img/{n}.jpg') for n in ['active-lens','retire-us','genfeed','fairo','cryptobiz']}
FR=[b64(p) for p in sorted(glob.glob('/tmp/v5/frag/*.jpg'))]
def notes(n,title,core,memory,refs,risk):
    return f'''<aside><p class="num">Ідея {n}</p><h1>{title}</h1>
<h3>Суть</h3><p>{core}</p><h3>Точка спогаду</h3><p class="mem">{memory}</p><h3>Звідки</h3><p class="dim">{refs}</p><h3>Ризик</h3><p class="dim">{risk}</p></aside>'''
# 1 flashlight
s1=f'''<div class="sk s1"><div class="nav"><span>Denys Turynskyi</span><span class="dim">Turn the lights on ◐</span></div>
<div class="obj" style="left:120px;top:210px;background-image:url({I['active-lens']})"></div>
<div class="obj" style="left:600px;top:330px;width:380px;background-image:url({I['fairo']})"></div>
<div class="obj" style="left:330px;top:640px;width:420px;background-image:url({I['genfeed']})"></div>
<div class="dark"></div><div class="beam"></div>
<div class="label" style="left:150px;top:520px"><b>Active Lens</b><br>AI meeting assistant<br><span>Role · Product designer</span></div>
<div class="cursor" style="left:345px;top:370px"></div><p class="hand" style="left:560px;top:200px">← курсор = ліхтарик, роботи «сплять» у темряві</p></div>'''
# 2 reel
segs=['Active Lens','genFEED','Fairo','RetireUS','CryptoBiz']
s2=f'''<div class="sk s2"><div class="reel"></div><div class="nav"><span>Denys Turynskyi</span><span class="dim">Showreel 2026 · 0:20</span></div>
<div class="glass cta">Open genFEED case →</div>
<div class="tl">{''.join(f'<div class="seg{" on" if i==1 else ""}"><i></i><span>{s}</span></div>' for i,s in enumerate(segs))}<div class="head"></div></div>
<p class="hand" style="left:60px;top:740px">таймлайн шоуріла = навігація. Зупинився на главі → відкрив кейс</p></div>'''
# 3 archive
import random;random.seed(7)
tiles=''
x=0
cols=[[],[],[],[],[],[]]
for i,f in enumerate(FR*1):
    c=i%6; cols[c].append(f)
for c,col in enumerate(cols):
    y=-60+ (c%2)*70
    for f in col:
        tiles+=f'<img src="{f}" style="left:{c*178+12}px;top:{y}px;width:160px">'; y+=150
s3=f'''<div class="sk s3"><div class="canvas">{tiles}</div><div class="fade"></div>
<div class="nav"><span>Denys Turynskyi</span><span class="dim">9 years · 1 table</span></div>
<div class="glass chips"><span class="on">All</span><span>Final UI</span><span>Process</span><span>Research</span><span>Mobile</span></div>
<div class="glass zoom">−&nbsp;&nbsp;38%&nbsp;&nbsp;+</div>
<div class="focus" style="left:376px;top:390px"><img src="{FR[9]}"><p><b>Fairo · Research</b> → open case</p></div>
<p class="hand" style="left:600px;top:80px">тягни полотно, зумуй; кожен фрагмент веде в кейс</p></div>'''
# 4 agent
s4=f'''<div class="sk s4"><div class="nav"><span>Denys Turynskyi</span><span class="dim">AI-native product designer</span></div>
<div class="q glass">Show me your fintech work<span class="caret"></span></div>
<div class="sugg"><span>What do you do?</span><span>Hardest decision?</span><span>AI products</span><span>Say hi</span></div>
<p class="ans">Two fintech products: a finance app from Raiffeisen Bank and a US retirement platform.</p>
<div class="res"><div style="background-image:url({I['fairo']})"><span>Fairo</span></div><div style="background-image:url({I['retire-us']})"><span>RetireUS</span></div></div>
<p class="hand" style="left:640px;top:120px">портфоліо, з яким можна поговорити → відповідає роботами, не текстом</p></div>'''
C=[(s1,notes(1,'Ліхтарик у шоурумі','Сайт — темний шоурум уночі. Роботи стоять як предмети (як навушники iyO), а ти підсвічуєш їх курсором. Під світлом зʼявляється «етикетка»: що це і яка моя роль.','«Я ходив з ліхтариком по чиємусь портфоліо.» Жест, який ні з чим не сплутати.','iyO VAD Pro (продукт як скульптура), Othr (кіно-темрява), спалах з мудборду.','На телефоні нема курсора → світло йде за скролом. Потрібна кнопка «Turn the lights on» для тих, хто хоче просто читати.')),
(s2,notes(2,'Шоуріл як навігація','Головна = твій шоуріл на весь екран. Під ним таймлайн, поділений на глави-кейси. Скраб або пауза на главі відкриває кейс. Жодної сітки карток.','«Я гортав портфоліо як фільм.» 20 секунд — і вже бачиш усі роботи в русі.','Твій Showreel 2026, on.design і William Le (роботи грають самі).','Залежить від якості шоуріла; потрібні глави під кожен кейс. Для тих, хто не дивиться відео, — короткий список кейсів під плеєром.')),
(s3,notes(3,'9 років на одному столі','Не 5 гарних обкладинок, а весь процес: ресерч, флоу, UI, мобайл — сотні фрагментів на нескінченному темному полотні, як Cosmos Explore. Фільтри за типом, кожен фрагмент веде в кейс.','«Я побачив, скільки там роботи і як він думає.» Показує процес, а не тільки фінал.','Cosmos Explore, details.so/inspo, Othr (бібліотека образів).','Хаос, якщо не курувати. Потрібен чіткий шлях «коротко про мене + 5 кейсів» для рекрутера за 30 секунд.')),
(s4,notes(4,'Портфоліо, з яким говориш','Ти — дизайнер AI-native продуктів, тож і портфоліо — агент. Одна скляна стрічка запиту; відповідь — коротке речення і живі плитки робіт. Підказки замість меню.','«Я спитав портфоліо — і воно показало саме те, що мені треба.» Прямий доказ твоєї теми.','Raycast і Apple Liquid Glass (скло), Claude/Granola (людяний тон), твій фокус на AI-агентах.','Відповіді мають брати тільки з перевірених кейс-файлів (без вигадок). Потрібна звичайна навігація для тих, хто не хоче писати.'))]
css=F+'''*{box-sizing:border-box;margin:0;padding:0}body{background:#333;padding:40px;display:flex;flex-direction:column;gap:80px}
.frame{flex-shrink:0;width:1600px;height:1000px;background:#080808;display:flex;gap:40px;padding:30px;color:#EDEBE6;font:400 17px/1.5 Geist}
.sk{position:relative;width:1060px;height:940px;border-radius:18px;overflow:hidden;background:#050505;border:1px solid #1d1d1d;flex-shrink:0}
aside{width:440px;padding:24px 8px}.num{font:400 13px "Geist Mono";color:#8E8B85}aside h1{font:400 46px/1.05 "Instrument Serif";margin:10px 0 26px}
aside h3{font:600 13px Geist;color:#8E8B85;margin:18px 0 6px}.mem{font:italic 400 24px/1.25 "Instrument Serif";color:#F3E6C8}.dim{color:#A9A6A0;font-size:15px}
.nav{position:absolute;left:28px;right:28px;top:24px;display:flex;justify-content:space-between;font-size:14px;z-index:5}.nav .dim{color:#8E8B85;font-size:14px}
.hand{position:absolute;font:italic 400 22px "Instrument Serif";color:#F3C94B;z-index:9;max-width:420px}
.glass{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
.s1 .obj{position:absolute;width:440px;aspect-ratio:1.72;background-size:cover;border-radius:6px}
.s1 .dark{position:absolute;inset:0;background:radial-gradient(260px 240px at 360px 380px,transparent 0,rgba(0,0,0,.35) 45%,rgba(3,3,3,.94) 75%)}
.s1 .label{position:absolute;font-size:13px;line-height:1.4;color:#EDEBE6;border-left:1px solid #F3E6C8;padding-left:10px}.s1 .label span{color:#8E8B85}
.cursor{position:absolute;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 30px 10px rgba(255,240,210,.5)}
.s2 .reel{position:absolute;inset:0;background:radial-gradient(closest-side,#1a1410,#000)}
.cta{position:absolute;left:50%;top:600px;transform:translateX(-50%);border-radius:999px;padding:12px 22px;font-size:15px}
.tl{position:absolute;left:28px;right:28px;bottom:40px;display:flex;gap:6px}.seg{flex:1}.seg i{display:block;height:4px;border-radius:2px;background:rgba(255,255,255,.18)}.seg.on i{background:linear-gradient(90deg,#fff 55%,rgba(255,255,255,.18) 55%)}
.seg span{display:block;margin-top:10px;font-size:13px;color:#8E8B85}.seg.on span{color:#fff}
.s3 .canvas{position:absolute;inset:0;transform:rotate(-4deg) scale(1.1);opacity:.85}.s3 img{position:absolute;border-radius:4px}
.s3 .fade{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 30%,rgba(5,5,5,.9) 85%)}
.chips{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);border-radius:999px;padding:5px;display:flex;gap:4px;font-size:14px}.chips span{padding:8px 14px;border-radius:999px;color:#C9C6BF}.chips .on{background:rgba(255,255,255,.14);color:#fff}
.zoom{position:absolute;right:28px;bottom:36px;border-radius:999px;padding:10px 16px;font:400 13px "Geist Mono"}
.focus{position:absolute;width:300px;background:#111;padding:8px;border-radius:10px;box-shadow:0 30px 80px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.2)}.focus img{width:100%;position:static;display:block}.focus p{font-size:13px;padding:8px 4px 2px;color:#A9A6A0}.focus b{color:#fff;font-weight:500}
.s4{background:radial-gradient(700px 400px at 50% 30%,rgba(243,230,200,.08),transparent),#050505}
.q{position:absolute;left:130px;right:130px;top:250px;border-radius:22px;padding:24px 28px;font-size:26px}.caret{display:inline-block;width:2px;height:28px;background:#fff;margin-left:4px;vertical-align:middle}
.sugg{position:absolute;left:130px;top:350px;display:flex;gap:10px}.sugg span{border:1px solid #2a2a2a;border-radius:999px;padding:8px 14px;font-size:14px;color:#A9A6A0}
.ans{position:absolute;left:130px;right:130px;top:440px;font:400 30px/1.3 "Instrument Serif"}
.res{position:absolute;left:130px;right:130px;top:540px;display:grid;grid-template-columns:1fr 1fr;gap:20px}.res div{height:270px;border-radius:16px;background-size:cover;background-position:center;position:relative}.res span{position:absolute;left:14px;bottom:12px;font-size:14px;background:rgba(0,0,0,.5);padding:6px 10px;border-radius:999px}
'''
html='<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'+''.join(f'<section class="frame" data-n="{i+1}">{s}{n}</section>' for i,(s,n) in enumerate(C))+'</body></html>'
open('/tmp/v5/build/concepts.html','w').write(html);print(len(html))
