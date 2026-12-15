import pdfplumber, json, re, sys, glob, os

def lines_of(path):
    out = []
    with pdfplumber.open(path) as pdf:
        for pi, pg in enumerate(pdf.pages):
            first = True
            for l in pg.extract_text_lines(return_chars=True):
                t = l['text'].strip()
                if not t: continue
                if l['top'] < 45 or l['top'] > pg.height - 55: continue   # running header / footer
                c = l['chars'][0]
                out.append(dict(t=t, x=round(l['x0']), top=l['top'], size=round(c['size'], 1),
                                bold='Bold' in c['fontname'], page=pi, first=first))
                first = False
    return out

def classify(l):
    s, b = l['size'], l['bold']
    if s >= 17: return 'title'
    if 11 <= s < 13: return 'h2'
    if b and 9.2 <= s < 9.8: return 'h3'
    if b and s < 9: return 'label'
    if 9.8 <= s < 11 and not b: return 'sub'
    if l['x'] >= 70: return 'note'
    return 'p'

def parse(path):
    ls = lines_of(path)
    blocks = []   # raw blocks: dict(kind, text)
    prev = None
    for l in ls:
        k = classify(l)
        t = l['t']
        bullet = t.startswith('•')
        if bullet: t = t.lstrip('• ').strip(); k = 'bullet'
        join = False
        if prev and prev['kind'] == k and k in ('p', 'note', 'sub', 'title', 'h2', 'h3', 'bullet') :
            gap = l['top'] - prev['top'] if l['page'] == prev['page'] else None
            if k == 'bullet':
                join = False
            elif gap is not None:
                join = gap < 17.5 and l['x'] == prev['x']
            else:  # page break: continue only if clearly mid-sentence
                join = t[:1].islower() or k in ('title','h2','h3')
        # bullet continuation lines (indented, same size, follow a bullet)
        if prev and prev['kind'] == 'bullet' and k in ('p', 'note') and l['page'] == prev['page'] and l['top'] - prev['top'] < 16 and l['x'] > 60:
            blocks[-1]['text'] += ' ' + t; prev = dict(kind='bullet', top=l['top'], page=l['page'], x=prev['x']); continue
        if join:
            blocks[-1]['text'] += ' ' + t
        else:
            blocks.append(dict(kind=k, text=t))
        prev = dict(kind=k, top=l['top'], page=l['page'], x=l['x'])
    return blocks

def structure(blocks, fname):
    d = dict(file=fname, label='', title='', subtitle='', sections=[], meta={}, reviewed='', source='')
    cur = dict(h2=None, blocks=[]); d['sections'].append(cur)
    for b in blocks:
        k, t = b['kind'], b['text']
        if k == 'label': d['label'] = t
        elif k == 'title' and not d['title']: d['title'] = t
        elif k == 'sub' and not d['subtitle']: d['subtitle'] = t
        elif k == 'h2':
            cur = dict(h2=t, blocks=[]); d['sections'].append(cur)
        else:
            m = re.match(r'Meta (title|description):\s*(.*)', t)
            if m: d['meta'][m.group(1)] = m.group(2); continue
            m = re.match(r'Prepared from:\s*(.*?)\s*\|\s*Reviewed:\s*(.*)', t)
            if m: d['source'], d['reviewed'] = m.group(1), m.group(2); continue
            cur['blocks'].append(dict(type=k, text=t))
    d['sections'] = [s for s in d['sections'] if s['h2'] or s['blocks']]
    return d

if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    res = {}
    for p in sorted(glob.glob(os.path.join(src, '*.pdf'))):
        f = os.path.basename(p)
        res[f] = structure(parse(p), f)
    json.dump(res, open(dst, 'w'), ensure_ascii=False, indent=1)
    print(len(res), 'files parsed')
