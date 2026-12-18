"""Drawings of the guide pages, in the site's colours (Website/css/styles.css, --navy, --blue, --draw-*).

Each function takes the words of one language and returns an SVG string. The drawings are aria-hidden on the
page: their caption, written in guides_content.py, says what they show.
"""
NAVY, BLUE, INK3, PALE, MIST = "#00195b", "#0163d5", "#55658c", "#c9d6ee", "#f3f6fb"
RED, TOOTH, ROOT, GUM, CROWN = "#db211f", "#fffaf0", "#d8c7a6", "#f6d6dc", "#d7e6fb"
FONT = "font-family=\"Archivo, Arial, sans-serif\""


def _crown(x, y, s=1.0):
    """A molar crown, centred on (x, y)."""
    pts = [(-35, -10), (-28, -28), (-14, -18), (0, -30), (14, -18), (28, -28), (35, -10), (32, 22)]
    d = "M" + " L".join(f"{x + s * a:.0f},{y + s * b:.0f}" for a, b in pts)
    d += f" Q{x:.0f},{y + 32 * s:.0f} {x - 32 * s:.0f},{y + 22 * s:.0f} Z"
    return f'<path d="{d}" fill="{CROWN}" stroke="{NAVY}" stroke-width="3" stroke-linejoin="round"/>'


def remakes_loop(w):
    """The way of a crown: impression, lab, try-in, and the way back when it is refused.
    w: {"imp", "imp2", "lab", "lab2", "try", "try2", "back"}"""
    cy, r = 175, 70
    xs = (130, 360, 590)
    out = [f'<svg viewBox="0 0 720 340" xmlns="http://www.w3.org/2000/svg" {FONT}>',
           f'<rect width="720" height="340" rx="18" fill="{MIST}"/>',
           '<defs><marker id="ah-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
           f'<path d="M0,0 L10,5 L0,10 Z" fill="{BLUE}"/></marker>'
           '<marker id="ah-r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
           f'<path d="M0,0 L10,5 L0,10 Z" fill="{RED}"/></marker>'
           f'<clipPath id="cl-t"><circle cx="{xs[2]}" cy="{cy}" r="{r - 3}"/></clipPath></defs>']
    for x in xs:
        out.append(f'<circle cx="{x}" cy="{cy}" r="{r}" fill="#fff" stroke="{PALE}" stroke-width="3"/>')
    for a, b in ((xs[0], xs[1]), (xs[1], xs[2])):
        out.append(f'<line x1="{a + r + 8}" y1="{cy}" x2="{b - r - 14}" y2="{cy}" stroke="{BLUE}" stroke-width="5" marker-end="url(#ah-b)"/>')
    # impression: a tray with its material, a tooth printed in it
    x = xs[0]
    out.append(f'<path d="M{x - 42},{cy - 5} L{x - 42},{cy + 18} Q{x - 42},{cy + 42} {x},{cy + 42} Q{x + 42},{cy + 42} {x + 42},{cy + 18} L{x + 42},{cy - 5} Z" fill="#9fd9fb" stroke="{NAVY}" stroke-width="3" stroke-linejoin="round"/>')
    out.append(f'<path d="M{x - 16},{cy - 5} L{x - 12},{cy + 20} L{x + 12},{cy + 20} L{x + 16},{cy - 5} Z" fill="{MIST}" stroke="{NAVY}" stroke-width="2"/>')
    out.append(f'<path d="M{x + 42},{cy + 2} L{x + 58},{cy - 30}" stroke="{NAVY}" stroke-width="6" stroke-linecap="round"/>')
    # lab: a new crown
    out.append(_crown(xs[1], cy, 1.2))
    # try-in: the crown stays above the tooth, the edge stays open
    x = xs[2]
    out.append(f'<g clip-path="url(#cl-t)"><path d="M{x - 70},{cy + 32} Q{x},{cy + 22} {x + 70},{cy + 32} L{x + 70},{cy + 80} L{x - 70},{cy + 80} Z" fill="{GUM}"/>'
               f'<path d="M{x - 26},{cy + 2} L{x + 26},{cy + 2} L{x + 32},{cy + 80} L{x - 32},{cy + 80} Z" fill="{TOOTH}" stroke="{ROOT}" stroke-width="3"/></g>')
    out.append(_crown(x, cy - 30, 1.0))
    for sx in (-1, 1):
        out.append(f'<line x1="{x + sx * 24}" y1="{cy - 6}" x2="{x + sx * 34}" y2="{cy - 6}" stroke="{RED}" stroke-width="4" stroke-linecap="round"/>')
    for x, a, b in ((xs[0], w["imp"], w["imp2"]), (xs[1], w["lab"], w["lab2"]), (xs[2], w["try"], w["try2"])):
        out.append(f'<text x="{x}" y="{cy + r + 36}" text-anchor="middle" font-size="26" font-weight="700" fill="{NAVY}">{a}</text>')
        out.append(f'<text x="{x}" y="{cy + r + 62}" text-anchor="middle" font-size="20" fill="{INK3}">{b}</text>')
    top = cy - r - 8
    out.append(f'<path d="M{xs[2]},{top} Q{xs[1]},{top - 130} {xs[0]},{top}" fill="none" stroke="{RED}" stroke-width="5" stroke-dasharray="12 8" marker-end="url(#ah-r)"/>')
    out.append(f'<text x="{xs[1]}" y="{top - 22}" text-anchor="middle" font-size="22" font-weight="700" fill="{RED}">{w["back"]}</text>')
    out.append("</svg>")
    return "".join(out)


