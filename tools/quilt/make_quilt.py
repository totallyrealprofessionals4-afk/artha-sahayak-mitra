"""Draws the embroidered artwork as thread data (one record per stitch).
Run: pip install shapely svgelements cairocffi fonttools brotli uharfbuzz && python3 make_quilt.py
Writes ../../src/assets/quilt/*.bin and layout.json. The website draws them with src/components/quilt/Quilt.tsx."""
import json, math, struct, sys, os
from svgelements import Path
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity as A

# thread colours, same order as COLORS in src/lib/quilt.ts
IV, SA, TE, RO, SG, SK, MA, TONE, DK = range(9)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../src/assets/quilt")

def P(d):
    polys = []
    for sub in Path(d).as_subpaths():
        sp = Path(sub); n = max(24, int(sp.length() / 3))
        polys.append(Polygon([(p.x, p.y) for p in (sp.point(i / n) for i in range(n))]).buffer(0))
    return unary_union(polys)
def L(d):
    sp = Path(d); n = max(8, int(sp.length() / 3))
    return LineString([(p.x, p.y) for p in (sp.point(i / n) for i in range(n + 1))])
C = lambda x, y, r: Point(x, y).buffer(r, 32)
E = lambda x, y, a, b, rot=0: A.rotate(A.scale(C(0, 0, 1), a, b), rot, origin=(0, 0)).buffer(0) if False else A.translate(A.rotate(A.scale(C(0, 0, 1), a, b), rot), x, y)
def spin(g, n, x, y, off=0): return [A.rotate(g, off + 360 / n * i, origin=(x, y)) for i in range(n)]

# A motif is a list of layers: ("fill", shape, colour, angle|None for echo) or ("line", line, colour)
F = lambda g, c, a=None: ("fill", g, c, a)
S = lambda g, c: ("line", g if not isinstance(g, str) else L(g), c)

def rupee(x, y, k, c):
    t = lambda d: A.translate(A.scale(L(d), k, k, origin=(0, 0)), x, y)
    return [S(t("M-14 -20 H14"), c), S(t("M-14 -9 H14"), c), S(t("M-14 -20 H-3 C12 -20 12 2 -3 2 H-14 L9 24"), c)]
def rupee_solid(x, y, k):
    parts = [L("M-14 -20 H15"), L("M-14 -8 H15"), L("M-14 -20 H-4 C13 -20 13 4 -4 4 H-13 L9 25")]
    return A.translate(A.scale(unary_union([p.buffer(3.3) for p in parts]), k, k, origin=(0, 0)), x, y)

def sun():
    m = [F(g, SA if i % 2 else TE, 360 / 20 * i) for i, g in enumerate(spin(P("M-13 -92 Q0 -150 13 -92 Z"), 20, 0, 0))]
    m += [F(C(0, 0, 86).difference(C(0, 0, 70)), IV), F(C(0, 0, 66), SA)]
    return m + [F(rupee_solid(0, -4, 1.9), MA, 0)]
def house():
    m = [F(P("M-150 128 Q0 108 150 128 L150 140 H-150 Z"), SG, 0)]
    m += [F(box(-98, 10, 98, 122), TE, 0)]
    m += [F(P("M-134 18 Q-70 -92 0 -92 Q70 -92 134 18 Q70 -14 0 -14 Q-70 -14 -134 18 Z"), SA)]
    m += [S("M-104 -2 Q-56 -72 0 -72 Q56 -72 104 -2", MA), S("M0 -92 V-120", IV), F(P("M0 -120 L26 -110 L0 -100 Z"), RO, 0)]
    m += [F(P("M-24 122 V62 Q0 36 24 62 V122 Z"), MA, 90), S("M-32 122 V58 Q0 26 32 58 V122", IV)]
    for x in (-66, 66): m += [F(box(x - 17, 44, x + 17, 80), IV, 0), S(f"M{x} 44 V80", MA), S(f"M{x-17} 62 H{x+17}", MA)]
    # mother and child in front
    m += [F(P("M-118 140 L-104 72 Q-92 58 -80 72 L-62 140 Z"), RO), S("M-84 68 L-108 138", SA), F(C(-92, 42, 19), HR), F(C(-92, 48, 14), SK2, 0)]
    m += [F(P("M-52 140 L-44 104 Q-36 96 -28 104 L-20 140 Z"), IV), F(C(-36, 82, 16), HR), F(C(-36, 87, 11), SK2, 0)]
    return m
def book():
    m = [F(P("M0 44 Q-60 8 -128 30 V-52 Q-60 -74 0 -36 Z"), IV, 12), F(P("M0 44 Q60 8 128 30 V-52 Q60 -74 0 -36 Z"), IV, -12)]
    m += [S("M0 -36 V46", MA), F(P("M-136 38 Q-60 18 0 56 Q60 18 136 38 L136 50 Q60 32 0 70 Q-60 32 -136 50 Z"), TE)]
    for y in (-36, -20, -4): m += [S(f"M-108 {y} Q-62 {y-14} -20 {y+12}", SK), S(f"M108 {y} Q62 {y-14} 20 {y+12}", SK)]
    m += [F(P("M0 -58 Q-34 -86 0 -140 Q34 -86 0 -58 Z"), SA), F(P("M0 -66 Q-13 -82 0 -106 Q13 -82 0 -66 Z"), TE)]
    return m + [S(L(f"M{math.cos(a)*62:.0f} {-94-math.sin(a)*58:.0f} L{math.cos(a)*84:.0f} {-94-math.sin(a)*80:.0f}"), SA) for a in (0.1, .75, 2.39, 3.04)]
