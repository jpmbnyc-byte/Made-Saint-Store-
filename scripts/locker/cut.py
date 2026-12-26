"""Prepares a garment for the locker (The Edit).

    python3 scripts/locker/cut.py photo.webp smooth-oxblood [--tall]

photo: one garment, straight from the front, on a plain ground, sleeves hanging. --tall for trousers and shoes.
Writes public/locker/<name>.webp, records its size, and saves check.png on green.
Then add one line to src/lib/locker/pieces.ts and run npm test.
Needs: pip install opencv-python-headless numpy
"""
import json, sys
import cv2, numpy as np

src, name, tall = sys.argv[1], sys.argv[2], "--tall" in sys.argv
im = cv2.imread(src, cv2.IMREAD_UNCHANGED)
if im is None: sys.exit(f"can't read {src}")
if im.ndim == 3 and im.shape[2] == 4 and im[..., 3].min() < 50: a, im = im[..., 3].copy(), im[..., :3]
else:
    im = im[..., :3]; h, w = im.shape[:2]; m = np.full((h, w), cv2.GC_BGD, np.uint8); m[6:-6, 6:-6] = cv2.GC_PR_FGD
    m[int(.35*h):int(.75*h), int(.38*w):int(.62*w)] = cv2.GC_FGD
    x, y = np.zeros((1, 65)), np.zeros((1, 65)); cv2.grabCut(im, m, None, x, y, 7, cv2.GC_INIT_WITH_MASK); a = ((m == 1) | (m == 3)).astype(np.uint8) * 255
k = cv2.morphologyEx(a, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8)); _, l, s, _ = cv2.connectedComponentsWithStats((k > 127).astype(np.uint8))
a = np.where(l == 1 + s[1:, 4].argmax(), a, 0).astype(np.uint8); a = cv2.GaussianBlur(cv2.erode(a, np.ones((5, 5), np.uint8)), (0, 0), 1.2)
# carry the cloth's colour past the edge, so compression has nothing pale to bleed back in
o, known, todo = im.astype(np.float32), (a > 250).astype(np.float32), a <= 250; base = o * known[..., None]
for r in (5, 15, 45, 135):
    n = cv2.blur(known, (r, r)); c = cv2.blur(base, (r, r)) / np.maximum(n, 1e-4)[..., None]; q = todo & (n > 1e-3); o[q] = c[q]; todo &= ~q
ys, xs = np.where(a > 60); box = np.s_[ys.min():ys.max()+1, xs.min():xs.max()+1]; out = np.dstack([o.clip(0, 255).astype(np.uint8), a])[box]
f = min(1, (900 / out.shape[0]) if tall else (620 / out.shape[1])); out = cv2.resize(out, None, fx=f, fy=f, interpolation=cv2.INTER_AREA)
cv2.imwrite(f"public/locker/{name}.webp", out, [cv2.IMWRITE_WEBP_QUALITY, 88])
p = "src/lib/locker/sizes.json"; sizes = json.load(open(p)); sizes[name] = [out.shape[1], out.shape[0]]
open(p, "w").write("{\n" + ",\n".join(f'  "{k}": [{v[0]}, {v[1]}]' for k, v in sizes.items()) + "\n}\n")
al = out[..., 3:] / 255.; g = (out[..., :3] * al + np.array([120, 190, 120]) * (1 - al)).astype(np.uint8)
cv2.imwrite("check.png", g); print(name, sizes[name], "- look at check.png")
