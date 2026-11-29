"""Nhập học liệu HK2 (Chương VI–VIII), giữ các chương đã xuất bản.

Dùng bộ đọc mytex sẵn có trong tmath-admin ở cạnh dự án.
Chạy: python3 scripts/import-hk2.py --source <thư-mục-HK2>
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', type=Path, default=ROOT / 'content-sources')
parser.add_argument('--admin-dir', type=Path, default=ROOT.parent / 'tmath-admin')
args = parser.parse_args()
sys.path.insert(0, str(args.admin_dir))
os.environ['PATH'] = '/Library/TeX/texbin:' + os.environ.get('PATH', '')
from tmath import texparser as tp, figures as fig  # noqa: E402
from tmath.build import _section_kind, write_manifest  # noqa: E402
from tmath.store import DataDir, now_iso  # noqa: E402

# Sơ đồ hỗn số sử dụng dấu ngoặc nhọn TikZ.
fig.TIKZJAX_LIBRARIES = [*fig.TIKZJAX_LIBRARIES, 'decorations.pathreplacing']

data_root = ROOT / 'src/content/data'
stamp = now_iso()


def read(relative):
    return json.loads((data_root / relative).read_text())


def write(relative, content):
    path = data_root / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(content, ensure_ascii=False, indent=1) + '\n')


def envelope(kind, data):
    return dict(schema=3, kind=kind, updatedAt=stamp, updatedBy='tmath-admin', data=data)


objectives = {
    23: 'Nhận biết phân số với tử và mẫu là số nguyên, mẫu khác $0$.\n\nKiểm tra hai phân số bằng nhau bằng quy tắc nhân chéo. Vận dụng tính chất cơ bản để đưa về mẫu dương và rút gọn phân số.',
    24: 'Quy đồng mẫu và so sánh các phân số.\n\nNhận biết hỗn số dương; chuyển đổi giữa hỗn số và phân số. Vận dụng để sắp xếp các phân số.',
    25: 'Thực hiện phép cộng, phép trừ phân số và tìm số đối.\n\nVận dụng tính chất của phép cộng, quy tắc dấu ngoặc để tính hợp lí, tìm số chưa biết và giải bài toán thực tế.',
    26: 'Thực hiện phép nhân, phép chia phân số và tìm phân số nghịch đảo.\n\nVận dụng tính chất phép nhân để tính hợp lí, thực hiện phép tính, tìm số chưa biết và giải bài toán thực tế.',
    27: 'Tìm giá trị phân số của một số và tìm một số biết giá trị phân số của nó.\n\nPhân biệt hai dạng toán, đọc sơ đồ đoạn thẳng và lựa chọn phép tính phù hợp trong bài toán thực tế.',
    28: 'Nhận biết phân số thập phân, số thập phân và các hàng của số thập phân.\n\nChuyển đổi giữa phân số và số thập phân; tìm số đối, so sánh và sắp xếp các số thập phân.',
    29: 'Thực hiện cộng, trừ, nhân và chia số thập phân.\n\nVận dụng các tính chất và cách nhân, chia nhẩm để tính hợp lí, tìm số chưa biết và giải bài toán thực tế.',
    30: 'Làm tròn số đến hàng cho trước, kể cả số thập phân âm.\n\nƯớc lượng kết quả phép tính và lựa chọn mức làm tròn phù hợp trong thực tế.',
    31: 'Tính tỉ số và tỉ số phần trăm của hai số, chú ý thống nhất đơn vị.\n\nVận dụng hai bài toán cơ bản về tỉ số phần trăm để giải các tình huống thực tế.',
    32: 'Nhận biết điểm, đường thẳng, điểm thuộc và không thuộc đường thẳng.\n\nNhận biết ba điểm thẳng hàng và vị trí tương đối của hai đường thẳng; đọc, viết các kí hiệu hình học.',
    33: 'Nhận biết điểm nằm giữa, hai điểm cùng phía hoặc khác phía.\n\nGọi tên tia, nhận biết hai tia đối nhau và hai tia trùng nhau; phân biệt đường thẳng, tia, đoạn thẳng.',
    34: 'Nhận biết, vẽ và đếm đoạn thẳng.\n\nĐo và so sánh độ dài đoạn thẳng; vận dụng quan hệ cộng độ dài để tính khoảng cách.',
    35: 'Nhận biết trung điểm của đoạn thẳng dựa trên hai điều kiện: nằm giữa và cách đều hai đầu mút.\n\nXác định, vẽ trung điểm và tính độ dài các đoạn thẳng liên quan.',
    36: 'Nhận biết góc, đỉnh, hai cạnh và góc bẹt.\n\nGọi tên, vẽ góc, nhận biết điểm trong của góc và đếm các góc trên hình.',
    37: 'Đo, vẽ góc có số đo cho trước và so sánh hai góc.\n\nPhân biệt các góc đặc biệt và nhận biết góc trong các tình huống thực tế.',
}

curriculum = read('content/curriculum.json')
figures = read('content/figures.json')
assets = read('content/assets.json')
chapters = {
    6: ('VI', 'Phân số', range(23, 28)),
    7: ('VII', 'Số thập phân', range(28, 32)),
    8: ('VIII', 'Những hình hình học cơ bản', range(32, 38)),
}
chapter_ids = [f't6-c{c}-b{n}' for c, (_, _, numbers) in chapters.items() for n in numbers]
files = {}
for path in args.source.rglob('*.tex'):
    match = re.fullmatch(r'T6-C([678])-B(\d+)', path.stem)
    if match:
        key = (int(match[1]), int(match[2]))
        if key in files:
            raise ValueError(f'Tệp trùng bài: {path}')
        files[key] = path
expected = {(c, n) for c, (_, _, numbers) in chapters.items() for n in numbers}
if set(files) != expected:
    raise ValueError(f'Nguồn HK2 chưa đủ hoặc sai bài: thiếu {expected-set(files)}, dư {set(files)-expected}')
old_figures = {f['id']: f for f in figures['data']['items']}
old_assets = {a['id']: a for a in assets['data']}
new_lessons, new_figures, new_assets = [], [], []

for (chapter_number, number), source in sorted(files.items()):
    source_copy = ROOT / f'content-sources/chuong-{chapter_number}'
    source_copy.mkdir(parents=True, exist_ok=True)
    raw = source.read_text()
    (source_copy / source.name).write_text(raw)
    lesson_id = f't6-c{chapter_number}-b{number}'
    relative_source = f'content-sources/chuong-{chapter_number}/{source.name}'
    body = tp.strip_comments(raw).split(r'\begin{document}', 1)[1].rsplit(r'\end{document}', 1)[0]
    # Giữ xuống dòng trong bảng tìm số chưa biết; bộ đọc cũ chưa nhận \newline.
    body = re.sub(r'\\newline\b', lambda _: r'\\ ', body)
    # Khung kết quả một tham số của mytex → khối nhấn mạnh trên website.
    while match := re.search(r'\\mtxdarkbox\b', body):
        values, end = tp.read_args(body, match.end(), 1)
        body = body[:match.start()] + r'\begin{mtxhl}' + values[0] + r'\end{mtxhl}' + body[end:]

    def on_figure(tikz):
        index = sum(f['source'] == relative_source for f in new_figures) + 1
        fid = f'{lesson_id}-h{index}'
        aid = f'svg-{fid}'
        tikz_hash = hashlib.sha1(tikz.encode()).hexdigest()[:10]
        previous_figure, previous_asset = old_figures.get(fid), old_assets.get(aid)
        filename = f'{aid}.svg'
        svg_path = data_root / 'content/assets' / filename
        if previous_figure and previous_asset and previous_figure['hash'] == tikz_hash and svg_path.exists():
            svg = svg_path.read_bytes()
        else:
            svg = fig.render_svg(tikz)
        # Phông footnotesize của bản in quá nhỏ ở kích thước nội tại trên web.
        # Giữ viewBox và toàn bộ nét vẽ, tăng kích thước mặc định; CSS giới hạn theo màn hình.
        if b'data-tmath-scale=' not in svg:
            svg_text = svg.decode()
            for dimension in ('width', 'height'):
                svg_text = re.sub(rf"\b{dimension}='([\d.]+)pt'", lambda m: f"{dimension}='{float(m[1])*1.8:.6f}pt'", svg_text, count=1)
            svg = svg_text.replace('<svg ', '<svg data-tmath-scale="1.8" ', 1).encode()
        svg_path.write_bytes(svg)
        new_assets.append(dict(id=aid, kind='figure-svg', file=filename, mime='image/svg+xml',
                               sha1=hashlib.sha1(svg).hexdigest(), driveId=None))
        new_figures.append(dict(id=fid, source=relative_source, engine='svg', tikz=tikz,
                                hash=tikz_hash, asset=aid))
        return fid

    def no_questions(*_args):
        raise ValueError('Nguồn kiến thức chứa câu hỏi riêng; cần nhập bằng luồng ngân hàng câu hỏi.')

    ctx = tp.Context(on_figure=on_figure, on_question=no_questions)
    blocks = tp.parse_blocks(body, ctx)
    if tp.unknown_commands:
        raise ValueError(f'Macro chưa hỗ trợ: {dict(tp.unknown_commands)}')
    parts = []
    for block in blocks:
        if block['t'] == 'section':
            parts.append(dict(title=block['title'], kind=_section_kind(block['title']), blocks=[]))
        else:
            if not parts:
                raise ValueError('Có nội dung nằm trước phần kiến thức đầu tiên.')
            parts[-1]['blocks'].append(block)
    # Hai bài không đặt tiêu đề tổng kết riêng nhưng có khung ghi nhớ cuối tệp.
    if not any(p['kind'] == 'summary' for p in parts) and parts[-1]['blocks'][-1]['t'] == 'note':
        note = parts[-1]['blocks'].pop()
        parts.append(dict(title='Ghi nhớ nhanh', kind='summary', blocks=[note]))
    lesson_file = data_root / f'content/lessons/{lesson_id}.json'
    previous = read(f'content/lessons/{lesson_id}.json')['data'] if lesson_file.exists() else {}
    lesson = dict(previous, id=lesson_id, kind='lesson', chapterId=f'chuong-{chapter_number}', number=number,
                  title=ctx.header['title'], kicker=ctx.header['kicker'], chips=ctx.header['chips'],
                  source=relative_source, parts=parts,
                  objectives=previous.get('objectives', objectives[number]), expansion=previous.get('expansion', []),
                  expansionEnabled=previous.get('expansionEnabled', False), status=previous.get('status', 'published'))
    write(f'content/lessons/{lesson_id}.json', envelope('lesson', lesson))
    new_lessons.append(dict(id=lesson_id, chapterId=f'chuong-{chapter_number}', number=number, kind='lesson',
                            title=lesson['title'], status=lesson['status'], version=1))
    print(f'Bài {number}: {len(parts)} mục, đã giữ công thức và hình minh họa.', flush=True)

cur = curriculum['data']
semester = next(s for s in cur['semesters'] if s['id'] == 'hk2')
for chapter_number, (roman, title, numbers) in chapters.items():
    cid = f'chuong-{chapter_number}'
    if cid not in semester['chapterIds']:
        semester['chapterIds'].append(cid)
    chapter = dict(id=cid, number=chapter_number, roman=roman, short=f'Chương {roman}', title=title,
                   semesterId='hk2', lessonIds=[f't6-c{chapter_number}-b{n}' for n in numbers])
    cur['chapters'] = [c for c in cur['chapters'] if c['id'] != cid] + [chapter]
cur['lessons'] = [l for l in cur['lessons'] if l['id'] not in chapter_ids] + new_lessons
write('content/curriculum.json', envelope('curriculum', cur))
new_fig_ids, new_asset_ids = {f['id'] for f in new_figures}, {a['id'] for a in new_assets}
figures['data']['items'] = [f for f in figures['data']['items'] if f['id'] not in new_fig_ids] + new_figures
write('content/figures.json', envelope('figures', figures['data']))
write('content/assets.json', envelope('assets', [a for a in assets['data'] if a['id'] not in new_asset_ids] + new_assets))
version = write_manifest(DataDir(data_root))
print(f'Hoàn tất {len(new_lessons)} bài, {len(new_figures)} hình SVG, phiên bản học liệu {version}.', flush=True)
