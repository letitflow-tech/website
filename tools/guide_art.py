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