def _tooth(cx, lift):
    """A prepared tooth in its gum with a crown, the crown lifted by `lift` px. The margin is at y = 170."""
    m = 170
    g = [f'<path d="M{cx - 58},{m} L{cx - 44},{m + 120} L{cx + 44},{m + 120} L{cx + 58},{m} Z" fill="{TOOTH}" stroke="{ROOT}" stroke-width="3"/>',
         f'<path d="M{cx - 50},{m} L{cx - 38},{m - 90} Q{cx},{m - 104} {cx + 38},{m - 90} L{cx + 50},{m} Z" fill="{TOOTH}" stroke="{ROOT}" stroke-width="3"/>',
         f'<path d="M{cx - 110},{m + 22} Q{cx - 70},{m + 10} {cx - 56},{m + 16} L{cx - 50},{m + 120} L{cx - 110},{m + 120} Z" fill="{GUM}"/>',
         f'<path d="M{cx + 110},{m + 22} Q{cx + 70},{m + 10} {cx + 56},{m + 16} L{cx + 50},{m + 120} L{cx + 110},{m + 120} Z" fill="{GUM}"/>']
    y = m - lift
    g.append(f'<path d="M{cx - 58},{y} L{cx - 60},{y - 95} L{cx - 40},{y - 125} L{cx - 18},{y - 108} L{cx},{y - 128} L{cx + 18},{y - 108} L{cx + 40},{y - 125} L{cx + 60},{y - 95} L{cx + 58},{y} '
             f'L{cx + 50},{y} L{cx + 38},{y - 90} Q{cx},{y - 104} {cx - 38},{y - 90} L{cx - 50},{y} Z" fill="{CROWN}" stroke="{NAVY}" stroke-width="3" stroke-linejoin="round"/>')
    return "".join(g)


