"""Figures of the guide pages: bars, 100-square grids, dot grids and drawings, in the site's colours.

A figure is a dict in a guide section, {"figure": {"kind": ..., ...}}. Every figure carries its numbers as text
next to the shape (label and value), so a screen reader, the Markdown version and a search engine read the same
numbers as the eye. Shapes alone are aria-hidden. Values and labels come written from guides_content.py, never
formatted here, so French and English keep their own number style.

kinds:
- bars:   title, rows [[label, value, shown]], max, hi (indexes to colour), note, source
- waffle: title, items [[label, value per 100, shown]], source
- dots:   title, total, on, on_label, off_label, source
- svg:    svg (the drawing, aria-hidden), caption
"""
from math import floor


def strings(f):
    """The texts of a figure, for the list of studies quoted (links) and checks."""
    for k in ("title", "note", "source", "caption", "on_label", "off_label"):
        if f.get(k):
            yield f[k]
    for r in f.get("rows", []) + f.get("items", []):
        yield r[0]


def _bars(f, para):
    m = f["max"]
    hi = set(f.get("hi", []))
    rows = []
    for i, (label, v, shown) in enumerate(f["rows"]):
        w = max(0.6, 100 * v / m)
        rows.append(f'<div class="gbar{" gbar-hi" if i in hi else ""}"><span class="gbar-label">{para(label)}</span>'
                    f'<span class="gbar-track" aria-hidden="true"><span class="gbar-fill" style="width:{w:.1f}%"></span></span>'
                    f'<span class="gbar-val">{para(shown)}</span></div>')
    return '<div class="gbars">' + "".join(rows) + "</div>"


def _waffle(f, para):
    out = []
    for label, v, shown in f["items"]:
        full, part = floor(v), v - floor(v)
        cells = []
        for i in range(100):
            if i < full:
                cells.append('<i class="on"></i>')
            elif i == full and part > 0:
                cells.append(f'<i class="part" style="--p:{100 * part:.0f}%"></i>')
            else:
                cells.append("<i></i>")
        out.append(f'<div class="gwaf"><div class="gwaf-grid" aria-hidden="true">{"".join(cells)}</div>'
                   f'<p class="gwaf-val">{para(shown)}</p><p class="gwaf-label">{para(label)}</p></div>')
    return '<div class="gwafs">' + "".join(out) + "</div>"


def _dots(f, para):
    cells = '<i class="on"></i>' * f["on"] + "<i></i>" * (f["total"] - f["on"])
    return (f'<div class="gdots" aria-hidden="true">{cells}</div>'
            f'<p class="gkey"><span class="gkey-on" aria-hidden="true"></span>{para(f["on_label"])}</p>'
            f'<p class="gkey"><span class="gkey-off" aria-hidden="true"></span>{para(f["off_label"])}</p>')


def figure(f, para):
    """The HTML of one figure. para renders a text with its [label](url) links."""
    k = f["kind"]
    if k == "svg":
        return (f'  <figure class="gfig gfig-art"><div aria-hidden="true">{f["svg"]}</div>'
                f'<figcaption class="gfig-src">{para(f["caption"])}</figcaption></figure>')
    body = {"bars": _bars, "waffle": _waffle, "dots": _dots}[k](f, para)
    out = f'  <figure class="gfig"><figcaption class="gfig-title">{para(f["title"])}</figcaption>{body}'
    if f.get("note"):
        out += f'<p class="gfig-note">{para(f["note"])}</p>'
    if f.get("source"):
        out += f'<p class="gfig-src">{para(f["source"])}</p>'
    return out + "</figure>"


def hero(svg, caption, para):
    """The drawing at the top of a guide, under its title."""
    return (f'  <figure class="guide-hero"><div aria-hidden="true">{svg}</div>'
            f'<figcaption>{para(caption)}</figcaption></figure>')
