"""Markdown version of each language page and each guide page, for agents (run by build_site.py after the pages are built).

Writes Website/index.md and Website/<lang>/index.md from the built HTML, so the text is always the page's own text,
and puts <link rel="alternate" type="text/markdown"> in each page's head. The edge function
netlify/edge-functions/markdown.js serves the file to a request that asks for text/markdown.
Left out: the drawings, the before/after slider, the calendar and the form controls, which only work in a browser.
"""
import json
import re
from pathlib import Path
from urllib.parse import urljoin

from bs4 import BeautifulSoup, Comment, NavigableString, Tag

SITE = Path(__file__).resolve().parent.parent / "Website"
BASE = "https://letitflow.tech/"
LANGS = ["en", "fr", "de", "es", "it", "ro"]
SKIP_TAGS = {"script", "style", "svg", "template", "noscript", "input", "textarea", "select", "button", "label", "dialog", "form"}
SKIP_CLASSES = {"cmp", "cases", "cmp-legend", "quip", "sr-only", "wf-fig", "countdown-blocks", "countdown-label", "booking-head",
                "booking-body", "booking-done", "dock-close"}
BLOCK = {"p", "h1", "h2", "h3", "h4", "ul", "ol", "li", "details", "summary", "blockquote", "div", "section", "article",
         "header", "footer", "main", "nav", "aside", "picture", "figure", "figcaption", "address", "table"}


def page_url(lang):
    return BASE if lang == "en" else f"{BASE}{lang}/"


def skipped(el, top=False):
    if el.name in SKIP_TAGS or el.get("aria-hidden") == "true" or (el.has_attr("hidden") and not top):
        return True
    return bool(SKIP_CLASSES & set(el.get("class") or []))


def inl(c, base, in_link=False):
    """Markdown for one node inside a line of text."""
    if isinstance(c, Comment):
        return ""
    if isinstance(c, NavigableString):
        return str(c)
    if not isinstance(c, Tag) or skipped(c):
        return ""
    if c.name == "br":
        return "\n"
    if c.name == "img":
        if in_link:
            return c.get("alt", "")
        return figure_img(c, base)
    if c.name == "a" and c.get("href"):
        text = squash(inline(c, base, True)).replace("\n", " ")
        href = c["href"] if c["href"].startswith(("http", "mailto:")) else urljoin(base, c["href"])
        return f"[{text}]({href})" if text else ""
    if c.name in ("strong", "b"):
        t = squash(inline(c, base, in_link)); return f"**{t}**" if t else ""
    if c.name in ("em", "i"):
        t = squash(inline(c, base, in_link)); return f"*{t}*" if t else ""
    return inline(c, base, in_link)


def figure_img(img, base):
    """A guide figure (its alt text describes it for readers who cannot see it) as a Markdown image, other images dropped."""
    src, alt = img.get("src", ""), squash(img.get("alt", "")).replace("\n", " ")
    return f"![{alt}]({urljoin(base, src)})" if alt and src.startswith("/img/guides/") else ""


def inline(el, base, in_link=False):
    return "".join(inl(c, base, in_link) for c in el.children)


def squash(t):
    return re.sub(r"[ \t\r\f\v]*\n[ \t\r\f\v]*", "\n", re.sub(r"[ \t\r\f\v]+", " ", t)).strip()


def has_block(el):
    return any(isinstance(c, Tag) and c.name in BLOCK and not skipped(c) for c in el.children)


