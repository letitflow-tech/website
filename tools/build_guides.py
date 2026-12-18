"""Guide pages of letitflow.tech: one page per question a dental lab asks, in English and French.

Run by build_site.py (python tools/build_site.py). Texts live in guides_content.py, never in the generated pages.
Writes, for each guide and language:
- Website/guides/<slug>/index.html (EN) and Website/fr/guides/<slug>/index.html (FR), with canonical, hreflang,
  Article, FAQPage and BreadcrumbList JSON-LD, the studies quoted with their DOI, and links to the other guides
- one index page per language listing the guides (Website/guides/ and Website/fr/guides/)
Returns the list of (url, alternates) for sitemap.xml and the paths for the Markdown versions.
Files are written with LF line endings, also on Windows.
"""
import json
from datetime import date
from html import escape as _esc
from pathlib import Path

from guide_figures import figure, hero, strings
from guides_content import GUIDES, INDEX, UI

SITE = Path(__file__).resolve().parent.parent / "Website"
BASE = "https://letitflow.tech"
LANGS = ["en", "fr"]
LOCALES = {"en": "en_GB", "fr": "fr_FR"}


def esc(t):
    return _esc(t, quote=True)


def home(lang):
    return "/" if lang == "en" else f"/{lang}/"


def index_path(lang):
    return f"{home(lang)}guides/"


def guide_path(g, lang):
    return f"{index_path(lang)}{g[lang]['slug']}/"


def para(t):
    """A paragraph. Text in [label](url) form becomes a link; everything else is escaped."""
    out, rest = [], t
    while "](" in rest and "[" in rest:
        a = rest.index("[")
        b = rest.index("](", a)
        c = rest.index(")", b)
        out.append(esc(rest[:a]))
        href = rest[b + 2:c]
        ext = href.startswith("http")
        out.append(f'<a href="{esc(href)}"' + (' rel="noopener"' if ext else "") + f">{esc(rest[a + 1:b])}</a>")
        rest = rest[c + 1:]
    out.append(esc(rest))
    return "".join(out)


def texts(ps):
    """The strings of a section: its paragraphs, and the caption and cells of a table ({"table": ...})."""
    for p in ps:
        if isinstance(p, dict) and "figure" in p:
            yield from strings(p["figure"])
        elif isinstance(p, dict):
            tb = p["table"]
            yield tb["caption"]
            yield from tb["head"]
            for r in tb["rows"]:
                yield from r
        else:
            yield p


def block(p):
    """The HTML of one section item: a paragraph, or a table of the studies compared."""
    if not isinstance(p, dict):
        return f"  <p>{para(p)}</p>"
    if "figure" in p:
        return figure(p["figure"], para)
    tb = p["table"]
    rows = "".join("<tr>" + "".join(f"<td>{para(c)}</td>" for c in r) + "</tr>" for r in tb["rows"])
    head = "".join(f'<th scope="col">{para(c)}</th>' for c in tb["head"])
    return (f'  <div class="guide-table"><table><caption>{para(tb["caption"])}</caption>'
            f"<thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table></div>")


def links(t):
    """The external links of a guide's text, in order, once each: the studies it quotes."""
    found, seen = [], {}
    for p in ([t["answer"]] if t.get("answer") else []) + list(t["intro"]) + [x for s in t["sections"] for x in texts(s[1])] + ([t["hero"]["caption"]] if t.get("hero") else []):
        rest = p
        while "](" in rest and "[" in rest:
            a = rest.index("["); b = rest.index("](", a); c = rest.index(")", b)
            name, url = rest[a + 1:b], rest[b + 2:c]
            if url.startswith("http") and url not in seen:
                seen[url] = len(found); found.append({"name": name, "url": url})
            elif url in seen and len(name) > len(found[seen[url]]["name"]):
                found[seen[url]]["name"] = name  # keep the full citation, not the short one of the intro
            rest = rest[c + 1:]
    return found


def plain(t):
    """The same text without the link markup, for JSON-LD and meta tags."""
    while "](" in t and "[" in t:
        a = t.index("[")
        b = t.index("](", a)
        c = t.index(")", b)
        t = t[:a] + t[a + 1:b] + t[c + 1:]
    return t


LOGO = """<svg class="lif-logo" viewBox="0 0 208 60" aria-hidden="true" focusable="false">
        <g class="lif-mark">
          <path class="logo-wave-1" d="M5 18 C 16 10 25 10 34 16 C 44 23 55 24 67 15 L67 20 C 55 29 44 28 34 21 C 25 15 16 15 5 23 Z"/>
          <path class="logo-wave-2" d="M5 30 C 16 22 25 22 34 28 C 44 35 55 36 67 27 L67 32 C 55 41 44 40 34 33 C 25 27 16 27 5 35 Z"/>
          <path class="logo-wave-3" d="M5 42 C 16 34 25 34 34 40 C 44 47 55 48 67 39 L67 44 C 55 53 44 52 34 45 C 25 39 16 39 5 47 Z"/>
        </g>
        <text class="lif-name" x="84" y="35">Let It Flow</text>
        <text class="lif-sub" x="85" y="49" textLength="107" lengthAdjust="spacing">DENTAL TECH</text>
      </svg>"""


