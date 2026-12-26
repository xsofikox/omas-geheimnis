"""Озвучивает tools/lines.json голосами Piper → audio/<hash>.mp3.
Уже существующие файлы пропускаются (--force — перезаписать всё).
Запуск: .venv/bin/python tools/build_audio.py
"""
import json, os, re, subprocess, sys, wave, warnings
warnings.filterwarnings("ignore")
from piper import PiperVoice, SynthesisConfig

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = os.path.join(ROOT, "tools", "voices")
OUT = os.path.join(ROOT, "audio")

# кто: (модель, speaker_id, length_scale (больше = медленнее), сдвиг тона в полутонах)
CAST = {
    "narr":    ("thorsten-high", None, 1.08, 0),
    "mila":    ("kerstin-medium", None, 1.05, 0),
    "du":      ("ramona-low", None, 1.05, 0),
    "karl":    ("pavoque-low", None, 1.2, -1.5),
    "becker":  ("eva_k-x_low", None, 1.05, 0),
    "schulz":  ("eva_k-x_low", None, 1.18, -2),
    "brenner": ("karlsson-low", None, 1.05, 0),
    "dieter":  ("thorsten_emotional-medium", 0, 1.0, 0),
    "guide":   ("thorsten_emotional-medium", 4, 1.1, -1),
    "wolf":    ("pavoque-low", None, 1.0, 1),
    "karltel": ("pavoque-low", None, 1.2, -1.5, "highpass=f=350,lowpass=f=3200"),  # голос в телефоне
}


# ---------- числа → слова (Piper/espeak неверно читает годы, даты, время) ----------
ONES = ["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf",
        "dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn"]
TENS = ["","","zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"]
def w(n, eins="eins"):
    if n == 1: return eins
    if n < 20: return ONES[n]
    if n < 100:
        o, t = n % 10, TENS[n // 10]
        return t if o == 0 else ("ein" if o == 1 else ONES[o]) + "und" + t
    if n < 1000:
        h, r = divmod(n, 100)
        return ("ein" if h == 1 else ONES[h]) + "hundert" + (w(r) if r else "")
    th, r = divmod(n, 1000)
    return ("ein" if th == 1 else w(th)) + "tausend" + (w(r) if r else "")
def year(n):
    if 1100 <= n <= 1999:
        hi, lo = divmod(n, 100)
        return w(hi) + "hundert" + (w(lo) if lo else "")
    return w(n)
def ordinal(n, end):  # end: "e" (der zwölfte) или "en" (am zwölften)
    irr = {1: "ers", 3: "drit", 7: "sieb", 8: "ach"}
    stem = irr.get(n) or (w(n) if n < 20 else w(n) + "s")
    return stem + "t" + end
MONTH = r"(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)"
def speakable(t):
    t = re.sub(r"\b(am|den|vom|zum|dem|bis zum)\s+(\d{1,2})\.\s+" + MONTH, lambda m: f"{m[1]} {ordinal(int(m[2]), 'en')} {m[3]}", t)
    t = re.sub(r"\b(\d{1,2})\.\s+" + MONTH, lambda m: f"{ordinal(int(m[1]), 'e')} {m[2]}", t)
    t = re.sub(r"\b(\d{1,2}):(\d{2})\s*Uhr", lambda m: f"{w(int(m[1]), 'ein')} Uhr" + (f" {w(int(m[2]))}" if int(m[2]) else ""), t)
    t = re.sub(r"\b(\d+),(\d{2})\s*(Mark|Euro)", lambda m: f"{w(int(m[1]), 'ein')} {m[3]}" + (f" {w(int(m[2]))}" if int(m[2]) else ""), t)
    t = re.sub(r"\b(\d{5})\b", lambda m: " ".join(w(int(d)) for d in m[1]), t)
    t = re.sub(r"\b(1[1-9]\d{2})\b", lambda m: year(int(m[1])), t)
    return t

def main():
    force = "--force" in sys.argv
    lines = json.load(open(os.path.join(ROOT, "tools", "lines.json")))
    os.makedirs(OUT, exist_ok=True)
    man_path = os.path.join(ROOT, "tools", "audio_manifest.json")
    manifest = json.load(open(man_path)) if os.path.exists(man_path) else {}
    models, made = {}, 0
    for ln in lines:
        mp3 = os.path.join(OUT, ln["f"] + ".mp3")
        text = speakable(ln["text"])
        known = manifest.get(ln["f"])
        fresh = os.path.exists(mp3) and (known == text or (known is None and text == ln["text"]))
        if fresh and not force:
            manifest[ln["f"]] = text; continue
        model, sid, ls, st, *extra = CAST[ln["who"]]
        if model not in models: models[model] = PiperVoice.load(os.path.join(VOICES, f"de_DE-{model}.onnx"))
        tmp = os.path.join(ROOT, "tools", "_tmp.wav")
        with wave.open(tmp, "wb") as wf:
            models[model].synthesize_wav(text, wf, syn_config=SynthesisConfig(speaker_id=sid, length_scale=ls, sentence_silence=0.25))
        with wave.open(tmp) as wf: sr = wf.getframerate()
        af = (extra[0] + "," if extra else "") + "loudnorm=I=-18:TP=-2"
        if st:
            f = 2 ** (st / 12)
            af = f"asetrate={int(sr * f)},aresample={sr},atempo={1 / f:.4f}," + af
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", af, "-ac", "1", "-b:a", "64k", mp3], check=True)
        manifest[ln["f"]] = text; made += 1
    json.dump(manifest, open(man_path, "w"), ensure_ascii=False, indent=0)
    if os.path.exists(os.path.join(ROOT, "tools", "_tmp.wav")): os.remove(os.path.join(ROOT, "tools", "_tmp.wav"))
    print(f"{made} neu, {len(lines)} insgesamt")

if __name__ == "__main__":
    main()
