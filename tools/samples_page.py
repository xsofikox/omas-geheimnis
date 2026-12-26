import json, wave, random, warnings, html
warnings.filterwarnings("ignore")
from piper import PiperVoice, SynthesisConfig
text="Guten Abend! Haben Sie noch Karten für die Vorstellung heute um acht?"
text2="Ach, das ist ja eine lange Geschichte. Setz dich, ich erzähle sie dir."
res=json.load(open("tools/samples/mls/f0.json"))
random.seed(7)
male=sorted([r for r in res if 0<r[1]<145 and 3.2<r[2]<5.5],key=lambda r:r[1])
fem=sorted([r for r in res if r[1]>185 and 3.2<r[2]<5.5],key=lambda r:r[1])
pick=lambda L,n:[L[int(i*(len(L)-1)/(n-1))] for i in range(n)]
M=pick(male,12); F=pick(fem,12)
items=[]
single=[("thorsten-high",None,"мужской, лучшее качество"),("thorsten_emotional-medium",4,"мужской, нейтральный"),("thorsten_emotional-medium",0,"мужской, весёлый"),
        ("karlsson-low",None,"мужской"),("pavoque-low",None,"мужской"),("kerstin-medium",None,"женский"),("ramona-low",None,"женский"),("eva_k-x_low",None,"женский")]
cache={}
def gen(model,sid,fn):
    if model not in cache: cache[model]=PiperVoice.load(f"tools/voices/de_DE-{model}.onnx")
    with wave.open(fn,"wb") as w: cache[model].synthesize_wav(text+" "+text2,w,syn_config=SynthesisConfig(speaker_id=sid,length_scale=1.08))
for i,(m,sid,d) in enumerate(single):
    fn=f"tools/samples/S{i+1}.wav";gen(m,sid,fn);items.append((f"S{i+1}",d,m+("" if sid is None else f" #{sid}"),fn))
for i,r in enumerate(M):
    fn=f"tools/samples/M{i+1}.wav";gen("mls-medium",r[0],fn);items.append((f"M{i+1}",f"мужской, высота {r[1]} Гц","mls #"+str(r[0]),fn))
for i,r in enumerate(F):
    fn=f"tools/samples/F{i+1}.wav";gen("mls-medium",r[0],fn);items.append((f"F{i+1}",f"женский, высота {r[1]} Гц","mls #"+str(r[0]),fn))
json.dump(items,open("tools/samples/items.json","w"),ensure_ascii=False)
cards="".join(f'<div class="c"><b>{a}</b> <span>{html.escape(b)}</span><small>{html.escape(c)}</small><audio controls preload="none" src="{fn.split("/",2)[2]}"></audio></div>' for a,b,c,fn in items)
open("tools/samples/index.html","w").write(f"""<!DOCTYPE html><meta charset=utf-8><title>Голоса Piper</title>
<style>body{{font-family:system-ui;max-width:900px;margin:30px auto;padding:0 16px;background:#faf7f0}}h2{{margin-top:28px}}.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}}.c{{background:#fff;border:1px solid #e3dccb;border-radius:10px;padding:10px}}.c b{{font-size:1.1rem}}.c small{{display:block;color:#999;font-size:.75rem}}audio{{width:100%;margin-top:6px}}</style>
<h1>Голоса для «Omas Geheimnis»</h1><p>Фраза: «{text} {text2}»<br>Отметь, какие нравятся (например: S1, M4, F7), и какие точно нет.</p>
<h2>Отдельные голоса (S)</h2><div class=g>{cards.split('<div class="c"><b>M1')[0]}</div>
<h2>Мужские (M)</h2><div class=g><div class="c"><b>M1{cards.split('<div class="c"><b>M1')[1].split('<div class="c"><b>F1')[0]}</div>
<h2>Женские (F)</h2><div class=g><div class="c"><b>F1{cards.split('<div class="c"><b>F1')[1]}</div>""")
print(len(items))