def head(lang, title, desc, path, alternates, jsonld):
    u = UI[lang]
    alt = "\n".join(f'  <link rel="alternate" hreflang="{l}" href="{BASE}{p}"/>' for l, p in alternates)
    alt += f'\n  <link rel="alternate" hreflang="x-default" href="{BASE}{alternates[0][1]}"/>'
    other = "".join(f'  <meta property="og:locale:alternate" content="{LOCALES[l]}"/>\n' for l, _ in alternates if l != lang)
    scripts = "\n".join('  <script type="application/ld+json">' + json.dumps(d, ensure_ascii=False) + "</script>" for d in jsonld)
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}"/>
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"/>
  <meta name="theme-color" content="#00195b"/>
  <link rel="icon" type="image/x-icon" href="/favicon.ico"/>
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icon-192.png"/>
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"/>
  <link rel="canonical" href="{BASE}{path}"/>
{alt}
  <meta property="og:type" content="article"/>
  <meta property="og:site_name" content="Let It Flow Dental Tech"/>
  <meta property="og:title" content="{esc(title)}"/>
  <meta property="og:description" content="{esc(desc)}"/>
  <meta property="og:image" content="{BASE}/assets/og-image.jpg"/>
  <meta property="og:url" content="{BASE}{path}"/>
  <meta property="og:locale" content="{LOCALES[lang]}"/>
{other}  <meta name="twitter:card" content="summary_large_image"/>
  <link rel="preload" href="/assets/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin/>
  <link rel="stylesheet" href="/css/styles.css"/>
  <link rel="alternate" type="text/markdown" href="{path}index.md"/>
{scripts}
</head>
<body>

<header class="nav scrolled">
  <div class="nav-inner">
    <a href="{home(lang)}" class="logo" aria-label="Let It Flow Dental Tech — {esc(u['home'])}">
      {LOGO}
    </a>
    <a class="btn btn-ghost btn-nav back-link" href="{home(lang)}#rdv">{esc(u['meet'])}</a>
  </div>
</header>
"""


def footer(lang):
    u = UI[lang]
    return f"""
<footer class="guide-footer">
  <p>{esc(u['footer'])} <a href="mailto:support@letitflow.tech">support@letitflow.tech</a></p>
  <p><a href="/confidentialite.html">{esc(u['privacy'])}</a> <a href="/mentions-legales.html">{esc(u['legal'])}</a></p>
</footer>

