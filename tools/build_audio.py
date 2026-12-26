"""Озвучивает tools/lines.json голосами Piper → audio/<hash>.mp3.
Уже существующие файлы пропускаются (--force — перезаписать всё).
Запуск: .venv/bin/python tools/build_audio.py
"""
import json, os, subprocess, sys, wave, warnings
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
}

def main():
    force = "--force" in sys.argv
    lines = json.load(open(os.path.join(ROOT, "tools", "lines.json")))
    os.makedirs(OUT, exist_ok=True)
    models, made = {}, 0
    for ln in lines:
        mp3 = os.path.join(OUT, ln["f"] + ".mp3")
        if os.path.exists(mp3) and not force: continue
        model, sid, ls, st = CAST[ln["who"]]
        if model not in models: models[model] = PiperVoice.load(os.path.join(VOICES, f"de_DE-{model}.onnx"))
        tmp = os.path.join(ROOT, "tools", "_tmp.wav")
        with wave.open(tmp, "wb") as w:
            models[model].synthesize_wav(ln["text"], w, syn_config=SynthesisConfig(speaker_id=sid, length_scale=ls, sentence_silence=0.25))
        with wave.open(tmp) as w: sr = w.getframerate()
        af = "loudnorm=I=-18:TP=-2"
        if st:
            f = 2 ** (st / 12)
            af = f"asetrate={int(sr * f)},aresample={sr},atempo={1 / f:.4f}," + af
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", af, "-ac", "1", "-b:a", "64k", mp3], check=True)
        made += 1
    if os.path.exists(os.path.join(ROOT, "tools", "_tmp.wav")): os.remove(os.path.join(ROOT, "tools", "_tmp.wav"))
    print(f"{made} neu, {len(lines)} insgesamt")

if __name__ == "__main__":
    main()