def heart():
    h = P("M0 92 C-120 14 -112 -84 -50 -84 C-20 -84 -4 -64 0 -48 C4 -64 20 -84 50 -84 C112 -84 120 14 0 92 Z")
    cross = unary_union([box(-13, -46, 13, 34), box(-40, -19, 40, 7)])
    m = [F(h.difference(cross.buffer(7)), TE), F(cross, IV, 0), ("line", LineString(h.buffer(9).exterior), SA)]
    for sx in (-1, 1):
        m += [S(f"M{sx*20} 104 Q{sx*66} 112 {sx*98} 72", SG)]
        for t in ((54, 104, 40), (82, 86, 20)): m += [F(E(sx * t[0], t[1] + 10, 17, 7, sx * -t[2]), SG, sx * -t[2])]
    return m
def umbrella():
    top = P("M-130 0 Q-124 -104 0 -112 Q124 -104 130 0 Q104 -22 78 0 Q52 -22 26 0 Q0 -22 -26 0 Q-52 -22 -78 0 Q-104 -22 -130 0 Z")
    cuts = [P("M0 -118 Q-150 -90 -132 6 H-78 Q-84 -80 0 -118 Z"), P("M0 -118 Q-80 -80 -78 6 H-26 Q-30 -80 0 -118 Z"), P("M0 -118 Q-30 -80 -26 6 H26 Q30 -80 0 -118 Z"), P("M0 -118 Q80 -80 78 6 H26 Q30 -80 0 -118 Z"), P("M0 -118 Q150 -90 132 6 H78 Q84 -80 0 -118 Z")]
    m = [F(top.intersection(c), col, a) for c, col, a in zip(cuts, (SA, IV, SA, IV, SA), (60, 75, 90, 105, 120))]
    m += [F(L("M0 -14 V84 Q0 108 22 106 Q40 104 38 88").buffer(4.5), TE), S("M0 -114 V-130", IV)]
    # grandparents below
    m += [F(P("M-92 126 L-82 66 Q-70 52 -58 66 L-46 126 Z"), IV), S("M-62 62 L-86 124", MA), F(C(-70, 36, 19), GR), F(C(-70, 42, 13), SK2, 0)]
    m += [F(P("M52 126 L58 66 Q72 52 86 66 L92 126 Z"), SK), F(C(72, 38, 18), GR), F(C(72, 41, 14), SK2, 0), S("M102 72 V126", SA)]
    return m
def pot():
    body = P("M-44 -52 C-120 -30 -112 92 0 96 C112 92 120 -30 44 -52 Z")
    m = [F(body, TE), F(P("M-54 -72 Q0 -86 54 -72 L44 -50 Q0 -38 -44 -50 Z"), MA, 0)]
    m += [F(body.intersection(box(-130, 6, 130, 40)), IV, 0)]
    m += [F(E(x, 23, 9, 13), MA, 90) for x in range(-72, 73, 24)]
    m += [S("M-78 0 Q0 -12 78 0", SA), S("M-74 48 Q0 62 74 48", SA)]
    m += [F(C(0, -114, 31), SA), F(rupee_solid(0, -114, .78), MA, 0)]
    return m + [S("M-40 -104 V-124", SA), S("M40 -104 V-124", SA), S("M-54 -94 V-106", SA), S("M54 -94 V-106", SA)]
def phone():
    m = [F(box(-58, -104, 58, 104).buffer(8), IV), F(box(-48, -80, 48, 76), DK, 0), F(C(0, 93, 8), SA)]
    m += [F(box(-40, -64, 30, -32).union(P("M-40 -40 L-50 -20 L-20 -34 Z")), RO, 0), S("M-28 -54 H18", IV), S("M-28 -43 H6", IV)]
    m += [S("M12 -150 V8 Q12 46 -16 42 Q-38 36 -30 12", SA), F(P("M-42 26 L-29 -4 L-16 24 L-29 14 Z"), SA, 0)]
    return m + [F(P("M92 -58 L140 24 H44 Z"), SA, 0), S("M92 -28 V-2", MA), F(C(92, 11, 4.5), MA)]
def shield():
    out = P("M0 -122 Q50 -96 104 -92 Q112 30 0 112 Q-112 30 -104 -92 Q-50 -96 0 -122 Z")
    tick = L("M-38 -6 L-10 26 L44 -40").buffer(9)
    inner = out.buffer(-24).difference(tick.buffer(6))
    m = [F(out.difference(out.buffer(-15)), SA), F(inner.intersection(box(-200, -200, 0, 200)), TE, 35), F(inner.intersection(box(0, -200, 200, 200)), RO, -35)]
    return m + [F(tick, IV, 0), ("line", LineString(out.buffer(10).exterior), SK)]
