import numpy as np, cv2, json
from PIL import Image

im = Image.open("fid-logo-africa.png").convert("RGBA")
a = np.array(im)
H, W = a.shape[:2]
rgb = a[..., :3].astype(int)
alpha = a[..., 3]

R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]

# Gold: bright, warm, G clearly above B
gold = (R > 150) & (G > 110) & (B < 140) & (R - B > 60) & (G - B > 30) & (alpha > 128)
# Maroon: dark red
maroon = (R > 55) & (R < 165) & (G < 70) & (B < 80) & (alpha > 128)

# The map is the left portion; the wordmark is to the right.
# Find the map by taking the largest connected component of (maroon|gold).
shape = (maroon | gold).astype(np.uint8)
shape = cv2.morphologyEx(shape, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
n, lab, stats, cent = cv2.connectedComponentsWithStats(shape, 8)
areas = stats[1:, cv2.CC_STAT_AREA]
main = 1 + int(np.argmax(areas))
x, y, w, h = stats[main, cv2.CC_STAT_LEFT], stats[main, cv2.CC_STAT_TOP], stats[main, cv2.CC_STAT_WIDTH], stats[main, cv2.CC_STAT_HEIGHT]
print("largest component bbox", x, y, w, h, "area", areas.max())
print("image", W, H)
np.save("mask_main.npy", (lab == main).astype(np.uint8))
np.save("gold.npy", gold.astype(np.uint8))
np.save("maroon.npy", maroon.astype(np.uint8))
Image.fromarray(((lab == main) * 255).astype(np.uint8)).save("dbg_main.png")
Image.fromarray((gold * 255).astype(np.uint8)).save("dbg_gold.png")
import numpy as np, cv2, json

gold = np.load("gold.npy")
maroon = np.load("maroon.npy")
shape = cv2.morphologyEx((maroon | gold).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7,7), np.uint8))
n, lab, stats, cent = cv2.connectedComponentsWithStats(shape, 8)

# Keep land masses: components in the left half, above a minimum area.
H, W = shape.shape
lands = []
for i in range(1, n):
    x, y, w, h, area = stats[i]
    if area < 150: continue
    if x + w > 655: continue           # the wordmark starts at ~x=660
    lands.append((area, i, (x, y, w, h)))
lands.sort(reverse=True)
print("land components:", [(a, b[0], b[1], b[2], b[3]) for a, _, b in lands][:6])

keep = [i for _, i, _ in lands[:4]]
land_mask = np.isin(lab, keep).astype(np.uint8)

# Bounding box of all land, used as the viewBox
ys, xs = np.where(land_mask > 0)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
SCALE = 1000.0 / (x1 - x0 + 1)
VBW = 1000.0
VBH = (y1 - y0 + 1) * SCALE
print("viewBox", round(VBW,1), round(VBH,1), "scale", round(SCALE,4))

def to_vb(px, py):
    return (round((px - x0) * SCALE, 1), round((py - y0) * SCALE, 1))

