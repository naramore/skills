#!/usr/bin/env python3
"""Vendor Impatient Programming's agent primer verbatim, extract the 29 rules with their elaboration,
and extract the tools directory (one file per section) into skills/. Run it to refresh; every
file carries the fetch date. Content is CC BY 4.0, Obie Fernandez (https://impatientprogramming.org/)."""
import datetime, html, http.client, pathlib, re, urllib.request

SITE = "https://impatientprogramming.org"
OUT = pathlib.Path(__file__).resolve().parent.parent / "skills/impatient-programming/references"
today = datetime.date.today().isoformat()
hdr = lambda src: f"<!-- source: {src} · fetched: {today} · license: CC BY 4.0, Obie Fernandez -->\n\n"

def get(path):
    # the site returns 403 to urllib's default User-Agent
    req = urllib.request.Request(SITE + path, headers={"User-Agent": "Mozilla/5.0 fetch-imp"})
    for attempt in range(3):  # the host sometimes cuts a chunked response short
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read().decode()
        except http.client.IncompleteRead as e:
            err = e
    raise err

def text(fragment):
    fragment = re.sub(r"<a [^>]*>(.*?)</a>", r"\1", fragment, flags=re.S)
    fragment = re.sub(r"<[^>]+>", "", fragment)
    return html.unescape(fragment).strip()

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "primer.md").write_text(hdr(SITE + "/primer.md") + get("/primer.md"))

page = get("/rules/")
rules = re.findall(r'<li class="rule(?: rule--retired)?" id="rule-(\d+)">(.*?)</li>', page, flags=re.S)
assert len(rules) == 29, f"expected 29 rules, found {len(rules)}; the page markup changed"
lines = [hdr(SITE + "/rules/") + "# The 29 rules of Impatient Programming\n",
         "Each rule names the 1999 eXtreme Programming rule it revisits, then IMP's version and its reasoning. "
         "The primer lists the rules; this file carries the why.\n"]
section = None
for num, body in rules:
    # section headings sit outside the <li>; recover them from the primer's grouping
    group = {1: "Planning", 6: "Managing", 12: "Designing", 18: "Coding", 26: "Testing"}.get(int(num))
    if group:
        lines.append(f"\n## {group}\n")
    xp = text(re.search(r'<p class="rule__xp">(.*?)</p>', body, flags=re.S).group(1))
    imp = text(re.search(r'<h3 class="rule__imp">(.*?)</h3>', body, flags=re.S).group(1))
    now = re.search(r'<div class="rule__now">(.*?)$', body, flags=re.S).group(1)
    paras = [text(p) for p in re.findall(r"<p(?: class=\"rule__credit\")?>(.*?)</p>", now, flags=re.S)]
    paras = [p for p in paras if p]
    lines.append(f"\n### Rule {num}. {imp}\n\n*1999: {xp}*\n")
    lines.extend(p + "\n" for p in paras)
(OUT / "rules.md").write_text("\n".join(lines))
print(f"primer.md and rules.md ({len(rules)} rules) written to {OUT.relative_to(OUT.parents[3])}")

# The tools directory: twelve sections, each a page of li.dir-tool entries grouped under h2 headings,
# with a <details> fold of tools that have gone quiet. Rules served per section come from /tools/.
TOOLS = pathlib.Path(__file__).resolve().parent.parent / "skills/create-contract-skill/references/tools"
TOOLS.mkdir(parents=True, exist_ok=True)
index = get("/tools/")
sections = re.findall(r'href="/tools/([a-z-]+)/"[^>]*>\s*<[^>]*>([^<]+)<.*?(\d+) tools · (rules? [\d, ]+)', index, flags=re.S)
assert len(sections) == 12, f"expected 12 directory sections on /tools/, found {len(sections)}"
STACK = {"ruby": "Ruby", "python": "Python", "js": "JS/TS", "go": "Go", "rust": "Rust", "jvm": "JVM", "dotnet": ".NET",
         "php": "PHP", "elixir": "Elixir", "swift": "Swift", "android": "Android", "c": "C/C++", "dart": "Dart",
         "functional": "Haskell/OCaml", "web": "Web", "infra": "Infra"}
readme = [hdr(SITE + "/tools/") + "# IMP tools directory\n",
          "Guardrail tools sorted by what they watch, one file per section. Each entry: name · stacks · flag (Start here, Ours) · "
          "what it does. Why it matters. Tools under Gone quiet are archived or unreleased for two years.\n", "| Section | Rules served | Tools |", "| --- | --- | --- |"]
total = 0
for slug, title, count, rules_served in sections:
    page = get(f"/tools/{slug}/")
    live, _, quiet = page.partition("<details")
    out = [hdr(f"{SITE}/tools/{slug}/") + f"# {title.strip()}\n\nServes {rules_served.strip()}.\n"]
    def emit(chunk, heading_level):
        n = 0
        for part in re.split(r"(?=<h2[^>]*>)", chunk):
            h2 = re.match(r"<h2[^>]*>(.*?)</h2>", part, flags=re.S)
            tools = re.findall(r'<li class="dir-tool([^"]*)" id="[^"]*" data-stacks="([^"]*)">(.*?)</li>', part, flags=re.S)
            if not tools:
                continue
            if h2 and not text(h2.group(1)).startswith("Gone quiet"):
                out.append(f"\n{'#' * heading_level} {text(h2.group(1))}\n")
            for cls, stacks, body in tools:
                name = text(re.search(r'<h3 class="dir-tool__name">(.*?)</h3>', body, flags=re.S).group(1))
                line = text(re.search(r'<p class="dir-tool__line">(.*?)</p>', body, flags=re.S).group(1))
                why = re.search(r'<p class="dir-tool__why">(.*?)</p>', body, flags=re.S)
                note = re.search(r'<p class="dir-tool__note">(.*?)</p>', body, flags=re.S)
                src = re.search(r'href="(https?://[^"]+)"[^>]*>Source<', body)
                flags = [f for f, c in (("Start here", "standout"), ("Ours", "ours")) if c in cls]
                head = " · ".join([f"**{name}**", ", ".join(STACK.get(s, s) for s in stacks.split()) or "Any language"] + flags)
                tail = " ".join(p for p in [line, text(why.group(1)) if why else "", text(note.group(1)) if note else ""] if p)
                out.append(f"- {head} — {tail}" + (f" [source]({src.group(1)})" if src else ""))
                n += 1
        return n
    n = emit(live, 2)
    assert n == int(count), f"{slug}: page lists {count} live tools, extracted {n}"
    if quiet:
        out.append("\n## Gone quiet\n")
        n += emit(quiet, 3)
    (TOOLS / f"{slug}.md").write_text("\n".join(out) + "\n")
    readme.append(f"| [{title.strip()}]({slug}.md) | {rules_served.strip()} | {count} |")
    total += n
(TOOLS / "README.md").write_text("\n".join(readme) + "\n")
print(f"tools directory: {total} tools in {len(sections)} sections written to {TOOLS.relative_to(TOOLS.parents[4])}")