def papers():
    back = A.rotate(box(-62, -104, 78, 84), 9, origin=(0, 0)); front = A.rotate(box(-86, -96, 60, 104), -3, origin=(0, 0))
    m = [F(back.difference(front.buffer(5)), SA), F(front, IV, 84)]
    for i, y in enumerate((-58, -8, 42)):
        t = L(f"M-66 {y} L-54 {y+13} L-32 {y-14}").buffer(5)
        m += [F(t, SG if i < 2 else TE, 0), S(f"M-12 {y-6} H40", SK), S(f"M-12 {y+8} H24", SK)]
    return m + [F(A.rotate(C(56, 88, 27), 0), MA), F(rupee_solid(56, 88, .62), SA, 0)]
def purse():
    body = P("M-108 -34 H108 Q120 -34 120 -20 V78 Q120 94 104 94 H-104 Q-120 94 -120 78 V-20 Q-120 -34 -108 -34 Z")
    flap = P("M36 6 H128 V54 H36 Q14 54 14 30 Q14 6 36 6 Z")
    m = [F(P("M-92 -92 H62 V-40 H-92 Z"), SG, 0), F(C(-15, -66, 13), IV), F(P("M-60 -70 L84 -96 L96 -40 H-60 Z").difference(P("M-97 -97 H67 V-36 H-97 Z")), SK, 0)]
    m += [F(body.difference(flap.buffer(5)), TE, 0), F(flap, SA, 0), F(C(42, 30, 9), MA)]
    return m + [S("M-104 -16 H100", IV), S("M-104 78 H100", IV)]
def boat():
    m = [F(P("M-150 12 Q-120 60 -60 64 H60 Q122 60 158 -4 Q90 30 0 30 Q-90 30 -150 12 Z"), TE), S("M-138 12 Q0 48 148 0", SA)]
    m += [F(P("M-88 24 Q-84 -34 -36 -34 Q12 -34 16 28 Z"), SA, 90), S("M-60 24 Q-56 -24 -52 -30", MA), S("M-14 26 Q-16 -20 -22 -31", MA)]
    m += [F(L("M58 32 V-128").buffer(3.4), IV, 90), F(P("M50 -122 Q-50 -92 -28 -44 Q20 -52 50 -46 Z"), IV, 0), F(P("M66 -118 Q126 -88 128 -30 Q96 -40 66 -36 Z"), RO, 0)]
    return m + [F(P("M88 26 L94 -4 Q102 -12 110 -4 L118 20 Z"), SK), F(C(102, -24, 13), SK2, 0), S("M118 -14 L152 62", IV)]
def fish(c=SA, d=TE):
    b = P("M-60 0 Q-20 -38 34 -12 L62 -32 Q54 0 62 32 L34 12 Q-20 38 -60 0 Z")
    return [F(b.intersection(box(-70, -50, -30, 50)), IV), F(b.intersection(box(-30, -50, 30, 50)), c, 70), F(b.intersection(box(30, -50, 70, 50)), d, 0), F(C(-42, -3, 4.5), DK, 0)]
def lotus():
    m = []
    for a, c in ((-66, RO), (66, RO), (-40, IV), (40, IV), (-19, RO), (19, RO), (0, IV)):
        m.append(F(A.rotate(P("M0 0 Q-24 -40 0 -84 Q24 -40 0 0 Z"), a, origin=(0, 0)), c, 90 + a))
    return m + [F(P("M-64 6 Q0 30 64 6 Q0 -10 -64 6 Z"), SG)]
def palm():
    m = [F(P("M-6 120 Q-16 20 8 -60 L16 -58 Q2 24 10 120 Z"), TE, 0)]
    for a in (-100, -62, -24, 18, 58, 98): m.append(F(A.rotate(P("M0 0 Q-20 -44 0 -96 Q20 -44 0 0 Z"), a, origin=(0, 0)), SG if a % 4 else SK, 90 + a) if False else F(A.translate(A.rotate(P("M0 0 Q-17 -44 0 -92 Q17 -44 0 0 Z"), a, origin=(0, 0)), 12, -58), SG, 90 + a))
    return m + [F(C(4, -48, 7), SA), F(C(20, -48, 7), SA)]
def flower(c=RO): return [F(g, c, 90 + 60 * i) for i, g in enumerate(spin(P("M0 -6 Q-12 -20 0 -34 Q12 -20 0 -6 Z"), 6, 0, 0))] + [F(C(0, 0, 6), SA)]
def kalka():
    b = P("M0 60 C-60 40 -52 -40 0 -44 C34 -46 44 -14 22 -4 C40 -40 8 -30 -4 -16 C-22 10 20 40 0 60 Z")
    return [F(b, SA), ("line", LineString(b.buffer(8).exterior), IV)] if b.geom_type == "Polygon" else [F(b, SA)]

# ---- pictures that belong to one theme
def star(n=8, r=34, q=15, c=SA, d=IV):
    pts = [(math.cos(math.pi * i / n) * (r if i % 2 == 0 else q), math.sin(math.pi * i / n) * (r if i % 2 == 0 else q)) for i in range(2 * n)]
    return [F(Polygon(pts), c), F(C(0, 0, 5), d)]
