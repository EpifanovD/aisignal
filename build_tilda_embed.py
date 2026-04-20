"""Build tilda-embed.html from index.html.

- Replaces relative asset paths (css/, js/, images/) with absolute GitHub Pages URLs.
- Splits output into 3 clearly-marked sections for pasting into Tilda:
    1. HEAD  -> Tilda page settings -> HTML inside HEAD
    2. BODY  -> Tilda T123 block
    3. BEFORE </BODY> -> Tilda page settings -> HTML before </body>
"""

import re
from pathlib import Path

SRC = Path(__file__).parent / "index.html"
OUT = Path(__file__).parent / "tilda-embed.html"
BASE = "https://epifanovd.github.io/aisignal"

html = SRC.read_text(encoding="utf-8")

# Absolute-ize href/src attributes that start with css/, js/, or images/.
# Only touches attribute values, not raw text, and leaves CSS-internal url(../fonts/...) untouched.
def absolutize(match):
    attr, quote, path = match.group(1), match.group(2), match.group(3)
    return f'{attr}={quote}{BASE}/{path}{quote}'

html = re.sub(
    r'(href|src)=(["\'])((?:css|js|images|fonts)/[^"\']+)\2',
    absolutize,
    html,
)

# Also favicon uses href="images/favicon.ico" — already covered above.

# Extract <head>...</head> and <body>...</body>
head_match = re.search(r'<head[^>]*>(.*?)</head>', html, re.DOTALL | re.IGNORECASE)
body_match = re.search(r'<body[^>]*>(.*?)</body>', html, re.DOTALL | re.IGNORECASE)
assert head_match and body_match, "Failed to locate head/body"

head_inner = head_match.group(1).strip()
body_inner = body_match.group(1).strip()

# Split head: pull out <script ...></script> tags (both self-closing and with content)
# and move them into the "before </body>" bucket, so Tilda HEAD only gets styles/meta.
# Must skip <script> tags that are inside HTML comments, otherwise we'd re-activate them.
comment_pattern = re.compile(r'<!--.*?-->', re.DOTALL)
script_pattern = re.compile(r'<script\b[^>]*>.*?</script>', re.DOTALL | re.IGNORECASE)

def extract_scripts(text):
    comment_spans = [m.span() for m in comment_pattern.finditer(text)]
    def in_comment(pos):
        return any(a <= pos < b for a, b in comment_spans)
    scripts = []
    replacements = []
    for m in script_pattern.finditer(text):
        if in_comment(m.start()):
            continue
        scripts.append(m.group(0))
        replacements.append(m.span())
    # Remove extracted scripts in reverse order to keep offsets valid.
    out = text
    for a, b in reversed(replacements):
        out = out[:a] + out[b:]
    return scripts, out

head_scripts, head_no_scripts = extract_scripts(head_inner)

# Also pull the Leadforms init + v1.js line (single line in source, a mix of comments and script)
# The script regex above already matches <script>...</script>, so Leadforms init block is captured.
# The HTML comments around it we leave in head_no_scripts (harmless).

# Split body: pull trailing <script> tags to the "before </body>" bucket.
body_scripts, body_no_scripts = extract_scripts(body_inner)

# Clean extra blank lines.
def collapse_blank(s):
    return re.sub(r'\n\s*\n\s*\n+', '\n\n', s).strip()

head_no_scripts = collapse_blank(head_no_scripts)
body_no_scripts = collapse_blank(body_no_scripts)

scripts_bundle = '\n'.join(head_scripts + body_scripts)

out = f"""<!DOCTYPE html>
<!--
  tilda-embed.html
  Вспомогательный файл для переноса сайта на Tilda.
  Разбит на три секции — каждая вставляется в свою область настроек Tilda.
  Все относительные пути к ассетам заменены на абсолютные GitHub Pages URL: {BASE}/
-->

<!-- ===================================================================== -->
<!-- === PASTE INTO TILDA: HEAD                                        === -->
<!-- === Настройки страницы Tilda → Дополнительный код → внутрь HEAD   === -->
<!-- ===================================================================== -->

{head_no_scripts}

<!-- ===================================================================== -->
<!-- === PASTE INTO TILDA: T123 BODY                                    == -->
<!-- === Добавить блок T123 (HTML-код) и вставить содержимое ниже       == -->
<!-- ===================================================================== -->

{body_no_scripts}

<!-- ===================================================================== -->
<!-- === PASTE INTO TILDA: BEFORE </BODY>                              === -->
<!-- === Настройки страницы Tilda → Дополнительный код → перед </body> === -->
<!-- ===================================================================== -->

{scripts_bundle}
"""

OUT.write_text(out, encoding="utf-8")
print(f"Wrote {OUT} ({len(out)} chars)")
print(f"  head scripts: {len(head_scripts)}")
print(f"  body scripts: {len(body_scripts)}")
