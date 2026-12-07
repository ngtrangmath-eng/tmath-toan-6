"""Import the five teacher-supplied TEX topics into midterm review; keep source files unchanged."""
from pathlib import Path
from zipfile import ZipFile
import argparse, ast, hashlib, html, json, operator, re, shutil, sys
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('archive', type=Path)
args = parser.parse_args()
DATA = ROOT / 'src/content/data'
PREFIX = 'on-gk1-2026'
STAMP = datetime.now(timezone.utc).isoformat(timespec='seconds')
with ZipFile(args.archive) as archive:
    sources = [archive.read(f'chu_de_{n:02}.tex').decode('utf-8-sig') for n in range(1, 6)]

def load(path): return json.loads((DATA / path).read_text())
def save(path, value):
    value.update(updatedAt=STAMP, updatedBy='tmath-admin')
    (DATA / path).write_text(json.dumps(value, ensure_ascii=False, indent=1) + '\n')
def p(text): return {'t': 'p', 'text': text}
def math(tex): return {'t': 'math', 'tex': tex}
def clean(text):
    text = re.sub(r'\\begin\{center\}.*?\\end\{center\}', '', text, flags=re.S)
    return ' '.join(text.split()).replace('m$^2$', '$\\mathrm{m}^2$')

questions = load('content/questions.json'); keys = load('private/answer-keys.json')
sets = load('content/practice-sets.json'); figures = load('content/figures.json'); assets = load('content/assets.json')
questions['data'] = [q for q in questions['data'] if not q['id'].startswith(PREFIX)]
keys['data'] = {k: v for k, v in keys['data'].items() if not k.startswith(PREFIX)}
sets['data'] = [s for s in sets['data'] if not s['id'].startswith(PREFIX)]
figures['data']['items'] = [f for f in figures['data']['items'] if not f['id'].startswith(PREFIX)]
assets['data'] = [a for a in assets['data'] if not a['id'].startswith(PREFIX)]
titles = ['Thực hiện phép tính', 'Tìm x', 'Toán thực tế về ước và bội', 'Hình học thực tiễn', 'Nâng cao – Tính chia hết']
chapters = [3, 3, 2, 4, 2]
topic_ids = [[] for _ in titles]

def add(topic, stem, solution, part, answer=None, hint=''):
    number = len(topic_ids[topic-1]) + 1
    qid = f'{PREFIX}-cd{topic}-c{number}'
    q = dict(id=qid, source=f'chu_de_{topic:02}.tex', position=number, part=part, tag=None,
             chapter=chapters[topic-1], lessonId=None, difficulty='van-dung' if topic >= 3 else 'co-ban',
             type='short' if answer is not None else 'essay', stem=stem, hints=[hint] if hint else [],
             points=1, version=1, status='published', gameEligible=False, origin='tex')
    questions['data'].append(q)
    keys['data'][qid] = dict(version=1, answer=str(answer) if answer is not None else None, solution=solution)
    topic_ids[topic-1].append(qid)

# Numeric arithmetic is evaluated by a restricted AST, never by executing source text.
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Pow: operator.pow}
def value(tex):
    text = tex.replace('\\cdot', '*').replace('^', '**')
    def visit(node):
        if isinstance(node, ast.Constant) and type(node.value) is int: return node.value
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub): return -visit(node.operand)
        if isinstance(node, ast.BinOp) and type(node.op) in OPS: return OPS[type(node.op)](visit(node.left), visit(node.right))
        raise ValueError('Unsupported numeric expression')
    return visit(ast.parse(text, mode='eval').body)

items = re.findall(r'\\item\s*\$([^$]+)\$', sources[0])
assert len(items) == 26
for i, expression in enumerate(items):
    group, j = ('Dạng 1. Cộng hai số nguyên khác dấu', i) if i < 10 else ('Dạng 2. Tính nhanh – Bài 1', i-10) if i < 16 else ('Dạng 2. Tính nhanh – Bài 2 (lũy thừa)', i-16)
    result = value(expression)
    if i < 10:
        a, b = map(int, re.findall(r'-?\d+', expression))
        sign = 'âm' if result < 0 else 'dương' if result > 0 else 'bằng 0'
        solution = [p(f'Hai số nguyên khác dấu: lấy {max(abs(a),abs(b))} trừ {min(abs(a),abs(b))}, rồi lấy dấu của số có giá trị tuyệt đối lớn hơn. Kết quả {sign}.'), math(expression + '=' + str(result))]
    else:
        match = re.fullmatch(r'(.+?)\\cdot(.+?)([+-])\1\\cdot(.+)', expression)
        assert match, expression
        a, b, op, c = match.groups()
        grouped = b + op + c
        solution = [p(r'Tính lũy thừa trước (nếu có), rồi đặt thừa số chung theo tính chất phân phối.'), math(expression + '=' + a + r'\cdot(' + grouped + ')=' + a + r'\cdot(' + str(value(grouped)) + ')=' + str(result))]
    add(1, [p(f'{group} · câu {chr(97+j)}. Tính giá trị biểu thức:'), math(expression)], solution, group, result, 'Cộng khác dấu: so sánh giá trị tuyệt đối. Với tích và tổng, tìm thừa số chung.')