def margin_fit(w):
    """Two crowns on the same tooth: one that closes at the margin, one that stays open.
    w: {"good", "bad", "margin", "gap"}"""
    a, b, m = 190, 530, 170
    out = [f'<svg viewBox="0 0 720 380" xmlns="http://www.w3.org/2000/svg" {FONT}>',
           f'<rect width="720" height="380" rx="18" fill="{MIST}"/>', _tooth(a, 0), _tooth(b, 16)]
    out.append(f'<circle cx="{a + 58}" cy="{m}" r="7" fill="{BLUE}"/>')
    out.append(f'<line x1="{a + 64}" y1="{m - 4}" x2="{a + 128}" y2="{m - 40}" stroke="{BLUE}" stroke-width="3"/>')
    out.append(f'<text x="{a + 134}" y="{m - 42}" font-size="22" font-weight="700" fill="{BLUE}">{w["margin"]}</text>')
    for sx in (-1, 1):
        out.append(f'<rect x="{b + sx * 54 - (8 if sx > 0 else 0)}" y="{m - 16}" width="12" height="16" fill="{RED}" opacity="0.85"/>')
    out.append(f'<circle cx="{b + 58}" cy="{m - 8}" r="22" fill="none" stroke="{RED}" stroke-width="3"/>')
    out.append(f'<line x1="{b + 78}" y1="{m - 18}" x2="{b + 110}" y2="{m - 52}" stroke="{RED}" stroke-width="3"/>')
    out.append(f'<text x="{b + 112}" y="{m - 56}" font-size="22" font-weight="700" fill="{RED}" text-anchor="middle">{w["gap"]}</text>')
    out.append(f'<text x="{a}" y="352" text-anchor="middle" font-size="24" font-weight="700" fill="{NAVY}">{w["good"]}</text>')
    out.append(f'<text x="{b}" y="352" text-anchor="middle" font-size="24" font-weight="700" fill="{RED}">{w["bad"]}</text>')
    out.append("</svg>")
    return "".join(out)


# ---- realistic section drawings (a molar cut front to back: enamel, dentin, pulp, roots, bone, gum) ----
ENAMEL_A, ENAMEL_B, DENTIN, DENTIN_LINE = "#fffdf6", "#efe6cf", "#f1e0bb", "#b9a47c"
PULP, BONE_A, BONE_B = "#e9b2a4", "#f2eadb", "#e3d6bd"
CER_A, CER_B, CER_LINE = "#ffffff", "#dfe6f1", "#7d8eab"
GUM_A, GUM_B, GUM_LINE = "#f6bcc6", "#e8909f", "#d9788a"

_CROWN = [(-46, 0), (-55, -38), (-50, -78), (-36, -102), (-20, -96), (-6, -86), (8, -94), (28, -104), (48, -84), (56, -40), (46, 0)]
_ROOTS = [(46, 0), (44, 50), (40, 110), (30, 150), (20, 128), (10, 60), (0, 52), (-10, 60), (-20, 128), (-30, 150), (-42, 110), (-46, 50), (-46, 0)]
_STUMP = [(-46, 0), (-43, -8), (-36, -14), (-31, -58), (-18, -70), (0, -72), (18, -70), (31, -58), (36, -14), (43, -8), (46, 0)]
_PULP = [(-14, -48), (0, -54), (14, -48), (16, -10), (22, 60), (26, 128), (21, 130), (10, 64), (0, 44), (-10, 64), (-21, 130), (-26, 128), (-22, 60), (-16, -10)]


def _pt(cx, m, s, p):
    return cx + s * p[0], m + s * p[1]


def _smooth(pts, closed):
    """A smooth path through the points (Catmull-Rom turned into cubic Beziers)."""
    n = len(pts)
    d = f"M{pts[0][0]:.1f},{pts[0][1]:.1f}"
    last = n if closed else n - 1
    for i in range(last):
        p0 = pts[(i - 1) % n] if (closed or i > 0) else pts[0]
        p1, p2 = pts[i], pts[(i + 1) % n]
        p3 = pts[(i + 2) % n] if (closed or i + 2 < n) else pts[-1]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d + (" Z" if closed else "")


def _defs(k):
    return (f'<defs><linearGradient id="{k}en" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{ENAMEL_A}"/><stop offset="1" stop-color="{ENAMEL_B}"/></linearGradient>'
            f'<linearGradient id="{k}ce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{CER_A}"/><stop offset="1" stop-color="{CER_B}"/></linearGradient>'
            f'<linearGradient id="{k}gu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GUM_A}"/><stop offset="1" stop-color="{GUM_B}"/></linearGradient>'
            f'<linearGradient id="{k}bo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{BONE_A}"/><stop offset="1" stop-color="{BONE_B}"/></linearGradient></defs>')


