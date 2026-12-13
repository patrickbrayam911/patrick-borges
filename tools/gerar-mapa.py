"""Desenha o mapa ilustrativo da cidade usado no site (SVG, sem dados de terceiros).

Bairros são células de Voronoi, cada uma com a sua malha de ruas num ângulo próprio; as bordas entre bairros
viram avenidas. Por cima: parques com lago, um rio com pontes e uma via rápida amarela.
O mapa não é geograficamente exato: é uma ilustração. Os rótulos ficam no HTML, para usar a fonte do site.

uso: python -I tools/gerar-mapa.py src/assets/mapa.svg
"""
import math
import random
import sys

W, H = 2400, 1600
SEED = 7  # muda o desenho inteiro; o site posiciona pinos em % deste quadro

C = {
    "terra": "#EEF1EB", "quadra": "#E3E8E0", "rua": "#FFFFFF", "contorno": "#D3D9CF",
    "agua": "#A6D0EE", "agua_borda": "#8DBFE3", "parque": "#C8E4B8", "parque_borda": "#B5D8A3",
    "via": "#FFE7A3", "via_borda": "#E8C877", "trilho": "#A3ABA2",
}

rnd = random.Random(SEED)


def clip_half(poly, a, b, c):
    """Mantém a parte do polígono com a*x + b*y <= c (Sutherland-Hodgman)."""
    out = []
    n = len(poly)
    for i in range(n):
        p, q = poly[i], poly[(i + 1) % n]
        fp = a * p[0] + b * p[1] - c
        fq = a * q[0] + b * q[1] - c
        if fp <= 0:
            out.append(p)
        if (fp < 0) != (fq < 0) and fp != fq:
            t = fp / (fp - fq)
            out.append((p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])))
    return out


def voronoi(seeds, margin=200):
    cells = []
    box = [(-margin, -margin), (W + margin, -margin), (W + margin, H + margin), (-margin, H + margin)]
    for i, s in enumerate(seeds):
        poly = box[:]
        for j, t in enumerate(seeds):
            if i == j:
                continue
            a, b = t[0] - s[0], t[1] - s[1]
            m = ((s[0] + t[0]) / 2, (s[1] + t[1]) / 2)
            poly = clip_half(poly, a, b, a * m[0] + b * m[1])
            if not poly:
                break
        cells.append(poly)
    return cells


def smooth_path(pts, closed=False):
    """Catmull-Rom -> curvas de Bézier cúbicas."""
    if closed:
        pts = pts[-1:] + pts + pts[:2]
    else:
        pts = pts[:1] + pts + pts[-1:]
    d = f"M{pts[1][0]:.1f},{pts[1][1]:.1f}"
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d + (" Z" if closed else "")


def blob(cx, cy, r, n=9, jit=0.22):
    pts = []
    for k in range(n):
        ang = 2 * math.pi * k / n + rnd.uniform(-0.15, 0.15)
        rr = r * (1 + rnd.uniform(-jit, jit))
        pts.append((cx + rr * math.cos(ang), cy + rr * math.sin(ang) * 0.78))
    return pts


def poly_d(poly):
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in poly) + " Z"


def grid_lines(poly, ang_deg, spacing, offset):
    """Linhas paralelas cobrindo o polígono (o recorte fica a cargo do clipPath)."""
    xs = [p[0] for p in poly]
    ys = [p[1] for p in poly]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    r = math.hypot(max(xs) - min(xs), max(ys) - min(ys)) / 2 + spacing
    a = math.radians(ang_deg)
    ux, uy = math.cos(a), math.sin(a)      # direção da rua
    nx, ny = -uy, ux                        # normal
    lines = []
    k = -r + offset
    while k <= r:
        px, py = cx + nx * k, cy + ny * k
        lines.append((px - ux * r, py - uy * r, px + ux * r, py + uy * r))
        k += spacing
    return lines