answers = [62,24,-72,-12,40,-8,-72,-9,77,-60,63,-12,20,20,22,15,21,12,70,140,13,20,20,15,25,44,12,30]
steps = [r'x=37+25',r'x=42-18',r'x=-27-45',r'x=-48+36',r'x=25+15',r'x=56:(-7)',r'x=12\cdot(-6)',r'x=(-72):8',r'x=-48+125',r'x=-36-24',r'x=(-7)\cdot(-9)',r'x=(-144):12',r'x=(75-15):3',r'x=(76+24):5',r'x=(120-32):4',r'x=(123-18):7',r'x=(91+35):6',r'x=(150-54):8',r'x=(32-18)\cdot5',r'x=(8+12)\cdot7',r'x=100:4-12',r'x=60:5+8',r'x=(76-2^4):3',r'x=(95+5^2):8',r'x=120:3-15',r'x=8\cdot4+12',r'x=(104-2^5):6',r'x=(180-30):5']
items = re.findall(r'\\item\s*\$([^$]+)\$', sources[1]); assert len(items) == len(answers) == 28
for i, (expression, answer, step) in enumerate(zip(items, answers, steps)):
    group = 'Dạng 1. Tìm x có một phép tính' if i < 12 else 'Dạng 2. Tìm x có hai phép tính'
    j = i if i < 12 else i-12
    domain = 'số nguyên' if i < 12 else 'số tự nhiên'
    add(2, [p(f'{group} · câu {chr(97+j)}. Tìm {domain} $x$, biết:'), math(expression)], [p(r'Dùng phép tính ngược để tìm thành phần chưa biết; thực hiện từ ngoài vào trong nếu có ngoặc.'), math(step+'='+str(answer)), p(f'Thay $x={answer}$ vào phương trình ban đầu để kiểm tra. Giá trị tìm được thuộc tập {domain}.')], group, answer, 'Xác định x là số hạng, số bị trừ, số trừ, thừa số, số bị chia hay số chia.')

