"""Generates docs/<Component>.md from src/*.tsx (props from TS interfaces + JSDoc, usage from README)."""
import re, os, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
readme = open(os.path.join(ROOT, 'README.md')).read()
usage_lines = [l for l in readme.split('\n') if l.strip().startswith(('<', 'toast', 'useToast', 'const ', 'map.', 'sheet'))]

def parse_iface(src, name):
    m = re.search(r'export (?:interface|type) ' + re.escape(name) + r'(?:<[^>]*>)?\s*(?:extends ([^{]+))?=?\s*\{', src)
    if not m: return None, None
    i = m.end(); depth = 1; j = i
    while depth and j < len(src):
        depth += {'{': 1, '}': -1}.get(src[j], 0); j += 1
    body = src[i:j - 1]
    rows, doc = [], ''
    for line in body.split('\n'):
        s = line.strip()
        dm = re.match(r'/\*\*\s*(.*?)\s*\*/', s)
        if dm: doc = dm.group(1); continue
        if s.startswith('/**') or s.startswith('*'):
            doc += ' ' + s.strip('/* '); continue
        pm = re.match(r'(\w+)(\??):\s*(.+?);?\s*(?://\s*(.*))?$', s)
        if pm and line.startswith('  ') and not line.startswith('      '):
            rows.append((pm.group(1), pm.group(3).rstrip(';'), pm.group(2) != '?', (doc or pm.group(4) or '').strip()))
        doc = ''
    return rows, (m.group(1) or '').strip()

def defaults(src, comp):
    m = re.search(r'function ' + comp + r'(?:<[^>]*>)?\(\s*\{(.*?)\}\s*:', src, re.S)
    out = {}
    if m:
        for k, v in re.findall(r'(\w+)\s*=\s*([^,]+?)(?:,|$)', m.group(1)):
            out[k] = v.strip()
    return out

made = []
for f in sorted(glob.glob(os.path.join(ROOT, 'src', '*.tsx'))):
    src = open(f).read()
    for comp in [c for c in re.findall(r'export (?:function|const) ([A-Z]\w*)', src) if not c.isupper() and '_' not in c]:
        if comp.endswith('Provider') and comp != 'ToastProvider' and comp != 'PermissionProvider' and comp != 'PropyThemeProvider': continue
        rows, ext = parse_iface(src, comp + 'Props')
        dflt = defaults(src, comp)
        doc_m = re.search(r'/\*\*\s*([^*][^/]*?)\*/\s*export (?:function|const) ' + comp + r'\b', src)
        desc = re.sub(r'\s*\n\s*\*?\s*', ' ', doc_m.group(1)).strip() if doc_m else ''
        uses = [l.strip() for l in usage_lines if re.search(r'(^|\s{2,})<' + comp + r'[\s/>]', l.strip()) or (comp == 'ToastProvider' and l.strip().startswith(('toast', 'useToast')))]
        md = [f'# {comp}', '', f'`import {{ {comp} }} from \'rn-propy-components\';`', '']
        if desc: md += [desc, '']
        if uses: md += ['## Usage', '', '```tsx', *uses, '```', '']
        if rows:
            md += ['## Props', '', '| Prop | Type | Required | Default | Description |', '|---|---|---|---|---|']
            for n, ty, req, d in rows:
                md.append(f"| `{n}` | `{ty.replace('|', '\\|')}` | {'yes' if req else ''} | {('`' + dflt[n] + '`') if n in dflt else ''} | {d} |")
            md.append('')
            if ext: md += [f'Also accepts all props of `{ext}`' + (' (rn-propy-wind style props: `bg`, `p`, `m`, `rounded`, `shadow`, …).' if 'Props' in ext else '.'), '']
        md += [f'Source: [`src/{os.path.basename(f)}`](../src/{os.path.basename(f)})', '',
               'Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).', '']
        open(os.path.join(ROOT, 'docs', comp + '.md'), 'w').write('\n'.join(md))
        made.append((comp, desc))
idx = ['# Component docs', '', '| Component | Description |', '|---|---|'] + [f'| [{c}]({c}.md) | {d} |' for c, d in made]
open(os.path.join(ROOT, 'docs', 'README.md'), 'w').write('\n'.join(idx) + '\n')
print(len(made), 'docs')