def _natural(k, i, cx, m, s):
    """A natural molar: enamel crown over dentin, pulp, two roots."""
    out = [tuple(_pt(cx, m, s, p)) for p in _CROWN[:-1] + _ROOTS]
    d = _smooth(out, True)
    cid = f"{k}n{i}"
    return (f'<clipPath id="{cid}"><path d="{d}"/></clipPath>'
            f'<path d="{d}" fill="{DENTIN}"/>'
            f'<g clip-path="url(#{cid})"><path d="{_smooth([tuple(_pt(cx, m, s, p)) for p in _CROWN], False)} Z" fill="url(#{k}en)"/>'
            f'<path d="{_smooth([tuple(_pt(cx, m, s, p)) for p in _PULP], True)}" fill="{PULP}" opacity="0.75"/></g>'
            f'<path d="{d}" fill="none" stroke="{DENTIN_LINE}" stroke-width="{2 * s:.1f}"/>')


def _crowned(k, cx, m, s, lift):
    """A prepared molar (stump and roots) with a ceramic crown, the crown lifted by `lift` px."""
    tooth = [tuple(_pt(cx, m, s, p)) for p in _STUMP[:-1] + _ROOTS]
    d = _smooth(tooth, True)
    cr = [(x, y - lift) for x, y in (_pt(cx, m, s, p) for p in _CROWN)]
    hx, hy = _pt(cx, m, s, (-30, -78))
    return (f'<path d="{d}" fill="{DENTIN}" stroke="{DENTIN_LINE}" stroke-width="{2 * s:.1f}"/>'
            f'<path d="{_smooth([tuple(_pt(cx, m, s, p)) for p in _PULP[3:-3]], True)}" fill="{PULP}" opacity="0.6"/>'
            f'<path d="{_smooth(cr, False)} Z" fill="url(#{k}ce)" stroke="{CER_LINE}" stroke-width="{2 * s:.1f}" stroke-linejoin="round"/>'
            f'<ellipse cx="{hx:.1f}" cy="{hy - lift:.1f}" rx="{9 * s:.1f}" ry="{18 * s:.1f}" fill="#fff" opacity="0.7" transform="rotate(-18 {hx:.1f} {hy - lift:.1f})"/>')


def _ground(k, xs, m, s, gum_y, papilla, width, height):
    """Bone behind the roots, and the gum in front, its edge rising between the teeth."""
    by = m + 34 * s
    bone = f'<path d="M0,{by + 10:.0f} ' + " ".join(f"Q{x:.0f},{by - 14:.0f} {x + 62 * s:.0f},{by + 6:.0f}" for x in xs) + f' L{width},{by:.0f} L{width},{height} L0,{height} Z" fill="url(#{k}bo)"/>'
    pts = [(0, gum_y + 6)]
    for x in xs:
        pts += [(x - 62 * s, gum_y - papilla), (x - 46 * s, gum_y + 2), (x, gum_y + 6), (x + 46 * s, gum_y + 2)]
    pts += [(xs[-1] + 62 * s, gum_y - papilla), (width, gum_y + 6)]
    top = _smooth(pts, False)
    gum = (f'<path d="{top} L{width},{m + 44 * s:.0f} Q{width / 2:.0f},{m + 52 * s:.0f} 0,{m + 44 * s:.0f} Z" fill="url(#{k}gu)"/>'
           f'<path d="{top}" fill="none" stroke="{GUM_LINE}" stroke-width="2"/>')
    return bone, gum