word_solutions = [
 [p(r'Số nhóm phải là ước chung của 24 và 18. Muốn có nhiều nhóm nhất, lấy ƯCLN.'),math(r'\operatorname{ƯCLN}(24;18)=6'),p(r'Chia được 6 nhóm. Mỗi nhóm có $24:6=4$ nam và $18:6=3$ nữ.')],
 [math(r'\operatorname{ƯCLN}(120;90;60)=30'),p(r'Chia nhiều nhất 30 phần quà. Mỗi phần: $120:30=4$ quyển vở, $90:30=3$ cây bút và $60:30=2$ chiếc thước.')],
 [math(r'\operatorname{ƯCLN}(96;120;144)=24'),p(r'Mỗi đoạn dài 24 cm. Tổng số đoạn là $96:24+120:24+144:24=4+5+6=15$ đoạn.')],
 [math(r'\operatorname{ƯCLN}(108;144;180)=36'),p(r'Chia nhiều nhất 36 bộ. Mỗi bộ có 3 chai nhựa, 4 lon nhôm và 5 vỏ hộp giấy.')],
 [math(r'\operatorname{ƯCLN}(480;360)=120'),p(r'Cạnh viên gạch lớn nhất là 120 cm. Số viên gạch: $(480:120)\cdot(360:120)=4\cdot3=12$ viên.')],
 [math(r'\operatorname{ƯCLN}(84;126;168)=42'),p(r'Chia nhiều nhất 42 giỏ. Mỗi giỏ: $84:42=2$ cam, $126:42=3$ táo, $168:42=4$ quýt.')],
 [math(r'\operatorname{BCNN}(6;9)=18'),p(r'Sau ít nhất 18 ngày hai bạn lại cùng đến thư viện.')],
 [math(r'\operatorname{BCNN}(8;12;18)=72'),p(r'Sau ít nhất 72 giây cả ba đèn lại cùng sáng.')],
 [math(r'\operatorname{BCNN}(12;15;18)=180'),p(r'Số học sinh là bội của 180 trong đoạn từ 300 đến 400. Chỉ có $180\cdot2=360$. Vậy có 360 học sinh.')],
 [math(r'\operatorname{BCNN}(6;8;12)=24'),p(r'Bội duy nhất của 24 trong đoạn từ 100 đến 140 là $24\cdot5=120$. Đội có 120 thành viên.')],
 [math(r'\operatorname{BCNN}(15;20;30)=60'),p(r'Sau 60 phút (1 giờ), ba tuyến lại cùng xuất phát. Thời điểm tiếp theo là 8 giờ sáng.')],
 [math(r'\operatorname{BCNN}(8;10;12)=120'),p(r'Bội của 120 lớn hơn 200 và nhỏ hơn 300 là $120\cdot2=240$. Có 240 học sinh.')],
]
parts = re.split(r'\\bai\{\d+\}', sources[2])[1:]; assert len(parts)==12
for i, (text, solution) in enumerate(zip(parts, word_solutions)):
    text = re.split(r'\\section\*|\\end\{document\}', text)[0]
    group = 'Dạng 1. ƯC – ƯCLN' if i < 6 else 'Dạng 2. BC – BCNN'
    add(3, [p(f'Bài {i+1}. '+clean(text))], solution, group, hint='Chia đều nhiều nhóm nhất: dùng ƯCLN. Tìm số hoặc thời điểm trùng nhau: dùng bội chung và BCNN.')

geometry_solutions = [
 [p(r'a) Tách khu vườn thành hình chữ nhật và hình vuông.'),math(r'S=18\cdot6+6\cdot6=144\ (\mathrm{m}^2)'),p(r'b) Tiền trồng cỏ:'),math(r'144\cdot55\,000=7\,920\,000\ (\text{đồng}).')],
 [p(r'a) Diện tích hình chữ nhật: $20\cdot8=160$ m². Diện tích hình thang: $(20+10)\cdot7:2=105$ m². Diện tích khu đất: $160+105=265$ m².'),p(r'b) Diện tích trồng rau: $265-25=240$ m². Khối lượng rau: $240\cdot3=720$ kg.')],
 [p(r'a) Diện tích hình chữ nhật: $16\cdot8=128$ m². Diện tích hình bình hành: $16\cdot6=96$ m². Diện tích khu đất: $128+96=224$ m².'),p(r'b) Diện tích trồng cỏ: $224-40=184$ m².'),math(r'40\cdot100\,000+184\cdot45\,000=12\,280\,000\ (\text{đồng}).')],
 [p(r'a) Diện tích sân: $18\cdot8+8\cdot6=192$ m².'),p(r'b) Đổi $50$ cm $=0{,}5$ m. Diện tích một viên: $0{,}5\cdot0{,}5=0{,}25$ m². Cần $192:0{,}25=768$ viên.'),math(r'768\cdot22\,000=16\,896\,000\ (\text{đồng}).')],
 [p(r'a) Diện tích khu vườn: $18\cdot9+12\cdot6=234$ m².'),math(r'P=18+9+6+6+12+15=66\ (\mathrm{m})'),p(r'b) Chiều dài hàng rào: $66-3=63$ m.'),math(r'63\cdot125\,000=7\,875\,000\ (\text{đồng}).')],
 [p(r'a) Diện tích bồn hoa: $12\cdot8:2=48$ m². Diện tích khu vườn: $20\cdot14=280$ m². Diện tích còn lại: $280-48=232$ m².'),p(r'b) Tổng chi phí:'),math(r'48\cdot150\,000+232\cdot60\,000=21\,120\,000\ (\text{đồng}).')],
]