def arch():
    # a carved window with a lattice, seen on old havelis
    o = P("M-62 120 V-20 Q-62 -44 -44 -50 Q-44 -74 -20 -82 Q-16 -100 0 -116 Q16 -100 20 -82 Q44 -74 44 -50 Q62 -44 62 -20 V120 Z")
    i = A.translate(A.scale(o, .72, .8, origin=(0, 120)), 0, -10)
    m = [F(box(-78, 120, 78, 134), TE, 0), F(o.difference(i), SA)]
    for k in range(-150, 190, 30):
        for a, b in ((k, 1), (k, -1)):
            ln = LineString([(-60, a), (60, a + 120 * b)]).intersection(i.buffer(-4))
            for g in (ln.geoms if hasattr(ln, "geoms") else [ln]):
                if g.geom_type == "LineString" and g.length > 14: m.append(S(g, IV))
    return m + [F(C(0, -128, 8), TE)]
def diya():
    return [F(P("M-62 0 Q-40 44 0 44 Q40 44 62 0 Q0 18 -62 0 Z"), TE), S("M-66 -4 Q0 16 66 -4", SA), F(P("M0 -4 Q-26 -30 0 -84 Q26 -30 0 -4 Z"), SA), F(P("M0 -10 Q-10 -26 0 -48 Q10 -26 0 -10 Z"), IV, 0)]
def kite():
    b = P("M0 -96 L62 -18 L0 60 L-62 -18 Z")
    q = [box(-90, -120, 0, -18), box(0, -120, 90, -18), box(-90, -18, 0, 90), box(0, -18, 90, 90)]
    m = [F(b.intersection(x), c, a) for x, c, a in zip(q, (SA, RO, IV, TE), (-52, 52, 52, -52))]
    m += [S("M0 62 Q26 86 -4 108 Q-28 128 8 150", IV)]
    return m + [F(P(f"M{x} {y} L{x-16} {y-9} L{x-16} {y+9} Z").union(P(f"M{x} {y} L{x+16} {y-9} L{x+16} {y+9} Z")), c, 0) for x, y, c in ((10, 88, RO), (-14, 122, SA))]
def paperboat():
    return [F(P("M-70 8 L70 8 L42 44 H-42 Z"), IV, 0), F(P("M-34 4 L0 -58 V4 Z"), SA, 0), F(P("M4 4 V-58 L36 4 Z"), RO, 0)]
def bridge():
    # a long suspension of threads between two towers
    m = [S("M-190 40 H190", IV), S("M-190 48 H190", TE)]
    for x in (-96, 96): m += [F(box(x - 9, -74, x + 9, 72), SA, 90), F(box(x - 15, -82, x + 15, -72), RO, 0)]
    m += [S("M-96 -70 Q0 86 96 -70", IV), S("M-96 -70 Q-140 20 -190 38", IV), S("M96 -70 Q140 20 190 38", IV)]
    for x in range(-76, 77, 19): m.append(S(f"M{x} {8 - (x / 96) ** 2 * 70:.0f} V36", SK))
    return m
def dancer(x, flip=1, c=IV):
    # Warli figures: two triangles, a head and lifted arms
    t = lambda d: A.translate(A.scale(P(d), flip, 1, origin=(0, 0)), x, 0)
    l = lambda d: A.translate(A.scale(L(d), flip, 1, origin=(0, 0)), x, 0)
    return [F(t("M-20 -44 H20 L0 -4 Z"), c, 0), F(t("M-3 -14 H3 L24 42 H-24 Z"), c, 0), F(C(x, -60, 10), c), S(l("M20 -44 L36 -24 L44 -46"), c), S(l("M-20 -44 L-36 -24 L-44 -6"), c), S(l("M-10 42 L-16 78 L-26 80"), c), S(l("M10 42 L20 66 L10 80"), c)]
def warli(): return dancer(-46) + dancer(46, -1, SA)
def fort():
    m = [F(P("M-170 90 L-150 10 H150 L170 90 Z"), TE, 0)]
    m += [F(unary_union([box(x, -8, x + 20, 12) for x in range(-150, 150, 40)]), IV, 0)]
    for x in (-150, 150): m += [F(P(f"M{x-40} 92 L{x-30} -34 H{x+30} L{x+40} 92 Z"), SA, 0), F(unary_union([box(x + d, -50, x + d + 14, -32) for d in (-30, -7, 16)]), IV, 0)]
    return m + [F(P("M-28 90 V44 Q-26 18 0 4 Q26 18 28 44 V90 Z"), MA, 90), S("M-34 88 V42 Q-30 12 0 -4 Q30 12 34 42 V88", IV)]
def lamp():
    m = [F(E(0, 122, 46, 12), SA, 0), F(box(-6, -40, 6, 114), SA, 90)]
    for y, w in ((-44, 48), (10, 34), (64, 26)): m += [F(P(f"M{-w-6} {y-4} H{w+6} Q{w-6} {y+26} 0 {y+28} Q{-w+6} {y+26} {-w-6} {y-4} Z"), RO, 0), F(P(f"M{-w+8} {y-3} q-9 -14 0 -30 q9 16 0 30 Z"), IV, 90), F(P(f"M{w-8} {y-3} q-9 -14 0 -30 q9 16 0 30 Z"), IV, 90)]
    return m + [F(P("M0 -46 Q-18 -70 0 -104 Q18 -70 0 -46 Z"), SA)]