def main(out):
    # bairros: sementes numa grade com variação
    seeds = []
    for gy in range(4):
        for gx in range(5):
            seeds.append((
                (gx + 0.5) * W / 5 + rnd.uniform(-150, 150),
                (gy + 0.5) * H / 4 + rnd.uniform(-110, 110),
            ))
    cells = voronoi(seeds)
    angles = [-34, -21, -9, 0, 7, 16, 27, 38, 51]

    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
             f'<rect width="{W}" height="{H}" fill="{C["terra"]}"/>', "<defs>"]
    for i, poly in enumerate(cells):
        parts.append(f'<clipPath id="b{i}"><path d="{poly_d(poly)}"/></clipPath>')
    parts.append("</defs>")

    # quadras e ruas de cada bairro
    for i, poly in enumerate(cells):
        ang = rnd.choice(angles)
        s1, s2 = rnd.uniform(56, 74), rnd.uniform(92, 128)
        parts.append(f'<g clip-path="url(#b{i})">')
        parts.append(f'<path d="{poly_d(poly)}" fill="{C["quadra"]}"/>')
        d = ""
        for x1, y1, x2, y2 in grid_lines(poly, ang, s1, rnd.uniform(0, s1)):
            d += f"M{x1:.0f},{y1:.0f}L{x2:.0f},{y2:.0f}"
        for x1, y1, x2, y2 in grid_lines(poly, ang + 90, s2, rnd.uniform(0, s2)):
            d += f"M{x1:.0f},{y1:.0f}L{x2:.0f},{y2:.0f}"
        parts.append(f'<path d="{d}" stroke="{C["rua"]}" stroke-width="7" fill="none"/>')
        parts.append("</g>")

    # rio
    rio = [(-80, 250), (360, 330), (720, 255), (1060, 430), (1430, 385), (1770, 600), (2080, 560), (2480, 760)]
    rio_d = smooth_path(rio)
    parts.append(f'<path d="{rio_d}" stroke="{C["agua_borda"]}" stroke-width="34" fill="none" stroke-linecap="round"/>')
    parts.append(f'<path d="{rio_d}" stroke="{C["agua"]}" stroke-width="28" fill="none" stroke-linecap="round"/>')

    # avenidas = bordas entre bairros (por cima do rio: pontes)
    seen = set()
    d_av = ""
    for poly in cells:
        for k in range(len(poly)):
            p, q = poly[k], poly[(k + 1) % len(poly)]
            key = tuple(sorted(((round(p[0]), round(p[1])), (round(q[0]), round(q[1])))))
            if key in seen:
                continue
            seen.add(key)
            d_av += f"M{p[0]:.0f},{p[1]:.0f}L{q[0]:.0f},{q[1]:.0f}"
    parts.append(f'<path d="{d_av}" stroke="{C["contorno"]}" stroke-width="22" fill="none" stroke-linecap="round"/>')
    parts.append(f'<path d="{d_av}" stroke="{C["rua"]}" stroke-width="16" fill="none" stroke-linecap="round"/>')

    # parques e lago por cima das avenidas (as avenidas terminam na borda do parque)
    parques = [(560, 1180, 230), (1880, 380, 160), (1520, 1230, 95), (300, 420, 110)]
    for cx, cy, r in parques:
        parts.append(f'<path d="{smooth_path(blob(cx, cy, r), True)}" fill="{C["parque"]}" '
                     f'stroke="{C["parque_borda"]}" stroke-width="3"/>')
    parts.append(f'<path d="{smooth_path(blob(590, 1190, 105, 8, 0.28), True)}" fill="{C["agua"]}" '
                 f'stroke="{C["agua_borda"]}" stroke-width="3"/>')

    # linha de trem
    trem = smooth_path([(-80, 980), (500, 900), (980, 1010), (1500, 960), (2480, 1080)])
    parts.append(f'<path d="{trem}" stroke="{C["trilho"]}" stroke-width="5" fill="none"/>')
    parts.append(f'<path d="{trem}" stroke="{C["terra"]}" stroke-width="3" stroke-dasharray="14 14" fill="none"/>')

    # via rápida (amarela)
    via = smooth_path([(2480, 1290), (2000, 1110), (1640, 1380), (1100, 1470), (520, 1560), (-80, 1500)])
    parts.append(f'<path d="{via}" stroke="{C["via_borda"]}" stroke-width="30" fill="none" stroke-linecap="round"/>')
    parts.append(f'<path d="{via}" stroke="{C["via"]}" stroke-width="22" fill="none" stroke-linecap="round"/>')
    via2 = smooth_path([(1690, -80), (1640, 300), (1700, 760), (1650, 1120), (1760, 1680)])
    parts.append(f'<path d="{via2}" stroke="{C["via_borda"]}" stroke-width="30" fill="none" stroke-linecap="round"/>')
    parts.append(f'<path d="{via2}" stroke="{C["via"]}" stroke-width="22" fill="none" stroke-linecap="round"/>')

    parts.append("</svg>")
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(parts))
    print("ok:", out)


if __name__ == "__main__":
    main(sys.argv[1])