def crown_hidden_gap(w):
    """Three molars, the middle one crowned. The gum hides its edge, a loupe shows the gap under it.
    w: {"label"}"""
    k, W, H, m, s, lift = "hg", 720, 400, 230, 1.0, 10
    xs = (235, 360, 485)
    bone, gum = _ground(k, xs, m, s, m - 14, 22, W, H)
    teeth = _natural(k, 0, xs[0], m, s) + _crowned(k, xs[1], m, s, lift) + _natural(k, 2, xs[2], m, s)
    lx, ly, r = xs[1] + 46, m - 4, 40
    out = [f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" {FONT}>', _defs(k),
           f'<rect width="{W}" height="{H}" rx="18" fill="{MIST}"/>', bone, teeth, gum,
           f'<clipPath id="{k}lo"><circle cx="{lx}" cy="{ly}" r="{r}"/></clipPath>',
           f'<g clip-path="url(#{k}lo)"><rect x="{lx - r}" y="{ly - r}" width="{2 * r}" height="{2 * r}" fill="{MIST}"/>{bone}{teeth}'
           f'<path d="M{lx - 1},{m - lift} L{lx + 1},{m}" stroke="{RED}" stroke-width="5"/></g>',
           f'<circle cx="{lx}" cy="{ly}" r="{r}" fill="none" stroke="{NAVY}" stroke-width="4"/>',
           f'<line x1="{lx + r * 0.7:.0f}" y1="{ly + r * 0.7:.0f}" x2="{lx + r * 1.25:.0f}" y2="{ly + r * 1.25:.0f}" stroke="{NAVY}" stroke-width="9" stroke-linecap="round"/>',
           f'<path d="M{lx + 2},{m - lift / 2} L{lx + 16},{m - lift / 2}" stroke="{RED}" stroke-width="3"/>',
           f'<line x1="{lx + r - 8}" y1="{ly - r + 8}" x2="560" y2="66" stroke="{RED}" stroke-width="2.5"/>',
           f'<text x="560" y="56" font-size="22" font-weight="700" fill="{RED}" text-anchor="middle">{w["label"]}</text>',
           "</svg>"]
    return "".join(out)


def margin_fit_real(w):
    """The same crowned molar twice: the crown closes at the margin, or stays open.
    w: {"good", "bad", "margin", "gap"}"""
    k, W, H, m, s = "mf", 720, 420, 200, 0.95
    a, b = 190, 530
    out = [f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" {FONT}>', _defs(k),
           f'<rect width="{W}" height="{H}" rx="18" fill="{MIST}"/>']
    bone, gum = _ground(k, (a, b), m, s, m + 6, 6, W, H - 44)
    out += [bone, _crowned(k, a, m, s, 0), _crowned(k, b, m, s, 12), gum]
    ex = a + 46 * s
    out.append(f'<circle cx="{ex:.0f}" cy="{m}" r="6" fill="{BLUE}"/>')
    out.append(f'<line x1="{ex + 6:.0f}" y1="{m - 4}" x2="{ex + 70:.0f}" y2="{m - 52}" stroke="{BLUE}" stroke-width="3"/>')
    out.append(f'<text x="{ex + 74:.0f}" y="{m - 56}" font-size="22" font-weight="700" fill="{BLUE}">{w["margin"]}</text>')
    for sx in (-1, 1):
        x = b + sx * 45 * s
        out.append(f'<line x1="{x:.0f}" y1="{m - 12}" x2="{x:.0f}" y2="{m}" stroke="{RED}" stroke-width="5"/>')
    gx = b + 46 * s
    out.append(f'<circle cx="{gx:.0f}" cy="{m - 6}" r="20" fill="none" stroke="{RED}" stroke-width="3"/>')
    out.append(f'<line x1="{gx + 18:.0f}" y1="{m - 14}" x2="{gx + 62:.0f}" y2="{m - 56}" stroke="{RED}" stroke-width="3"/>')
    out.append(f'<text x="{gx + 66:.0f}" y="{m - 60}" font-size="22" font-weight="700" fill="{RED}" text-anchor="middle">{w["gap"]}</text>')
    out.append(f'<text x="{a}" y="{H - 14}" text-anchor="middle" font-size="24" font-weight="700" fill="{NAVY}">{w["good"]}</text>')
    out.append(f'<text x="{b}" y="{H - 14}" text-anchor="middle" font-size="24" font-weight="700" fill="{RED}">{w["bad"]}</text>')
    out.append("</svg>")
    return "".join(out)