def chinar(k=1):
    pts = []
    for i, (a, r) in enumerate(((90, 62), (68, 30), (44, 74), (20, 34), (-4, 78), (-22, 34), (-48, 56), (-74, 24))):
        pts.append((a, r))
    full = [(r * math.cos(math.radians(a)), r * math.sin(math.radians(a))) for a, r in ([(-90, 92)] + [(-90 + d, r) for d, r in ((14, 42), (36, 84), (54, 38), (80, 80), (104, 36), (130, 58), (158, 22))])]
    left = [(-x, y) for x, y in reversed(full[1:])]
    g = Polygon(full + left).buffer(0)
    m = [F(g, TE), S("M0 24 V74", SA)]
    for a in (-90, -54, -126, -10, -170): m.append(S(L(f"M0 18 L{math.cos(math.radians(a))*56:.0f} {math.sin(math.radians(a))*56:.0f}"), SA))
    return [(l[0], A.scale(l[1], k, k, origin=(0, 0)), *l[2:]) for l in m]
def pine():
    m = [F(box(-6, 88, 6, 124), TE, 90)]
    for i, (y, w) in enumerate(((30, 62), (-22, 48), (-68, 34))): m.append(F(P(f"M0 {y-58} L{w} {y+60} Q0 {y+44} {-w} {y+60} Z"), SG if i % 2 == 0 else SK, None))
    return m
def peaks():
    m = [F(P("M-230 90 L-120 -50 L-20 90 Z"), SK, 38), F(P("M230 90 L128 -40 L30 90 Z"), SK, -38), F(P("M-130 90 L0 -104 L130 90 Z"), RO, 0)]
    m += [F(P("M-40 -44 L0 -104 L40 -44 L20 -54 L8 -36 L-8 -54 L-22 -38 Z"), IV, 0), F(P("M-146 -17 L-120 -50 L-96 -17 L-112 -24 L-124 -10 Z"), IV, 0), F(P("M104 -9 L128 -40 L152 -9 L136 -16 L124 -2 Z"), IV, 0)]
    return m
def shikara():
    m = [F(P("M-170 0 Q-120 44 0 44 Q120 44 176 -8 Q100 18 0 18 Q-100 18 -170 0 Z"), TE), S("M-164 -2 Q0 32 168 -8", SA)]
    m += [F(P("M-66 -58 Q0 -84 66 -58 L58 -44 H-58 Z"), RO, 0), S("M-56 -42 V16", IV), S("M56 -42 V16", IV), S("M-20 -42 V18", IV), S("M20 -42 V18", IV)]
    return m + [F(P("M100 14 L106 -18 Q114 -26 122 -18 L128 10 Z"), SK), F(C(114, -36, 12), SK2, 0), S("M130 -28 L160 56", IV)]

FONTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../src/assets/fonts")
def word(text, font, rtl=False, size=200, colour=None):
    """A language's own name, shaped by HarfBuzz and filled with satin rows."""
    import io, uharfbuzz as hb
    from fontTools.ttLib import TTFont
    f = TTFont(font); f.flavor = None; b = io.BytesIO(); f.save(b)
    face = hb.Face(b.getvalue()); hf = hb.Font(face); buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties(); hb.shape(hf, buf)
    k = size / face.upem; x = y = 0; shape = []
    for i, p in zip(buf.glyph_infos, buf.glyph_positions):
        assert i.codepoint, f"missing letter in {text}"
        path = []
        hf.draw_glyph(i.codepoint, PEN, path)
        rings = [Polygon(r).buffer(0) for r in path if len(r) > 2]
        # even-odd: counters are cut out
        g = Polygon()
        for r in sorted(rings, key=lambda r: -r.area): g = g.symmetric_difference(r) if g.contains(r.representative_point()) else g.union(r)
        shape.append(A.translate(g, x + p.x_offset, y + p.y_offset)); x += p.x_advance; y += p.y_advance
    g = A.scale(unary_union(shape), k, -k, origin=(0, 0)); x0, y0, x1, y1 = g.bounds
    g = A.translate(g, -(x0 + x1) / 2, -(y0 + y1) / 2)
    return [("fill", g, IV if colour is None else colour, None), ("line", None, SA, g)]
def _curve(path, pts):
    a = path[-1][-1]
    for i in range(1, 9):
        t = i / 8
        if len(pts) == 2: path[-1].append(tuple((1 - t) ** 2 * a[j] + 2 * t * (1 - t) * pts[0][j] + t * t * pts[1][j] for j in (0, 1)))
        else: path[-1].append(tuple((1 - t) ** 3 * a[j] + 3 * t * (1 - t) ** 2 * pts[0][j] + 3 * t * t * (1 - t) * pts[1][j] + t ** 3 * pts[2][j] for j in (0, 1)))
def _pen():
    import uharfbuzz as hb
    d = hb.DrawFuncs()
    d.set_move_to_func(lambda x, y, p: p.append([(x, y)])); d.set_line_to_func(lambda x, y, p: p[-1].append((x, y)))
    d.set_quadratic_to_func(lambda a, b, x, y, p: _curve(p, [(a, b), (x, y)])); d.set_cubic_to_func(lambda a, b, c, e, x, y, p: _curve(p, [(a, b), (c, e), (x, y)])); d.set_close_path_func(lambda p: None)
    return d