# Six vector diagrams retain the original vertices, dimensions and split lines.
polygons = [([(0,0),(18,0),(18,12),(12,12),(12,6),(0,6)], [((12,6),(18,6))],[(9,-1.8,'18 m'),(-1.8,3,'6 m'),(15,13.6,'6 m'),(19.8,9,'6 m')]),
 ([(0,0),(20,0),(20,8),(15,15),(5,15),(0,8)], [((0,8),(20,8)),((10,8),(10,15))],[(10,-1.8,'20 m'),(-1.8,4,'8 m'),(10,16.6,'10 m'),(12,11.5,'7 m')]),
 ([(0,0),(16,0),(16,8),(21,14),(5,14),(0,8)], [((0,8),(16,8)),((5,8),(5,14))],[(8,-1.8,'16 m'),(-1.8,4,'8 m'),(13,15.6,'16 m'),(7,11,'6 m')]),
 ([(0,0),(18,0),(18,14),(10,14),(10,8),(0,8)], [((10,8),(18,8))],[(9,-1.8,'18 m'),(-1.8,4,'8 m'),(14,15.6,'8 m'),(19.8,11,'6 m')]),
 ([(0,0),(18,0),(18,9),(12,9),(12,15),(0,15)], [((0,9),(12,9))],[(9,-1.8,'18 m'),(19.8,4.5,'9 m'),(15,10.6,'6 m'),(14,12,'6 m'),(6,16.6,'12 m'),(-2,7.5,'15 m')]),
 ([(0,0),(20,0),(20,14),(0,14)], [((4,7),(16,7)),((10,3),(10,11))],[(10,-1.8,'20 m'),(22,7,'14 m'),(13,8.2,'12 m'),(8.2,9,'8 m')])]
def svg_diagram(i):
    points, dashed, labels = polygons[i]
    def xy(point): return (100+point[0]*22, 435-point[1]*22)
    def coords(points): return ' '.join(f'{x:.1f},{y:.1f}' for x,y in map(xy,points))
    output = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 505" role="img"><title>'+html.escape(f'Hình bài {i+1}, kích thước tính bằng mét')+'</title><rect width="660" height="505" rx="16" fill="#fff"/><g stroke="#334155" stroke-width="2.3" stroke-linejoin="round"><polygon points="'+coords(points)+'" fill="#e9f5ee"/>'
    if i==5: output += '<polygon points="'+coords([(4,7),(10,11),(16,7),(10,3)])+'" fill="#fce1ed"/>'
    for a,b in dashed:
        x1,y1=xy(a);x2,y2=xy(b)
        output += f'<path d="M{x1},{y1} L{x2},{y2}" fill="none" stroke-dasharray="7 6"/>'
    output += '</g><g font-family="Arial,sans-serif" font-size="21" fill="#243143" text-anchor="middle">'
    for x,y,label in labels:
        tx,ty=xy((x,y));output += f'<text x="{tx}" y="{ty}" dominant-baseline="middle">{html.escape(label)}</text>'
    return output+'</g></svg>'
parts = re.split(r'\\bai\{\d+\}', sources[3])[1:]; assert len(parts)==6
for i, (text, solution) in enumerate(zip(parts, geometry_solutions)):
    text = text.split(r'\end{document}')[0]
    figure_id = f'{PREFIX}-h{i+1}'; asset_id = figure_id+'-svg'; filename = asset_id+'.svg'
    svg = svg_diagram(i); (DATA / 'content/assets' / filename).write_text(svg)
    figures['data']['items'].append(dict(id=figure_id, source='chu_de_04.tex', engine='svg', tikz='', asset=asset_id))
    assets['data'].append(dict(id=asset_id,kind='figure-svg',file=filename,mime='image/svg+xml',sha1=hashlib.sha1(svg.encode()).hexdigest(),size=len(svg.encode()),source='chu_de_04.tex',driveId=None,uploadedAt=None,inUse=True))
    before, rest = text.split(r'\begin{center}', 1)
    after = rest.split(r'\end{center}', 1)[1]
    # Show a source-faithful figure between the statement and its subquestions.
    add(4, [p(f'Bài {i+1}. '+clean(before)), {'t':'figure','id':figure_id}, *[p(clean(x)) for x in re.split(r'\n\s*\n', after) if clean(x)]], solution, 'Vận dụng chu vi và diện tích', hint='Tách hình thành các hình quen thuộc. Đổi đơn vị trước khi tính diện tích gạch, rồi tính chi phí.')

