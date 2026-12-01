"""Senarai literal rentetan JS (', ", `) yang ada teks (untuk terjemahan English DLP).
  python3 alat/en/senarai_js.py <fail.js|fail.html> [--satu]
Fail .html: hanya bahagian <script>; teks HTML di luar skrip disenaraikan sebagai baris '>teks<'.
Literal satu perkataan tanpa ruang (kemungkinan kunci kod) disorok kecuali --satu."""
import sys, re

def literals(s):
    out, i, n, prev = [], 0, len(s), '('
    nest = []
    def tmpl(i):  # s[i] == '`'; pulang indeks selepas penutup
        i += 1
        while i < n:
            c = s[i]
            if c == '\\': i += 2; continue
            if c == '`': return i + 1
            if c == '$' and i + 1 < n and s[i + 1] == '{':
                i = code(i + 2, '}'); continue
            i += 1
        return n
    def strq(i, q):
        i += 1
        while i < n:
            c = s[i]
            if c == '\\': i += 2; continue
            if c == q or c == '\n': return i + 1
            i += 1
        return n
    def code(i, end):  # baca kod sehingga penutup seimbang; pulang indeks selepasnya
        depth = 0; pv = '('
        while i < n:
            c = s[i]
            if c in '\'"': j = strq(i, c); nest.append((i, j)); i = j; pv = 'a'; continue
            if c == '`': j = tmpl(i); nest.append((i, j)); i = j; pv = 'a'; continue
            if c in '({[': depth += 1
            elif c in ')}]':
                if depth == 0 and c == end: return i + 1
                depth -= 1
            if not c.isspace(): pv = c
            i += 1
        return n
    while i < n:
        c = s[i]
        if c == '/' and i + 1 < n and s[i + 1] == '/':
            j = s.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and i + 1 < n and s[i + 1] == '*':
            j = s.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c == '/' and prev in '(,=:[!&|?{};+-*%<>~^' :
            j = i + 1; cls = False
            while j < n and s[j] != '\n':
                if s[j] == '\\': j += 2; continue
                if s[j] == '[': cls = True
                elif s[j] == ']': cls = False
                elif s[j] == '/' and not cls: break
                j += 1
            i = j + 1; prev = 'a'; continue
        if c in '\'"':
            j = strq(i, c); out.append((i, j)); i = j; prev = 'a'; continue
        if c == '`':
            nest.clear(); j = tmpl(i); out.append((i, j))
            if not ada_teks(s[i:j]): out.extend(nest)
            i = j; prev = 'a'; continue
        if not c.isspace(): prev = c
        i += 1
    return out

def ada_teks(t):
    b = re.sub(r'\$\{(?:[^{}]|\{[^{}]*\})*\}', ' ', t)
    b = re.sub(r'<[^>]*>|&\w+;', ' ', b)
    return re.search(r'[A-Za-z]{3}', b)

if __name__ == '__main__':
    p = sys.argv[1]; satu = '--satu' in sys.argv
    s = open(p, encoding='utf-8').read()
    chunks = [(0, s)]
    if p.endswith('.html'):
        chunks = [(m.start(1), m.group(1)) for m in re.finditer(r'<script>(.*?)</script>', s, re.S)]
        luar = re.sub(r'<script>.*?</script>|<style>.*?</style>', '', s, flags=re.S)
        for m in re.finditer(r'>([^<>]*[A-Za-z]{3}[^<>]*)<', luar):
            t = m.group(1).strip()
            if t: print('HTML\t>' + t + '<')
        for m in re.finditer(r'(?:title|aria-label|placeholder|alt)="([^"]*[A-Za-z]{3}[^"]*)"', luar):
            print('ATTR\t="' + m.group(1) + '"')
    seen = set()
    for base, c in chunks:
        for a, b in literals(c):
            t = c[a:b]
            if t in seen or not ada_teks(t): continue
            if not satu and ' ' not in t and not re.search(r'[A-Z][a-z]', t): continue
            if re.fullmatch(r'["\'`][\w\-#.:/ ]*\.(js|html|svg|png|css)["\'`]', t): continue
            seen.add(t); print(t.replace('\n', '\\n'))