PEN = _pen()
NAMES = dict(
    bn=("বাংলা", f"{FONTS}/anek-bangla-700.woff2", 250), hi=("हिंदी", f"{FONTS}/anek-devanagari-700.woff2", 250), en=("English", f"{FONTS}/anek-latin-700.woff2", 172),
    mr=("मराठी", f"{FONTS}/anek-devanagari-700.woff2", 240), ks=("کٲشُر", os.path.join(os.path.dirname(os.path.abspath(__file__)), "fonts/noto-naskh-arabic-arabic-700-normal.woff2"), 230))
def name(code):
    text, font, size = NAMES[code]; w = word(text, font, size=size)
    return [w[0]], w[1][3]

SK2, GR, HR = 9, 10, 11  # skin, grey hair, dark hair
ART = dict(sun=sun, house=house, book=book, heart=heart, umbrella=umbrella, pot=pot, phone=phone, shield=shield, papers=papers, purse=purse, boat=boat, fish=fish, lotus=lotus, palm=palm, flower=flower, star=star, arch=arch, diya=diya, kite=kite, paperboat=paperboat, bridge=bridge, warli=warli, fort=fort, lamp=lamp, chinar=chinar, pine=pine, peaks=peaks, shikara=shikara, **{f'name_{k}': (lambda k=k: name(k)[0]) for k in NAMES})

STEP, GAP, ROW = 7.6, 2.5, 4.2
def polys(g): return [p for p in (g.geoms if hasattr(g, "geoms") else [g]) if p.geom_type == "Polygon" and p.area > 6]
def along(line, col, step=STEP, gap=GAP, phase=0):
    n = line.length; pitch = step + gap
    if n < step: return []
    k = max(1, round((n - phase) / pitch)); pitch = (n - phase) / k; out = []
    for i in range(k):
        a = phase + i * pitch; p, q = line.interpolate(a), line.interpolate(min(n, a + pitch - gap))
        out.append(((p.x + q.x) / 2, (p.y + q.y) / 2, math.atan2(q.y - p.y, q.x - p.x), math.hypot(q.x - p.x, q.y - p.y), col))
    return out
def echo(g, col, row=ROW, first=ROW * .45, **k):
    out, d, r = [], first, 0
    while True:
        rings = polys(g.buffer(-d))
        if not rings: break
        for p in rings:
            for ring in (p.exterior, *p.interiors): out += along(LineString(ring), col, phase=(r % 2) * 0, **k)
        d += row; r += 1
    return out
def hatch(g, col, ang, row=ROW):
    g0 = A.rotate(g.buffer(-1.6), -ang, origin=(0, 0))
    if g0.is_empty: return []
    x0, y0, x1, y1 = g0.bounds; out = []; y = y0 + row * .4; r = 0; pitch = STEP + GAP
    while y < y1:
        cut = LineString([(x0 - 1, y), (x1 + 1, y)]).intersection(g0)
        for seg in (cut.geoms if hasattr(cut, "geoms") else [cut]):
            if seg.geom_type != "LineString" or seg.length < 3: continue
            a, b = seg.coords[0][0], seg.coords[-1][0]; x = a - ((a + (r % 2) * pitch / 2) % pitch)
            while x < b:
                s, e = max(a, x), min(b, x + STEP)
                if e - s > 2.6:
                    c, si = math.cos(math.radians(ang)), math.sin(math.radians(ang)); mx = (s + e) / 2
                    out.append((mx * c - y * si, mx * si + y * c, math.radians(ang), e - s, col))
                x += pitch
        y += row; r += 1
    return out
def stitch(layers, x, y, k, rot=0):
    out, shape = [], []
    move = lambda g: A.translate(A.scale(A.rotate(g, rot, origin=(0, 0)), k, k, origin=(0, 0)), x, y)
    for i, l in enumerate(layers):
        g = move(l[1])
        if l[0] == "line": out += along(g, l[2]); shape.append(g.buffer(3)); continue
        later = [move(m[1]).buffer(1.2) for m in layers[i + 1:] if m[0] == "fill"]
        later += [move(m[1]).buffer(2.6) for m in layers[i + 1:] if m[0] == "line"]
        shape.append(g); vis = g.difference(unary_union(later)) if later else g
        for p in polys(vis): out += echo(p, l[2]) if l[3] is None else hatch(p, l[2], l[3] + rot)
    return out, unary_union(shape).buffer(1)