proofs = [
 r'A=(3+3^2)+(3^3+3^4)+\cdots+(3^{2025}+3^{2026})=12(1+3^2+\cdots+3^{2024})',
 r'B=(5+5^2)+(5^3+5^4)+\cdots+(5^{2025}+5^{2026})=30(1+5^2+\cdots+5^{2024})',
 r'C=(7+7^2)+(7^3+7^4)+\cdots+(7^{2025}+7^{2026})=56(1+7^2+\cdots+7^{2024})',
 r'D=(2+2^2+2^3)+\cdots+(2^{2026}+2^{2027}+2^{2028})=14(1+2^3+\cdots+2^{2025})',
 r'E=(3+3^2+3^3)+\cdots+(3^{2026}+3^{2027}+3^{2028})=39(1+3^3+\cdots+3^{2025})',
 r'F=(5+5^2+5^3)+\cdots+(5^{2026}+5^{2027}+5^{2028})=155(1+5^3+\cdots+5^{2025})',
 r'M=6(1+2^2+\cdots+2^{2026})=14(1+2^3+\cdots+2^{2025})',
 r'N=3(1+2^2+\cdots+2^{2026})=7(1+2^3+\cdots+2^{2025})',
 r'P=4(1+3^2+\cdots+3^{2026})=13(1+3^3+\cdots+3^{2025})',
 r'Q=(4+4^2+4^3)+\cdots+(4^{2026}+4^{2027}+4^{2028})=84(1+4^3+\cdots+4^{2025})',
 r'3^{2026}+3^{2027}=3^{2026}(1+3)=12\cdot3^{2025}',
 r'2^{2028}-2^{2025}=2^{2025}(2^3-1)=7\cdot2^{2025}',
 r'5^{2026}-5^{2024}=5^{2024}(5^2-1)=24\cdot5^{2024}',
 r'7^{2027}+7^{2026}=7^{2026}(7+1)=8\cdot7^{2026}',
 r'3^{2026}+3^{2027}+3^{2028}=3^{2026}(1+3+9)=13\cdot3^{2026}',
 r'10^{2026}+10^{2027}+10^{2028}=10^{2026}(1+10+100)=111\cdot10^{2026}',
 r'2^{2026}+2^{2027}+2^{2028}+2^{2029}=2^{2026}(1+2+4+8)=15\cdot2^{2026}',
 r'5^{2026}-5^{2025}+5^{2024}=5^{2024}(25-5+1)=21\cdot5^{2024}',
]
divisors=['12','30','56','14','39','155','cả 6 và 14','cả 3 và 7','cả 4 và 13','84','12','7','24','8','13','111','15','21']
parts = re.split(r'\\bai\{\d+\}', sources[4])[1:]; assert len(parts)==18
for i, (text, proof, divisor) in enumerate(zip(parts, proofs, divisors)):
    text = re.split(r'\\section\*|\\end\{document\}', text)[0]
    solution = [p(r'Nhóm từng hai hoặc ba số hạng liên tiếp rồi đặt thừa số chung; số lượng số hạng chia hết cho kích thước nhóm.' if i<10 else 'Đặt lũy thừa có số mũ nhỏ nhất làm nhân tử chung.'),math(proof),p(f'Biểu thức được viết thành bội của {divisor}, nên có điều phải chứng minh.')]
    add(5, [p(f'Bài {i+1}. '+clean(text))], solution, 'Dạng 1. Tổng các lũy thừa' if i<10 else 'Dạng 2. Biểu thức chia hết', hint='Chọn nhóm sao cho tổng trong mỗi nhóm có thừa số cần chứng minh chia hết, hoặc đặt nhân tử chung.')

assert list(map(len, topic_ids)) == [26,28,12,6,18]
for i, ids in enumerate(topic_ids):
    sets['data'].append(dict(id=f'{PREFIX}-cd{i+1}',title=f'Ôn tập giữa kì I – Chủ đề {i+1}. {titles[i]}',chapterId=f'chuong-{chapters[i]}',questionIds=ids))
for path, data in [('content/questions.json',questions),('private/answer-keys.json',keys),('content/practice-sets.json',sets),('content/figures.json',figures),('content/assets.json',assets)]: save(path,data)
public = ROOT / 'public/on-tap-giua-ki-1'; public.mkdir(parents=True,exist_ok=True)
shutil.copy2(args.archive, public/'Toan_co_Trang_5_chu_de_TEX.zip')
sys.path.insert(0,str(ROOT.parent/'tmath-admin'))
from tmath.build import write_manifest
from tmath.store import DataDir
write_manifest(DataDir(DATA),'tmath-admin')
print('Imported 5 topics, 90 questions, 90 reference solutions and 6 SVG figures. Original TEX archive retained unchanged.')
