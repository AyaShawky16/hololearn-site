# -*- coding: utf-8 -*-
"""Render the "How to register on HoloLearn" video for every role.

Pipeline (reuses the live animated page at :4300 in shot mode as the source of truth):
  1. For intro + each (role, step) + outro: screenshot a 1280x720 slide via headless Edge.
  2. Narrate each slide with Windows SAPI (System.Speech) -> wav.
  3. ffmpeg: still + subtle Ken-Burns zoom + narration -> H.264 segment.
  4. Concat all segments -> register-all-roles.mp4 (faststart), copied into public/.

Run the dev server first (npm run dev on :4300), then: python tools/regvideo/build.py
"""
import json
import os
import shutil
import subprocess
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(HERE, "out")
DATA = os.path.join(SITE, "public", "register.data.json")
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
BASE = "http://localhost:4300/register.html"
W, H, FPS = 1280, 720, 30

INTRO_NARR = ("Welcome to HoloLearn. Here is how every member of your school joins the "
              "platform, step by step. Students, parents, teachers, school admins, and the super admin.")
OUTRO_NARR = ("That's how everyone gets started on HoloLearn. Download the app or open the "
              "dashboard, and reach out any time. We're ready when you are.")


def run(args, **kw):
    p = subprocess.run(args, capture_output=True, text=True, **kw)
    if p.returncode != 0:
        raise RuntimeError(f"cmd failed: {' '.join(str(a) for a in args[:5])}...\n{p.stderr[-700:]}")
    return p


def shot(query, png):
    """Screenshot a slide; Edge sometimes exits 0 with no file under load — retry."""
    if os.path.exists(png):
        os.remove(png)
    url = f"{BASE}?shot={query}"
    for attempt in range(1, 5):
        try:
            subprocess.run([
                EDGE, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                f"--screenshot={png}", f"--window-size={W},{H}",
                "--virtual-time-budget=4000", url,
            ], capture_output=True, timeout=90)
        except subprocess.TimeoutExpired:
            print(f"    shot {query} attempt {attempt}: timeout")
        if os.path.exists(png) and os.path.getsize(png) > 4000:
            return
        print(f"    shot {query} attempt {attempt}: missing/empty, retrying")
        time.sleep(1.5)
    raise RuntimeError(f"failed to capture shot {query}")


def narrate(text, wav):
    txt = wav.replace(".wav", ".txt")
    with open(txt, "w", encoding="utf-8") as f:
        f.write(text)
    run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File",
         os.path.join(HERE, "tts.ps1"), "-InFile", txt, "-OutFile", wav, "-Rate", "0"])
    if not (os.path.exists(wav) and os.path.getsize(wav) > 1000):
        raise RuntimeError(f"tts produced no audio for: {text[:40]}")


def dur(path):
    p = run(["ffprobe", "-v", "quiet", "-show_entries", "format=duration",
             "-of", "csv=p=0", path])
    return float(p.stdout.strip() or 0)


def segment(png, wav, seg, tail=0.6):
    d = dur(wav) + tail
    frames = max(int(d * FPS), FPS)
    run(["ffmpeg", "-y", "-loop", "1", "-framerate", str(FPS), "-i", png, "-i", wav,
         "-filter_complex",
         f"[0:v]scale={W}:{H},zoompan=z='min(zoom+0.0006,1.05)':d={frames}:s={W}x{H}:fps={FPS},"
         f"format=yuv420p[v]",
         "-map", "[v]", "-map", "1:a", "-af", f"apad=pad_dur={tail}",
         "-c:v", "libx264", "-preset", "medium", "-crf", "20",
         "-c:a", "aac", "-b:a", "128k", "-shortest", seg])


def main():
    os.makedirs(OUT, exist_ok=True)
    data = json.load(open(DATA, encoding="utf-8"))
    # Build the ordered job list: (shot-query, narration, key)
    jobs = [("intro", INTRO_NARR, "intro")]
    for ri, role in enumerate(data["roles"]):
        for si, step in enumerate(role["steps"]):
            jobs.append((f"{ri},{si}", step["narration"], f"r{ri}s{si}"))
    jobs.append(("outro", OUTRO_NARR, "outro"))

    segs = []
    for i, (q, narr, key) in enumerate(jobs, 1):
        png = os.path.join(OUT, f"{key}.png")
        wav = os.path.join(OUT, f"{key}.wav")
        seg = os.path.join(OUT, f"{key}.mp4")
        print(f"[{i}/{len(jobs)}] {key}: shot")
        shot(q, png)
        print(f"[{i}/{len(jobs)}] {key}: narrate")
        narrate(narr, wav)
        print(f"[{i}/{len(jobs)}] {key}: encode")
        segment(png, wav, seg)
        segs.append(seg)

    lst = os.path.join(OUT, "concat.txt")
    with open(lst, "w", encoding="utf-8") as f:
        for s in segs:
            f.write(f"file '{s.replace(os.sep, '/')}'\n")
    final = os.path.join(OUT, "register-all-roles.mp4")
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst,
         "-c", "copy", "-movflags", "+faststart", final])

    pub = os.path.join(SITE, "public", "register-all-roles.mp4")
    shutil.copyfile(final, pub)
    total = dur(final)
    size = os.path.getsize(final) // 1024
    print(f"\nDONE: {final}")
    print(f"      copied -> {pub}")
    print(f"      {size} KB, {total:.0f}s, {len(jobs)} scenes")


if __name__ == "__main__":
    main()