# ---- outlines ----
paths = []
for i in keep:
    comp = (lab == i).astype(np.uint8)
    cnts, _ = cv2.findContours(comp, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    c = max(cnts, key=cv2.contourArea)
    eps = 0.0016 * cv2.arcLength(c, True)
    c = cv2.approxPolyDP(c, eps, True)
    pts = [to_vb(float(p[0][0]), float(p[0][1])) for p in c]
    d = "M" + " L".join(f"{a} {b}" for a, b in pts) + " Z"
    paths.append({"d": d, "pts": len(pts), "area": float(cv2.contourArea(c))})

paths.sort(key=lambda p: -p["area"])
for p in paths:
    print("path pts", p["pts"], "area", round(p["area"]))

json.dump({
    "viewBox": [0, 0, round(VBW, 1), round(VBH, 1)],
    "paths": [p["d"] for p in paths],
    "bbox_px": [int(x0), int(y0), int(x1), int(y1)],
    "scale": SCALE,
}, open("outline.json", "w"))
np.save("land_mask.npy", land_mask)
print("saved outline.json")
import numpy as np, cv2, json
from scipy import ndimage as ndi

gold = np.load("gold.npy").astype(np.uint8)
land = np.load("land_mask.npy").astype(np.uint8)
meta = json.load(open("outline.json"))
x0, y0, x1, y1 = meta["bbox_px"]; S = meta["scale"]

g = ((cv2.medianBlur(gold * 255, 3) > 127) & (land > 0)).astype(np.uint8)
dist = cv2.distanceTransform(g, cv2.DIST_L2, 5)

STROKE = 2.4
# Local maxima of the distance transform: each node disc peaks at its centre,
# while a connecting stroke never rises above the stroke half-width.
mx = ndi.maximum_filter(dist, size=7)
peaks = (dist >= mx - 1e-6) & (dist > STROKE)
pl, pn = ndi.label(peaks)
cents = ndi.center_of_mass(peaks, pl, range(1, pn + 1))

cand = []
for (cy, cx) in cents:
    r = float(dist[int(round(cy)), int(round(cx))])
    cand.append([float(cx), float(cy), r])
cand.sort(key=lambda t: -t[2])

# Keep a peak unless it sits inside a bigger disc already taken.
kept = []
for cx, cy, r in cand:
    if any((cx - k[0])**2 + (cy - k[1])**2 < (k[2] * 0.85)**2 for k in kept):
        continue
    kept.append([cx, cy, r])
print("nodes:", len(kept))

def vb(px, py): return (round((px - x0) * S, 1), round((py - y0) * S, 1))
DOTS = [[*vb(cx, cy), round(r * S, 1)] for cx, cy, r in kept]
rs = sorted(d[2] for d in DOTS)
print("radius min/med/max", rs[0], rs[len(rs)//2], rs[-1])
json.dump({"dots": DOTS, "px": kept}, open("dots.json", "w"))

dbg = cv2.cvtColor((g * 90), cv2.COLOR_GRAY2BGR)
for cx, cy, r in kept:
    cv2.circle(dbg, (int(round(cx)), int(round(cy))), max(2, int(round(r))), (0, 0, 255), 1)
cv2.imwrite("dbg_nodes.png", dbg)
import numpy as np, cv2, json, itertools, math

gold = np.load("gold.npy").astype(np.uint8)
land = np.load("land_mask.npy").astype(np.uint8)
g = ((cv2.medianBlur(gold * 255, 3) > 127) & (land > 0)).astype(np.uint8)
g = cv2.dilate(g, np.ones((3, 3), np.uint8))   # tolerate 1px wobble
H, W = g.shape

d = json.load(open("dots.json"))
P = d["px"]            # [cx, cy, r] in pixels
N = len(P)

def covered(a, b):
    """Fraction of the span between two discs that lands on gold ink."""
    ax, ay, ar = P[a]; bx, by, br = P[b]
    dx, dy = bx - ax, by - ay
    L = math.hypot(dx, dy)
    if L < 1: return 0.0, L
    # Walk only the gap, skipping each disc's own body.
    t0 = min(0.49, (ar + 1.5) / L)
    t1 = max(0.51, 1 - (br + 1.5) / L)
    if t1 <= t0: return 0.0, L
    steps = max(8, int((t1 - t0) * L))
    hit = 0
    for s in range(steps + 1):
        t = t0 + (t1 - t0) * s / steps
        x, y = int(round(ax + dx * t)), int(round(ay + dy * t))
        if 0 <= x < W and 0 <= y < H and g[y, x]:
            hit += 1
    return hit / (steps + 1), L

MAXLEN = 170.0
raw = []
for a, b in itertools.combinations(range(N), 2):
    c, L = covered(a, b)
    if L <= MAXLEN and c >= 0.93:
        raw.append((a, b, L))
print("raw edges", len(raw))

# Drop A-C when some B sits on the segment: that is two edges read as three.
pos = [(p[0], p[1]) for p in P]
def on_segment(a, c, b, tol=4.5):
    ax, ay = pos[a]; cx, cy = pos[c]; bx, by = pos[b]
    vx, vy = cx - ax, cy - ay
    L2 = vx*vx + vy*vy
    if L2 == 0: return False
    t = ((bx-ax)*vx + (by-ay)*vy) / L2
    if not (0.06 < t < 0.94): return False
    px, py = ax + vx*t, ay + vy*t
    return math.hypot(bx-px, by-py) <= tol

edges = []
for a, b, L in raw:
    if any(on_segment(a, b, m) for m in range(N) if m != a and m != b):
        continue
    edges.append([a, b])
print("edges after collinear filter", len(edges))

deg = [0]*N
for a, b in edges: deg[a]+=1; deg[b]+=1
print("degree min/med/max", min(deg), sorted(deg)[N//2], max(deg), "isolated:", sum(1 for x in deg if x==0))

json.dump({"edges": edges}, open("edges.json", "w"))

dbg = cv2.cvtColor(g*70, cv2.COLOR_GRAY2BGR)
for a,b in edges:
    cv2.line(dbg,(int(pos[a][0]),int(pos[a][1])),(int(pos[b][0]),int(pos[b][1])),(0,255,0),1)
for cx,cy,r in P: cv2.circle(dbg,(int(cx),int(cy)),max(2,int(r)),(0,0,255),1)
cv2.imwrite("dbg_edges.png", dbg)
import numpy as np, cv2, json, io
from PIL import Image

a = np.array(Image.open("fid-logo-africa.png").convert("RGBA"))
rgb = a[..., :3].astype(int); al = a[..., 3]
R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
gold = (R > 150) & (G > 110) & (B < 140) & (R - B > 60) & (G - B > 30) & (al > 128)
maroon = (R > 40) & (R < 180) & (G < 80) & (B < 90) & (al > 128)
ink = (gold | maroon).astype(np.uint8)
ink[:, :655] = 0
n, lab, stats, _ = cv2.connectedComponentsWithStats(ink, 8)

# glyph groups, by the component ids found above
GROUPS = {
    "fid": [[1, 4], [2], [3], [6], [5], [7], [8]],          # F I D & C o .
    "africa": [[9], [10], [11], [12], [13], [14]],          # A F R I C A
    "rule": [[15]],
}
tag_ids = [i for i in range(1, n) if stats[i, cv2.CC_STAT_TOP] >= 515 and stats[i, cv2.CC_STAT_AREA] >= 6]
GROUPS["tagline"] = [tag_ids]

# viewBox: the whole lockup, normalised to width 1000
ys, xs = np.where((gold | maroon) & (al > 128))
X0, X1, Y0, Y1 = xs.min(), xs.max(), ys.min(), ys.max()
S = 1000.0 / (X1 - X0 + 1)
print("lockup bbox", X0, Y0, X1, Y1, "scale", round(S, 4), "vbH", round((Y1 - Y0 + 1) * S, 1))

def path_for(ids):
    m = np.isin(lab, ids).astype(np.uint8)
    cnts, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
    d = []
    for c in cnts:
        if cv2.contourArea(c) < 2:
            continue
        eps = 0.0022 * cv2.arcLength(c, True)
        c = cv2.approxPolyDP(c, eps, True)
        pts = [(round((float(p[0][0]) - X0) * S, 1), round((float(p[0][1]) - Y0) * S, 1)) for p in c]
        d.append("M" + " L".join(f"{x} {y}" for x, y in pts) + " Z")
    return " ".join(d)

out = {k: [path_for(ids) for ids in v] for k, v in GROUPS.items()}
out["viewBox"] = [0, 0, 1000.0, round((Y1 - Y0 + 1) * S, 1)]
# map bbox inside the same lockup space, so the mark and wordmark line up
mb = json.load(open("outline.json"))["bbox_px"]
out["mapBox"] = [round((mb[0]-X0)*S,1), round((mb[1]-Y0)*S,1), round((mb[2]-mb[0]+1)*S,1), round((mb[3]-mb[1]+1)*S,1)]
json.dump(out, open("wordmark.json", "w"))
for k in ("fid", "africa", "rule", "tagline"):
    print(k, len(out[k]), "glyphs,", sum(len(p) for p in out[k]), "chars")
print("mapBox", out["mapBox"])
import numpy as np, cv2, json, math, io
from PIL import Image

a = np.array(Image.open("fid-logo-africa.png").convert("RGBA"))
rgb = a[..., :3].astype(int); al = a[..., 3]
R, G, B = rgb[..., 0], rgb[..., 1], rgb[..., 2]
gold = (R > 150) & (G > 110) & (B < 140) & (R - B > 60) & (G - B > 30) & (al > 128)
maroon = (R > 40) & (R < 180) & (G < 80) & (B < 90) & (al > 128)

# One coordinate space for the whole lockup, normalised to width 1000.
ys, xs = np.where((gold | maroon))
X0, Y0, X1, Y1 = xs.min(), ys.min(), xs.max(), ys.max()
S = 1000.0 / (X1 - X0 + 1)
VBH = round((Y1 - Y0 + 1) * S, 1)
def T(px, py): return (round((px - X0) * S, 1), round((py - Y0) * S, 1))
def fmt(v):
    s = f"{v:.1f}".rstrip("0").rstrip(".")
    return s or "0"

land = np.load("land_mask.npy").astype(np.uint8)
dots = json.load(open("dots.json"))["px"]
edges = json.load(open("edges.json"))["edges"]
word = json.load(open("wordmark.json"))

# ---- land outlines in lockup space ----
n, lab, stats, _ = cv2.connectedComponentsWithStats(land, 8)
comps = sorted(range(1, n), key=lambda i: -stats[i, cv2.CC_STAT_AREA])[:2]
LAND_D = []
for i in comps:
    cnts, _h = cv2.findContours((lab == i).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    c = max(cnts, key=cv2.contourArea)
    c = cv2.approxPolyDP(c, 0.0016 * cv2.arcLength(c, True), True)
    pts = [T(float(p[0][0]), float(p[0][1])) for p in c]
    LAND_D.append("M" + " L".join(f"{x} {y}" for x, y in pts) + " Z")

D = [[*T(cx, cy), round(r * S, 1)] for cx, cy, r in dots]
mb = json.load(open("outline.json"))["bbox_px"]
MAPBOX = [*T(mb[0], mb[1]), round((mb[2]-mb[0]+1)*S, 1), round((mb[3]-mb[1]+1)*S, 1)]

# Nairobi
LON_W, LON_E, LAT_N, LAT_S = -17.5, 51.4, 37.3, -34.8
w_px, h_px = mb[2]-mb[0]+1, mb[3]-mb[1]+1
nx = mb[0] + (36.82 - LON_W)/(LON_E - LON_W)*w_px
ny = mb[1] + (LAT_N - (-1.29))/(LAT_N - LAT_S)*h_px
NAIROBI = min(range(len(dots)), key=lambda i: (dots[i][0]-nx)**2 + (dots[i][1]-ny)**2)

L = []
A = L.append
A("/** Generated from public/brand/fid-logo-africa.png by scripts/extract-mark.py.")
A(" *  Do not hand-edit — regenerate if the logo artwork changes.")
A(" *")
A(" *  The 2026 lockup is different artwork from the dotted outline the old")
A(" *  mark was traced from: Africa is a filled silhouette with the gold")
A(" *  network inside it. Outline, nodes, edges and every wordmark glyph are")
A(" *  measured off the real file and share one coordinate space, so the")
A(" *  animation and the static logo are the same drawing.")
A(" */")
A("")
A("/** [x, y, r] in viewBox units. */")
A("export type Dot = readonly [number, number, number];")
A("/** [from, to] as indices into DOTS. */")
A("export type Edge = readonly [number, number];")
A("")
A(f'export const VIEWBOX = "0 0 1000 {fmt(VBH)}";')
A(f"export const VB_W = 1000;")
A(f"export const VB_H = {fmt(VBH)};")
A(f"/** [x, y, w, h] of the map inside the lockup. */")
A(f"export const MAP_BOX = [{', '.join(fmt(v) for v in MAPBOX)}] as const;")
A("")
A("export const COLORS = {")
A('  /** silhouette fill */ maroon: "#580F18",')
A('  /** wordmark */ ink: "#750006",')
A('  /** network + AFRICA */ gold: "#DFB04F",')
A("} as const;")
A("")
A("/** Mainland, then Madagascar. */")
A("export const LAND: readonly string[] = [")
for d in LAND_D: A(f'  "{d}",')
A("];")
A("")
A("export const DOTS: readonly Dot[] = [")
for i in range(0, len(D), 4):
    A("  " + ", ".join("[%s, %s, %s]" % (fmt(d[0]), fmt(d[1]), fmt(d[2])) for d in D[i:i+4]) + ",")
A("];")
A("")
A("export const EDGES: readonly Edge[] = [")
for i in range(0, len(edges), 8):
    A("  " + ", ".join("[%d, %d]" % (x, y) for x, y in edges[i:i+8]) + ",")
A("];")
A("")
A("/** The node nearest Nairobi — every signal in the mark starts here. */")
A(f"export const NAIROBI = {NAIROBI};")
A("")
A('/** "FID & Co." as 7 glyphs: F I D & C o . — counters included, so each')
A(" *  path needs fill-rule=\"evenodd\". */")
A("export const FID: readonly string[] = [")
for d in word["fid"]: A(f'  "{d}",')
A("];")
A("")
A('/** "AFRICA" as 6 glyphs. */')
A("export const AFRICA: readonly string[] = [")
for d in word["africa"]: A(f'  "{d}",')
A("];")
A("")
A(f'export const RULE = "{word["rule"][0]}";')
A("")
A(f'export const TAGLINE = "{word["tagline"][0]}";')
A("")

src = "\n".join(L)
io.open("logo-mark.ts", "w", encoding="utf-8").write(src)
print("VBH", VBH, "mapBox", MAPBOX, "NAIROBI", NAIROBI, "dots", len(D), "edges", len(edges))
print("bytes", len(src))