def scene(name, W, H, placed, clear, river=None, border=True, fade=None, tone_row=13, label=None, edge="tri", swap=None, cells=()):
    placed = [(swap[i[0]][0], i[1], i[2], i[3] * swap[i[0]][1], *i[4:5], *([i[5]] if len(i) > 5 else [])) if swap and i[0] in swap and not (len(i) > 5 and i[5]) else i for i in placed]
    clear = list(clear)
    groups, shapes, meta = [], [], []
    for art, door, x, y, w, h in cells:
        # as large as the patch allows, leaving room for two lines of label
        b = unary_union([l[1] for l in ART[art]()]).bounds; room = h - label - 26
        k = min((w - 44) / (b[2] - b[0]), room / (b[3] - b[1]))
        placed = [*placed, (art, x + w / 2 - k * (b[0] + b[2]) / 2, y + 18 + room / 2 - k * (b[1] + b[3]) / 2, k, 0, door)]
    clear += [(x, y, x + w, y + h) for _, _, x, y, w, h in cells]
    where = {c[1]: [c[2], c[3], c[2] + c[4], c[3] + c[5]] for c in cells}
    for item in placed:
        art, x, y, k = item[:4]; rot = item[4] if len(item) > 4 else 0; door = item[5] if len(item) > 5 else None
        st, sh = stitch(ART[art](*(item[6] if len(item) > 6 else ())), x, y, k, rot)
        groups.append(st); shapes.append(sh)
        meta.append(dict(art=art, n=len(st), **({"door": door, "box": where[door]} if door else {})))
    if label and not cells:
        for m, sh in zip(meta, shapes):
            if "door" in m:
                cx, by = (sh.bounds[0] + sh.bounds[2]) / 2, sh.bounds[3]
                clear.append((cx - label[0], by, cx + label[0], by + label[1]))
    solid = unary_union(shapes); blocked = unary_union([solid.buffer(7)] + [box(*b) for b in clear])
    back = []; frame = box(26, 26, W - 26, H - 26) if border else box(4, 4, W - 4, H - 4)
    if border:
        for d, c in ((12, SA), (20, IV), (52, IV), (60, SA)): back += along(LineString(box(d, d, W - d, H - d).exterior), c)
        nx, ny = round((W - 72) / 32), round((H - 72) / 32); tri = []
        def unit(p, q, inn, out, vert):
            m = (p + q) / 2; w = q - p; o = (lambda a, b: (b, a)) if vert else (lambda a, b: (a, b)); d = out - inn
            if edge == "arch": return Polygon([o(m + w * .42 * math.cos(t), inn + d * math.sin(t)) for t in [math.pi * i / 10 for i in range(11)]])
            if edge == "diamond": return Polygon([o(m, out), o(q - 5, (inn + out) / 2), o(m, inn), o(p + 5, (inn + out) / 2)])
            if edge == "step": return Polygon([o(p + 2, inn), o(p + 2, inn + d * .36), o(p + 8, inn + d * .36), o(p + 8, inn + d * .7), o(m - 4, inn + d * .7), o(m - 4, out), o(m + 4, out), o(m + 4, inn + d * .7), o(q - 8, inn + d * .7), o(q - 8, inn + d * .36), o(q - 2, inn + d * .36), o(q - 2, inn)])
            if edge == "wave": return Polygon([o(p + w * i / 10, inn + d * (.0 + .55 * (1 + math.sin(2 * math.pi * i / 10)) / 2)) for i in range(11)] + [o(p + w * i / 10, inn + d * (.5 + .55 * (1 + math.sin(2 * math.pi * i / 10)) / 2)) for i in range(10, -1, -1)])
            return Polygon([o(p, inn), o(m, out), o(q, inn)])
        for i in range(nx):
            a = 36 + (W - 72) * i / nx; b = 36 + (W - 72) * (i + 1) / nx
            tri += [unit(a, b, 47, 25, 0), unit(a, b, H - 47, H - 25, 0)]
        for i in range(ny):
            a = 36 + (H - 72) * i / ny; b = 36 + (H - 72) * (i + 1) / ny
            tri += [unit(a, b, 47, 25, 1), unit(a, b, W - 47, W - 25, 1)]
        for i, t in enumerate(tri): back += hatch(t, TE if (i // 2) % 2 else SA, 0)
        frame = box(68, 68, W - 68, H - 68)
    if river:
        x0, x1, ys = river
        for j, y in enumerate(ys):
            pts = [(x, y + 7 * math.sin(x / 34 + j * 1.3)) for x in range(x0, x1, 4)]
            ln = LineString(pts).intersection(frame).difference(blocked)
            for g in (ln.geoms if hasattr(ln, "geoms") else [ln]): back += along(g, SK if j % 3 else SG, 13, 5)
        blocked = blocked.union(box(x0, min(ys) - 14, x1, max(ys) + 14))
    # tone-on-tone ripples that follow the motifs, as on a real kantha
    d = 14
    while d < max(W, H):
        ring = solid.buffer(d).boundary.intersection(frame).difference(blocked); tot = 0
        for g in (ring.geoms if hasattr(ring, "geoms") else [ring]):
            if g.geom_type != "LineString": continue
            tot += g.length
            for s in along(g, TONE, 10, 7):
                if fade is None or s[0] > fade[1] or (s[0] > fade[0] and ((round(s[0]) * 7919 + round(s[1]) * 104729) % 100) / 100 < (s[0] - fade[0]) / (fade[1] - fade[0])): back.append(s)
        if ring.is_empty: break
        d += tone_row
    allst = back + [s for g in groups for s in g]
    with open(f"{OUT}/{name}.bin", "wb") as f:
        for x, y, a, l, c in allst:
            f.write(struct.pack("<HHBB", max(0, min(65535, round(x * 32))), max(0, min(65535, round(y * 32))), round((a % math.pi) / math.pi * 255) & 255, (max(0, min(15, round(l))) << 4) | c))
    print(name, len(back), len(allst), "stitches", os.path.getsize(f"{OUT}/{name}.bin") // 1024, "KB")
    return dict(w=W, h=H, back=len(back), groups=meta)

def main():
    os.makedirs(OUT, exist_ok=True); out = {}
    THEMES = {"": ("tri", None), "-sand": ("arch", dict(palm=("arch", .82), lotus=("diya", .9), flower=("star", .9))),
        "-aurora": ("wave", dict(palm=("kite", .9), lotus=("paperboat", .9), flower=("star", .8))),
        "-deccan": ("step", dict(palm=("lamp", .82), flower=("star", .8))),
        "-mist": ("diamond", dict(palm=("pine", .9), flower=("chinar", .42)))}
    for tag, (edge, swap) in THEMES.items():
        # Six big pictures, each on its own patch. The patches themselves are real buttons drawn by the page.
        doors = [("house", "family"), ("umbrella", "pension"), ("heart", "health"), ("book", "study"), ("pot", "saving"), ("phone", "scam")]
        out["wide" + tag] = scene("wide" + tag, 1600, 860, [
            ("boat", 790, 734, .46), ("fish", 960, 748, .8), ("fish", 1345, 757, .74, 0, None, (IV, RO)), ("fish", 420, 754, .7, 180, None, (RO, SA)), ("lotus", 1462, 772, .72), ("lotus", 1150, 776, .6), ("lotus", 170, 776, .66)],
            clear=[(68, 68, 600, 680)], river=(68, 1532, [694, 710, 726, 742, 758, 774, 790]), fade=(560, 600), edge=edge, swap=swap,
            cells=[(*d, 600 + 314 * (i % 3), 78 + 308 * (i // 3), 296, 290) for i, d in enumerate(doors)], label=62)
        out["tall" + tag] = scene("tall" + tag, 1000, 1312, [], clear=[], edge=edge, swap=swap,
            cells=[(*d, 80 + 430 * (i % 2), 80 + 390 * (i // 2), 410, 372) for i, d in enumerate(doors)], label=128)
    # the language chooser: a name in its own script, and the picture that unfolds around it
    AROUND = dict(
        bn=[("house", 210, 470, .86), ("boat", 742, 508, .72), ("lotus", 478, 560, .7), ("palm", 870, 372, .7), ("sun", 500, 138, .46), ("fish", 250, 128, .7), ("fish", 760, 128, .7, 180), ("flower", 118, 300, .8), ("flower", 882, 205, .7)],
        hi=[("arch", 170, 432, 1.1), ("arch", 830, 432, 1.1), ("diya", 500, 520, 1.15), ("sun", 500, 138, .46), ("star", 270, 118, 1.1), ("star", 730, 118, 1.1), ("star", 330, 520, .8), ("star", 670, 520, .8), ("star", 118, 190, .7), ("star", 882, 190, .7)],
        en=[("bridge", 500, 498, 1.1), ("kite", 160, 236, .95, -14), ("kite", 850, 220, .8, 16), ("paperboat", 190, 556, .8), ("paperboat", 816, 566, .66), ("sun", 500, 142, .48), ("star", 330, 116, .8), ("star", 690, 124, .8), ("star", 116, 420, .7), ("star", 884, 420, .7)],
        mr=[("fort", 500, 520, .82), ("sun", 500, 138, .46), ("warli", 196, 500, .96), ("warli", 804, 500, .96), ("lamp", 142, 236, .98), ("lamp", 858, 236, .98), ("star", 300, 128, .8), ("star", 700, 128, .8)],
        ks=[("peaks", 500, 124, .62), ("shikara", 500, 548, .84), ("chinar", 170, 262, .82, -12), ("chinar", 838, 262, .82, 14), ("pine", 130, 500, .8), ("pine", 872, 500, .8), ("chinar", 262, 486, .4, 30), ("chinar", 742, 486, .4, -24)])
    EDGE = dict(bn="tri", hi="arch", en="wave", mr="step", ks="diamond")
    EMBLEM = dict(bn=("house", 1.2, 176), hi=("arch", 1.25, 176), en=("kite", 1.25, 146), mr=("warli", 1.75, 164), ks=("chinar", 1.7, 160))
    for code in NAMES:
        art, k, y = EMBLEM[code]; out["emblem-" + code] = scene("emblem-" + code, 380, 340, [(art, 190, y, k)], [], border=False, tone_row=900)
        out["name-" + code] = scene("name-" + code, 520, 260, [(f"name_{code}", 260, 130, .92)], [], border=False, tone_row=900)
        out["cloth-" + code] = scene("cloth-" + code, 1000, 660, [(f"name_{code}", 500, 318, 1.0)] + AROUND[code], [], edge=EDGE[code])
    for a, (w, h, k, x, y) in dict(house=(400, 320, 1.15, 200, 160), book=(400, 320, 1.25, 200, 195), phone=(400, 320, .95, 175, 180), boat=(400, 320, 1.15, 196, 190), umbrella=(400, 320, 1.1, 196, 160), pot=(400, 320, 1.2, 200, 172), heart=(400, 320, 1.2, 200, 155), sun=(400, 320, 1.0, 200, 160), lotus=(400, 320, 1.7, 200, 210), shield=(400, 320, 1.15, 200, 165), papers=(400, 320, 1.2, 200, 158), purse=(400, 320, 1.2, 200, 160)).items():
        out[a] = scene(a, w, h, [(a, x, y, k)], [], border=False)
    json.dump(out, open(f"{OUT}/layout.json", "w"), separators=(",", ":"))
main()