def blocks(el, base, top=False):
    """Markdown blocks (strings) for an element."""
    if skipped(el, top):
        return []
    n = el.name
    if n == "img":
        t = figure_img(el, base); return [t] if t else []
    if n == "picture":
        return []
    if "gbar" in (el.get("class") or []):   # one bar of a chart: its label, then its value
        lab, val = el.find(class_="gbar-label"), el.find(class_="gbar-val")
        return [f"{squash(inline(lab, base))}: {squash(inline(val, base))}"] if lab and val else []
    if "footer-map" in (el.get("class") or []):   # the address is a link to the map: the address, then the link
        cta = el.find(class_="footer-map-cta"); label = squash(cta.get_text()) if cta else "Map"
        if cta: cta.extract()
        return [squash(inline(el, base)), f"[{label}]({el['href']})"]
    if n in ("h1", "h2", "h3", "h4"):
        t = squash(inline(el, base)).replace("\n", " ")
        return [f"{'#' * int(n[1])} {t}"] if t else []
    if n == "li" and "fact" in (el.get("class") or []):
        num = el.find(class_="fact-num"); text = el.find(class_="fact-text")
        out = [f"**{squash(inline(num, base))}** {squash(inline(text, base))}"]
        for cls in ("fact-lif", "fact-src"):
            p = el.find(class_=cls)
            if p: out.append(squash(inline(p, base)))
        return out
    if n in ("ul", "ol"):
        items = [c for c in el.find_all("li", recursive=False) if not skipped(c)]
        if items and not any(has_block(li) for li in items):
            lines = [squash(inline(li, base)).replace("\n", " ") for li in items]
            return ["\n".join(f"- {t}" for t in lines if t)]
        return [b for li in items for b in blocks(li, base)]
    if n == "table":   # a pipe table, caption first
        out = []
        cap = el.find("caption")
        if cap: out.append(squash(inline(cap, base)).replace("\n", " "))
        rows = [[squash(inline(c, base)).replace("\n", " ").replace("|", "/") for c in tr.find_all(["th", "td"])]
                for tr in el.find_all("tr")]
        if rows:
            lines = ["| " + " | ".join(rows[0]) + " |", "|" + "---|" * len(rows[0])]
            lines += ["| " + " | ".join(r) + " |" for r in rows[1:]]
            out.append("\n".join(lines))
        return out
    if n == "details":
        out = []
        s = el.find("summary")
        if s: out.append("### " + squash(inline(s, base)).replace("\n", " "))
        for c in el.children:
            if isinstance(c, Tag) and c is not s: out += blocks(c, base)
        return out
    if n in BLOCK and has_block(el):
        out = []
        for c in el.children:
            if isinstance(c, Tag):
                out += blocks(c, base)
            elif str(c).strip() and not isinstance(c, Comment):
                out.append(squash(str(c)))
        return out
    t = squash(inl(el, base))
    return [t] if t else []


def to_markdown(html, lang, url=None):
    soup = BeautifulSoup(html, "lxml")
    url = url or page_url(lang)
    title = soup.title.get_text(strip=True) if soup.title else ""
    desc = soup.find("meta", attrs={"name": "description"})
    q = lambda v: json.dumps(v, ensure_ascii=False)   # a JSON string is a valid YAML string
    head = ["---", f"title: {q(title)}", f"description: {q(desc['content'] if desc else '')}", f"url: {url}", f"language: {lang}", "---"]
    body = []
    for part in [soup.find("main")] + soup.find_all(class_="dock-panel") + [soup.find("footer")]:
        if part: body += blocks(part, url, top=True)
    md = "\n".join(head) + "\n\n" + "\n\n".join(b for b in body if b.strip()) + "\n"
    return re.sub(r"\n{3,}", "\n\n", md)


def link_tag(lang):
    return f'  <link rel="alternate" type="text/markdown" href="{"/" if lang == "en" else f"/{lang}/"}index.md"/>'


def add_link(html, lang):
    html = re.sub(r'  <link rel="alternate" type="text/markdown" href="[^"]*"/>\n', "", html)
    m = re.search(r'  <link rel="ard"[^>]*/>\n', html)
    assert m, "no ard link in the head"
    return html[:m.end()] + link_tag(lang) + "\n" + html[m.end():]


def build():
    for lang in LANGS:
        page = SITE / "index.html" if lang == "en" else SITE / lang / "index.html"
        html = add_link(page.read_text(encoding="utf8"), lang)
        page.write_text(html, encoding="utf8", newline="\n")
        page.with_suffix(".md").write_text(to_markdown(html, lang), encoding="utf8", newline="\n")
    done = [("index.md" if l == "en" else f"{l}/index.md") for l in LANGS]
    import build_guides   # guide pages: their head already links the Markdown version
    for path in build_guides.paths():
        page = SITE / path.strip("/") / "index.html"
        first = path.strip("/").split("/")[0]
        lang = first if first in LANGS else "en"   # the language is the first segment of the path, English has none
        page.with_suffix(".md").write_text(to_markdown(page.read_text(encoding="utf8"), lang, BASE + path.lstrip("/")),
                                           encoding="utf8", newline="\n")
        done.append(path.lstrip("/") + "index.md")
    return done


if __name__ == "__main__":
    print("markdown:", ", ".join(build()))