</body>
</html>
"""


def crumbs(lang, items):
    data = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": BASE + p} for i, (n, p) in enumerate(items)]}
    links = []
    for i, (n, p) in enumerate(items):
        links.append(f'<a href="{p}">{esc(n)}</a>' if i < len(items) - 1 else f'<span aria-current="page">{esc(n)}</span>')
    nav = f'<nav class="crumbs" aria-label="{esc(UI[lang]["crumbs"])}">' + " / ".join(links) + "</nav>"
    return data, nav


def guide_page(g, lang, updated):
    t, u = g[lang], UI[lang]
    path = guide_path(g, lang)
    alternates = [(l, guide_path(g, l)) for l in LANGS]
    crumb_data, crumb_nav = crumbs(lang, [(u["home-name"], home(lang)), (u["guides"], index_path(lang)), (t["h1"], path)])
    article = {"@context": "https://schema.org", "@type": "Article", "@id": BASE + path + "#article",
               "headline": t["h1"], "description": t["description"], "inLanguage": lang, "url": BASE + path,
               "datePublished": g["published"], "dateModified": updated,
               "author": {"@id": BASE + "/#organization"}, "publisher": {"@id": BASE + "/#organization"},
               "about": [{"@type": "Thing", "name": n} for n in t["about"]], "mentions": {"@id": BASE + "/#software"},
               "citation": [{"@type": "ScholarlyArticle", "name": s["name"], "url": s["url"]} for s in links(t)]}
    faq = {"@context": "https://schema.org", "@type": "FAQPage", "@id": BASE + path + "#faq", "url": BASE + path,
           "inLanguage": lang, "mainEntity": [{"@type": "Question", "name": q,
                                               "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in t["faq"]]}
    h = head(lang, t["title"], t["description"], path, alternates, [article, faq, crumb_data])
    body = [f'<main class="legal-page guide-page" id="main">', f"  {crumb_nav}", f'  <h1>{esc(t["h1"])}</h1>',
            f'  <p class="legal-updated">{esc(u["updated"])} {esc(u["date"](updated))}</p>']
    if t.get("hero"):
        body.append(hero(t["hero"]["svg"], t["hero"]["caption"], para))
    if t.get("answer"):   # the short answer, first thing after the drawing
        body.append(f'  <p class="guide-answer">{para(t["answer"])}</p>')
    body += [f"  <p>{para(p)}</p>" for p in t["intro"]]
    for s in t["sections"]:
        h2, paras = s[0], s[1]
        if len(s) > 2 and s[2] == "fold":   # the method: folded, read by search engines, opened by the curious
            body.append(f'  <details class="guide-method"><summary>{esc(h2)}</summary>')
            body += [block(p) for p in paras]
            body.append("  </details>")
            continue
        body.append(f"  <h2>{esc(h2)}</h2>")
        body += [block(p) for p in paras]
    body.append(f'  <h2 id="faq">{esc(u["faq"])}</h2>')
    for q, a in t["faq"]:
        body.append(f'  <details class="faq-item"><summary>{esc(q)}</summary><p>{para(a)}</p></details>')
    body.append(f'  <h2 id="sources">{esc(u["sources"])}</h2>')
    body.append('  <ol class="guide-sources">')
    body += [f'    <li><a href="{esc(s["url"])}" rel="noopener">{esc(s["name"])}</a></li>' for s in links(t)]
    body.append("  </ol>")
    body.append(f'  <p class="guide-cta">{para(u["cta"])}</p>')
    others = [o for o in GUIDES if o is not g]
    body.append(f'  <nav class="guide-more" aria-labelledby="more-{g["id"]}"><h2 id="more-{g["id"]}">{esc(u["more"])}</h2><ul>')
    body += [f'    <li><a href="{guide_path(o, lang)}">{esc(o[lang]["h1"])}</a></li>' for o in others]
    body.append("  </ul></nav>")
    body.append("</main>")
    return h + "\n".join(body) + "\n" + footer(lang)


def index_page(lang, updated):
    t, u = INDEX[lang], UI[lang]
    path = index_path(lang)
    alternates = [(l, index_path(l)) for l in LANGS]
    crumb_data, crumb_nav = crumbs(lang, [(u["home-name"], home(lang)), (u["guides"], path)])
    coll = {"@context": "https://schema.org", "@type": "CollectionPage", "@id": BASE + path, "url": BASE + path,
            "name": t["h1"], "inLanguage": lang, "dateModified": updated, "publisher": {"@id": BASE + "/#organization"},
            "hasPart": [{"@id": BASE + guide_path(g, lang) + "#article"} for g in GUIDES]}
    h = head(lang, t["title"], t["description"], path, alternates, [coll, crumb_data])
    body = ['<main class="legal-page guide-page" id="main">', f"  {crumb_nav}", f'  <h1>{esc(t["h1"])}</h1>']
    body += [f"  <p>{para(p)}</p>" for p in t["intro"]]
    for g in GUIDES:
        body.append(f'  <h2><a href="{guide_path(g, lang)}">{esc(g[lang]["h1"])}</a></h2>')
        body.append(f'  <p>{esc(g[lang]["description"])}</p>')
    body.append("</main>")
    return h + "\n".join(body) + "\n" + footer(lang)


def write(path, html):
    f = SITE / path.strip("/") / "index.html"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(html, encoding="utf8", newline="\n")


def build(updated=None):
    """Writes every guide page and index. Returns [(path, [(lang, path), ...]), ...] for the sitemap."""
    updated = updated or date.today().isoformat()
    pages = []
    for lang in LANGS:
        write(index_path(lang), index_page(lang, updated))
        for g in GUIDES:
            write(guide_path(g, lang), guide_page(g, lang, updated))
    update_llms()
    pages.append((None, [(l, index_path(l)) for l in LANGS]))
    pages += [(g["id"], [(l, guide_path(g, l)) for l in LANGS]) for g in GUIDES]
    return pages


def update_llms():
    """The "## Guides" section of llms.txt, rewritten from the guide texts (placed before "## For AI agents")."""
    f = SITE / "llms.txt"
    s = f.read_text(encoding="utf8")
    lines = ["## Guides", "", "Each guide answers one question from dental labs with published studies and their DOI. "
             "English pages first, French pages after. Index: " + BASE + index_path("en") + " and " + BASE + index_path("fr"), ""]
    for lang in LANGS:
        lines += [f"- [{g[lang]['h1']}]({BASE}{guide_path(g, lang)}): {g[lang]['description']}" for g in GUIDES]
    block = "\n".join(lines) + "\n\n"
    if "## Guides\n" in s:
        a = s.index("## Guides\n"); b = s.index("\n## ", a) + 1
        s = s[:a] + block + s[b:]
    else:
        a = s.index("## For AI agents\n")
        s = s[:a] + block + s[a:]
    f.write_text(s, encoding="utf8", newline="\n")


def paths():
    """Every guide page path (indexes included), for the Markdown versions and the edge function."""
    return [index_path(l) for l in LANGS] + [guide_path(g, l) for g in GUIDES for l in LANGS]


if __name__ == "__main__":
    build()
    print("guides:", ", ".join(paths()))
