#!/usr/bin/env python3
"""Recolour the hero clip for the NOIR direction (design/LUX.md).

Source : design/hero/v1.mp4  (1920x1088, white lines + cobalt ducts on dark navy,
         with a faint grid and a slight glow)
Output : public/hero/house.mp4      1920x1080
         public/hero/house-720.mp4  1280x720
         public/hero/house.jpg      final frame, 1920x1080

The output is built from scratch per pixel, so no source hue can survive:
    out = line * LINE  +  duct * DUCT(shade)
  duct  = coverage of the blue duct, from blueness  B - max(R, G)
  shade = original brightness of the duct face (two-tone: lit face / side face)
  line  = white linework, from min(R, G) above a floor
Everything under the floors (navy background, grid, glow, codec noise) becomes
pure #000000, which vanishes under `mix-blend-mode: screen` on the page.

Run:  python3 scripts/recolor-hero.py        (needs numpy, opencv-python, ffmpeg)
"""
import os
import subprocess
import sys

import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "design/hero/v1.mp4")
OUT = os.path.join(ROOT, "public/hero")
FFMPEG = "/opt/homebrew/bin/ffmpeg" if os.path.exists("/opt/homebrew/bin/ffmpeg") else "ffmpeg"

W, H_SRC, H = 1920, 1088, 1080
FPS = 24

LINE = np.array([0xE9, 0xE3, 0xD8], np.float32)  # #e9e3d8
DUCT_HI = np.array([0xC9, 0xA9, 0x6E], np.float32)  # #c9a96e  lit faces
DUCT_LO = np.array([0x8F, 0x74, 0x45], np.float32)  # #8f7445  side faces

# Source measurements: background min(R,G) <= 6, grid <= 18, faint construction
# lines 30-70, main lines 200+.  Background blueness 20-26, duct side face ~120,
# duct lit face ~170.  Duct B channel: side face ~165, lit face ~253.
LINE_FLOOR, LINE_FLOOR_OUT, LINE_FULL = 27.0, 95.0, 205.0
BLUE_FLOOR = 36.0
SHADE_LO, SHADE_HI = 170.0, 245.0
K5 = np.ones((5, 5), np.uint8)


def recolor(rgb: np.ndarray) -> np.ndarray:
    f = rgb.astype(np.float32)
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    mn = np.minimum(r, g)
    bl = b - np.maximum(r, g)

    # linework
    # The floor is low where the drawing is dense (interior detail survives) and
    # high in empty areas, so the faint stray construction lines around the
    # house fade out instead of breaking into grey dashes.
    strong = (mn > 110.0).astype(np.float32)
    density = cv2.blur(strong, (61, 61))
    k = np.clip((density - 0.004) / 0.03, 0.0, 1.0)
    floor = LINE_FLOOR_OUT + k * (LINE_FLOOR - LINE_FLOOR_OUT)
    line = np.clip((mn - floor) / (LINE_FULL - floor), 0.0, 1.0)
    line = line ** 0.9

    # duct coverage: blueness relative to the full blueness of the face next to
    # the pixel (local max), so edges stay anti-aliased on both face tones
    core = bl > 80.0
    face_bl = cv2.dilate(np.where(core, bl, 0.0).astype(np.float32), K5)
    near = face_bl > 0.0
    duct = np.where(near, np.clip((bl - BLUE_FLOOR) / (np.maximum(face_bl, 100.0) - BLUE_FLOOR), 0.0, 1.0), 0.0)
    duct = np.minimum(duct, 1.0 - line)

    # two-tone shading from the face the pixel belongs to (edge pixels take the
    # tone of their face instead of going dark)
    face_b = cv2.dilate(np.where(core, b, 0.0).astype(np.float32), np.ones((3, 3), np.uint8))
    shade = np.clip((np.where(core, b, face_b) - SHADE_LO) / (SHADE_HI - SHADE_LO), 0.0, 1.0)
    shade = shade * shade * (3.0 - 2.0 * shade)
    duct_rgb = DUCT_LO + shade[..., None] * (DUCT_HI - DUCT_LO)

    out = line[..., None] * LINE + duct[..., None] * duct_rgb
    return np.clip(out + 0.5, 0, 255).astype(np.uint8)


def encoder(path, size, crf):
    vf = f"scale={size}:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p"
    cmd = [
        FFMPEG, "-v", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-vf", vf,
        "-c:v", "libx264", "-preset", "veryslow", "-crf", str(crf), "-tune", "animation",
        "-profile:v", "high", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
        "-movflags", "+faststart", "-an", path,
    ]
    return subprocess.Popen(cmd, stdin=subprocess.PIPE)


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    dec = subprocess.Popen(
        [FFMPEG, "-v", "error", "-i", SRC, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        stdout=subprocess.PIPE,
    )
    full = encoder(os.path.join(OUT, "house.mp4"), "1920:1080", int(os.environ.get("CRF", 23)))
    small = encoder(os.path.join(OUT, "house-720.mp4"), "1280:720", int(os.environ.get("CRF720", 24)))
    top = (H_SRC - H) // 2
    n, last = 0, None
    size = W * H_SRC * 3
    while True:
        buf = dec.stdout.read(size)
        if len(buf) < size:
            break
        frame = np.frombuffer(buf, np.uint8).reshape(H_SRC, W, 3)[top : top + H]
        last = recolor(frame)
        raw = last.tobytes()
        full.stdin.write(raw)
        small.stdin.write(raw)
        n += 1
    for p in (full, small):
        p.stdin.close()
        p.wait()
    dec.wait()
    if last is None:
        sys.exit("no frames decoded")
    cv2.imwrite(os.path.join(OUT, "house.jpg"), last[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 90, cv2.IMWRITE_JPEG_PROGRESSIVE, 1])
    print(f"{n} frames")
    for name in ("house.mp4", "house-720.mp4", "house.jpg"):
        print(name, os.path.getsize(os.path.join(OUT, name)) // 1024, "KB")


if __name__ == "__main__":
    main()
