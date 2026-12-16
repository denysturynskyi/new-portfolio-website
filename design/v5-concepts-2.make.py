import base64
F=open('/tmp/v5/fonts_inline.css').read()+open('/tmp/v5/f2_inline.css').read()
b=lambda p:'data:image/jpeg;base64,'+base64.b64encode(open(p,'rb').read()).decode()
N=['active-lens','genfeed','fairo','retire-us','cryptobiz'];T=['Active Lens','genFEED','Fairo','RetireUS','CryptoBiz']
I={n:b(f'/tmp/v5/img/{n}.jpg') for n in N};PX={n:b(f'/tmp/v5/fx/{n}-px.jpg') for n in N};BW={n:b(f'/tmp/v5/fx/{n}-bw.jpg') for n in N};SK={n:b(f'/tmp/v5/fx/{n}-sk.jpg') for n in N}
def notes(n,title,core,memory,refs,risk):
    return f'''<aside><p class="num">Ідея {n}</p><h1>{title}</h1><h3>Суть</h3><p>{core}</p><h3>Точка спогаду</h3><p class="mem">{memory}</p><h3>Звідки</h3><p class="dim">{refs}</p><h3>Ризик</h3><p class="dim">{risk}</p></aside>'''
hand=lambda x,y,t:f'<p class="hand" style="left:{x}px;top:{y}px">{t}</p>'
# 5 Wrapped
w=f'''<div class="sk w5"><div class="bars"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div>
<div class="st s-a"><p>Denys Turynskyi · Design Wrapped</p><h2>9</h2><h4>years in product design</h4></div>
<div class="st s-b"><p>Industries you lived in</p><ul><li>Fintech</li><li>Web3</li><li>SaaS</li><li>Healthcare</li><li>Communication</li></ul></div>
<div class="st s-c"><p>Your top genre lately</p><h3>AI-native products</h3><div class="mini" style="background-image:url({I['active-lens']})"></div></div>
{hand(40,870,'кожен «слайд» — факт, тап — наступний; фінал — картка, якою можна поділитись')}</div>'''
# 6 vintage game cartridges
carts=''.join(f'<div class="cart{" sel" if i==2 else ""}"><div class="lbl" style="background-image:url({PX[n]})"></div><span>{t}</span></div>' for i,(n,t) in enumerate(zip(N,T)))
g=f'''<div class="sk g6"><div class="crt"><p class="blink">INSERT CARTRIDGE</p><div class="scr" style="background-image:url({PX['fairo']})"></div><p class="hud">FAIRO · LOADING ▮▮▮▮▮▯▯</p></div>
<div class="shelf">{carts}</div>{hand(40,40,'кейси = картриджі. Вставив — кейс «завантажився» на CRT')}</div>'''
# 7 cartoon city
bld=''.join(f'<div class="bd" style="left:{70+i*190}px;height:{h}px;background:{c}"><div class="win" style="background-image:url({I[n]})"></div><span>{t}</span></div>' for i,(n,t,h,c) in enumerate(zip(N,T,[420,520,360,470,400],['#1d2a4a','#3a1d3d','#1f3b34','#2b2b48','#3d2a1a'])))
c7=f'''<div class="sk c7"><div class="moon"></div><div class="stars"></div>{bld}<div class="hero-ch"><div class="head"></div><div class="body"></div></div><div class="road"></div>
{hand(60,60,'мультяшний Денис іде нічним містом; кожен будинок — продукт. Скрол = прогулянка')}</div>'''
# 8 noir case files
files=''.join(f'<div class="file" style="left:{x}px;top:{y}px;transform:rotate({r}deg)"><p class="no">CASE No. 0{i+1}</p><div class="ph" style="background-image:url({BW[n]})"></div><p class="t">{t}</p></div>' for i,(n,t,x,y,r) in enumerate(zip(N,T,[60,380,700,200,560],[120,90,150,500,520],[-3,2,-1.5,1.5,-2])))
n8=f'''<div class="sk n8"><div class="lamp"></div>{files}<p class="tw">Every product starts as an unsolved case.</p>{hand(40,860,'ч/б, різкий спалах, друкарський шрифт. Кейс = справа: проблема → докази → розгадка')}</div>'''
# 9 pixel side-scroller
plats=''.join(f'<div class="pf" style="left:{60+i*200}px;bottom:{140+(i%2)*90}px"><div class="sh" style="background-image:url({PX[N[i%5]]})"></div><span>{y}</span></div>' for i,y in enumerate(['2017','2018','2020','2023','2026']))
p9=f'''<div class="sk p9"><div class="sky"></div><p class="score">YEAR 2020 · CASES 3/5 · ♥♥♥</p>{plats}<div class="dude"></div><div class="ground"></div>
{hand(560,70,'піксельний платформер: 9 років = рівні. Скрол = йти вперед, на платформі — кейс того часу')}</div>'''
# 10 craft sketch->real
sk10=f'''<div class="sk k10"><div class="paper"></div>
<div class="pair"><div class="a" style="background-image:url({SK['genfeed']})"></div><div class="b" style="background-image:url({I['genfeed']})"></div><div class="split"></div></div>
<p class="cav" style="left:70px;top:70px">genFEED — від олівця до продукту</p>
<div class="small" style="left:70px;top:700px;background-image:url({SK['fairo']})"></div><div class="small" style="left:400px;top:700px;background-image:url({SK['active-lens']})"></div><div class="small" style="left:730px;top:700px;background-image:url({SK['cryptobiz']})"></div>
{hand(560,630,'все намальовано крейдою на чорному; наведення «стирає» скетч і показує реальний UI')}</div>'''
# 11 mixtape
tr=''.join(f'<li class="{"on" if i==1 else ""}"><span>A{i+1}</span>{t}<em>{d}</em></li>' for i,(t,d) in enumerate(zip(T,['3:12','4:05','3:48','2:57','3:20'])))
m11=f'''<div class="sk m11"><div class="vinyl"><div class="lab" style="background-image:url({I['genfeed']})"></div></div><div class="arm"></div>
<div class="side"><p class="tw2">Denys Turynskyi — Side A: Products</p><ol>{tr}</ol></div>
{hand(40,860,'кейси = треки. Опустив голку — кейс «грає»: короткий голос/субтитри + кадри')}</div>'''
C=[(w,notes(5,'Design Wrapped: 9 років','Портфоліо як Spotify Wrapped: серія коротких «слайдів» про твої 9 років — роки, індустрії, улюблений жанр (AI-native), топ-кейси. В кінці — картка, якою можна поділитись.','«Я пролистав чужі 9 років за 40 секунд і захотів поділитись.»','Spotify Wrapped, твій шоуріл як фон між слайдами, факти з поточного сайту.','Лише справжні цифри: роки, компанії, індустрії. Будь-які метрики — тільки з джерелом від тебе.')),
(g,notes(6,'Картриджі','Кейси — картриджі на полиці. Обираєш, «вставляєш» у темну CRT-приставку, і кейс завантажується з характерним звуком і смугою прогресу. Всередині — звичайна читабельна сторінка.','«Я вставив картридж, щоб відкрити кейс.» Тактильно і з грою, але без перешкод.','Вінтажні консолі, Teenage Engineering (предмет-іграшка), Poolsuite (ретро з гумором).','Межа з кітчем: тримати мінімальний, стриманий стиль, звук — вимкнений за замовчуванням.')),
(c7,notes(7,'Мультик: нічне місто','Стильний мультяшний ти йдеш нічним містом. Кожен будинок — продукт, у вікнах світиться його UI. Скрол рухає героя; зайшов у будинок — кейс.','«Портфоліо, де дизайнер — персонаж.» Сильний характер і впізнаваність.','Bruno Simon (портфоліо-гра), Henry Heffernan, стильні 2D-мультики.','Потрібен ілюстратор/анімація (час, гроші). Ризик відволікти від робіт.')),
(n8,notes(8,'Справи (ч/б)','Кейс-стаді буквально як справи: ч/б, жорсткий спалах, друкарський шрифт. Кожен кейс — «справа №»: проблема, докази (ресерч), розгадка (рішення). Сторінки кейсів у тій самій драматургії.','«Кейс-стаді, які читаються як детектив.» Сюжет змушує дочитати.','Ч/б едіторіал зі спалахом з мудборду, film noir.','Не перегнути з театром: текст лишається простим і чесним, без вигаданих «розслідувань».')),
(p9,notes(9,'Піксельні 9 років','Піксельний платформер-таймлайн: рівні — роки (2017–2026), на платформах — роботи того часу. Скрол = йти вперед, HUD рахує кейси. Внизу — звичайний список для швидкого перегляду.','«Я пройшов його карʼєру як гру.»','Ретро-ігри, Bruno Simon, вінтажні HUD.','Піксель «їсть» деталі UI: самі кейси показувати чітко, пікселем лише світ навколо.')),
(sk10,notes(10,'Від крейди до продукту','Усе намальовано крейдою на чорному папері (крафт, текстура). Наведення або скрол «стирає» скетч і показує реальний продукт. Головна думка: як ідея стає продуктом.','«Під скетчем — справжній продукт.» Видно процес і руку дизайнера.','Крафт/текстура з твого запиту, тактильність, details.so.','Потрібні справжні скетчі з твоїх проєктів, якщо є; інакше генеровані виглядатимуть фальшиво.')),
(m11,notes(11,'Мікстейп','Портфоліо як платівка: Side A — продукти, Side B — процес і експерименти. Кожен кейс — трек з тривалістю «читання». Опустив голку — кейс грає: субтитри, кадри, твій голос.','«Я опустив голку на його кейс.» Тактильний жест і настрій.','Вінтажна техніка, Teenage Engineering, твій шоуріл.','Звук не має бути обовʼязковим; текстова версія кейсу завжди поруч.'))]
css=F+'''*{box-sizing:border-box;margin:0;padding:0}body{background:#333;padding:40px;display:flex;flex-direction:column;gap:80px}
.frame{flex-shrink:0;width:1600px;height:1000px;background:#080808;display:flex;gap:40px;padding:30px;color:#EDEBE6;font:400 17px/1.5 Geist}
.sk{position:relative;width:1060px;height:940px;border-radius:18px;overflow:hidden;background:#050505;border:1px solid #1d1d1d;flex-shrink:0}
aside{width:440px;padding:24px 8px}.num{font:400 13px "Geist Mono";color:#8E8B85}aside h1{font:400 46px/1.05 "Instrument Serif";margin:10px 0 26px}
aside h3{font:600 13px Geist;color:#8E8B85;margin:18px 0 6px}.mem{font:500 28px/1.15 Caveat;color:#F3E6C8}.dim{color:#A9A6A0;font-size:15px}
.hand{position:absolute;font:500 26px/1.15 Caveat;color:#F3C94B;z-index:9;max-width:440px}
.w5{background:#0a0a0a}.bars{position:absolute;left:30px;right:30px;top:24px;display:flex;gap:6px}.bars i{flex:1;height:3px;background:#333;border-radius:2px}.bars i.on{background:#fff}
.st{position:absolute;top:80px;width:300px;height:620px;border-radius:22px;padding:26px}.st p{font-size:14px;opacity:.85}
.s-a{left:40px;background:#1DB954;color:#04140a}.s-a h2{font:400 300px/1 "Bowlby One";margin-top:40px}.s-a h4{font:600 26px/1.1 Geist}
.s-b{left:380px;background:#E2462B;color:#1a0602}.s-b ul{margin-top:40px;list-style:none}.s-b li{font:400 32px/1.3 "Bowlby One"}
.s-c{left:720px;background:#3D2BFF;color:#fff}.s-c h3{font:400 46px/1 "Bowlby One";margin:40px 0 30px}.mini{height:180px;border-radius:12px;background-size:cover;background-position:center}
.g6{background:#0b0906}.crt{position:absolute;left:200px;top:110px;width:660px;height:470px;border-radius:40px;background:#16130e;border:14px solid #24201a;padding:30px;box-shadow:inset 0 0 80px #000}
.scr{position:absolute;inset:60px 40px 60px;background-size:cover;filter:sepia(.6) saturate(1.6) hue-rotate(-15deg);border-radius:18px;opacity:.9}
.blink,.hud{position:absolute;left:40px;font:400 30px VT323;color:#FFB238}.blink{top:16px}.hud{bottom:14px}
.shelf{position:absolute;left:60px;right:60px;bottom:70px;display:flex;gap:22px;justify-content:center}.cart{width:150px;height:200px;background:#2a2620;border-radius:8px 8px 4px 4px;padding:12px;border-top:10px solid #3a352c}
.cart .lbl{height:110px;background-size:cover;border-radius:3px}.cart span{display:block;font:400 22px VT323;color:#E8DCC0;margin-top:10px}.cart.sel{transform:translateY(-40px);box-shadow:0 0 0 2px #FFB238}
.c7{background:linear-gradient(#0b1230,#1b1240 60%,#0a0a12)}.moon{position:absolute;right:120px;top:90px;width:110px;height:110px;border-radius:50%;background:#F3E6C8;box-shadow:0 0 80px rgba(243,230,200,.4)}
.bd{position:absolute;bottom:120px;width:170px;border-radius:14px 14px 0 0;padding:16px}.win{height:100px;border-radius:8px;background-size:cover;background-position:center;box-shadow:0 0 30px rgba(255,220,160,.35)}.bd span{position:absolute;bottom:14px;left:16px;font:400 18px "Bowlby One";color:#F3E6C8}
.road{position:absolute;left:0;right:0;bottom:0;height:120px;background:#0a0a0f;border-top:4px dashed #333}.hero-ch{position:absolute;left:470px;bottom:110px}.head{width:54px;height:54px;border-radius:50%;background:#F3C94B;margin:0 auto}.body{width:70px;height:90px;border-radius:30px 30px 8px 8px;background:#E2462B;margin-top:-4px}
.n8{background:#0c0c0c}.lamp{position:absolute;inset:0;background:radial-gradient(500px 380px at 50% 40%,rgba(255,255,255,.12),transparent 70%)}
.file{position:absolute;width:300px;background:#d9d6cf;color:#111;padding:12px;box-shadow:14px 18px 0 rgba(0,0,0,.7)}.file .no{font:400 15px "Special Elite"}.file .ph{height:170px;background-size:cover;background-position:center;margin:8px 0}.file .t{font:400 22px "Special Elite"}
.tw{position:absolute;left:60px;top:40px;font:400 30px "Special Elite";color:#e8e6e1}
.p9 .sky{position:absolute;inset:0;background:linear-gradient(#120b2a,#2a1650 60%,#4a1f4a)}.score{position:absolute;left:30px;top:26px;font:400 34px VT323;color:#7CF3C0}
.pf{position:absolute;width:180px}.pf .sh{height:110px;background-size:cover;image-rendering:pixelated;border:4px solid #000}.pf span{display:block;background:#6b4a2a;border-top:8px solid #3fae5a;font:400 28px VT323;color:#fff;text-align:center}
.ground{position:absolute;left:0;right:0;bottom:0;height:120px;background:repeating-linear-gradient(90deg,#6b4a2a 0 40px,#5a3d22 40px 80px);border-top:12px solid #3fae5a}.dude{position:absolute;left:470px;bottom:330px;width:40px;height:60px;background:#F3C94B;box-shadow:0 -24px 0 -6px #E2462B}
.k10{background:#101010}.paper{position:absolute;inset:0;background:radial-gradient(circle at 30% 20%,#1b1b1b,#0b0b0b)}.cav{position:absolute;font:500 40px Caveat;color:#EDEBE6}
.pair{position:absolute;left:70px;top:140px;width:900px;height:470px;border-radius:8px;overflow:hidden}.pair .a,.pair .b{position:absolute;inset:0;background-size:cover;background-position:center}.pair .b{clip-path:inset(0 0 0 55%)}.split{position:absolute;left:55%;top:0;bottom:0;width:3px;background:#F3C94B}
.small{position:absolute;width:290px;height:170px;background-size:cover;border-radius:6px;opacity:.8}
.m11{background:#0c0a08}.vinyl{position:absolute;left:60px;top:150px;width:560px;height:560px;border-radius:50%;background:repeating-radial-gradient(#111 0 2px,#1b1b1b 3px 4px);box-shadow:0 30px 80px #000}
.lab{position:absolute;left:180px;top:180px;width:200px;height:200px;border-radius:50%;background-size:cover;background-position:center}.arm{position:absolute;left:520px;top:110px;width:14px;height:380px;background:#bbb;border-radius:7px;transform:rotate(28deg);transform-origin:top}
.side{position:absolute;left:660px;top:170px;width:360px}.tw2{font:400 18px "Special Elite";color:#E8DCC0;margin-bottom:20px}.side ol{list-style:none}.side li{display:flex;gap:14px;padding:14px 0;border-top:1px solid #2a2622;font-size:18px}.side li span{color:#8E8B85;font:400 14px "Geist Mono";width:28px}.side li em{margin-left:auto;color:#8E8B85;font-style:normal;font-family:"Geist Mono";font-size:14px}.side li.on{color:#F3C94B}
'''
html='<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'+''.join(f'<section class="frame">{s}{n}</section>' for s,n in C)+'</body></html>'
open('/tmp/v5/build/concepts2.html','w').write(html);print(len(html))
