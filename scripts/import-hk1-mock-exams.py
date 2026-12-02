"""Import the two teacher-supplied HK1 papers using the existing mytex reader.

Python dependencies: standard library and the adjacent tmath-admin parser.
The generated SVG figures use the original question coordinates and dimensions.
Existing lessons, questions, assessments, and answer keys are retained.
"""
from __future__ import annotations
import argparse
import hashlib
import json
import math
from pathlib import Path
import re
import sys
from datetime import datetime, timezone

ROOT=Path(__file__).resolve().parents[1]
cli=argparse.ArgumentParser(description=__doc__)
cli.add_argument('--exam-one',type=Path,default=ROOT.parent/'de-cuoi-hoc-ki-1-toan-6-de-01_20261202_145843.tex')
cli.add_argument('--exam-two',type=Path,default=ROOT.parent/'toan-6-cuoi-hoc-ki-1-de-01_20261202_145152.tex')
cli.add_argument('--admin-dir',type=Path,default=ROOT.parent/'tmath-admin')
cli.add_argument('--data-root',type=Path,default=ROOT/'src/content/data')
args=cli.parse_args()
sys.path.insert(0,str(args.admin_dir))
from tmath import texparser as tp
from tmath.build import write_manifest
from tmath.store import DataDir

STAMP=datetime.now(timezone.utc).isoformat(timespec='seconds')
PREFIX='thi-thu-hk1-2026-'
def load(rel):return json.loads((args.data_root/rel).read_text())
def save(rel,obj):
    path=args.data_root/rel;path.parent.mkdir(parents=True,exist_ok=True)
    obj.update(updatedAt=STAMP,updatedBy='tmath-admin')
    path.write_text(json.dumps(obj,ensure_ascii=False,indent=1)+'\n')
def polars(angles,r=.75,cy=.65):
    return [(r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a))) for a in angles]
def poly(points):return '<polygon points="'+ ' '.join(f'{x:.5f},{y:.5f}' for x,y in points)+'"/>'
def mc_svg(which,question):
    square=poly([(-.6,0),(.6,0),(.6,1.2),(-.6,1.2)])
    rhombus=poly([(-.85,.6),(0,1.2),(.85,.6),(0,0)])
    trapezoid=poly([(-.85,0),(.85,0),(.45,.9),(-.45,.9)])
    circle='<circle cx="0" cy=".6" r=".6"/>'
    triangle=poly([(-.7,0),(.7,0),(0,1.2124)])
    parallelogram=poly([(-.85,0),(.4,0),(.85,.9),(-.4,.9)])
    if which==1 and question==6:
        shapes=[square,rhombus,poly(polars([90,162,234,306,18])),poly(polars([0,60,120,180,240,300]))]
    elif which==1 and question==7:
        shapes=[parallelogram,trapezoid,circle,triangle]
    elif which==1:
        arrow=poly([(-.8,.25),(0,.25),(0,0),(.8,.6),(0,1.2),(0,.95),(-.8,.95)])
        plus=poly([(-.25,1.35),(.25,1.35),(.25,.85),(.75,.85),(.75,.35),(.25,.35),(.25,-.15),(-.25,-.15),(-.25,.35),(-.75,.35),(-.75,.85),(-.25,.85)])
        shapes=[arrow,poly([(-.8,0),(.8,0),(.4,.95),(-.4,.95)]),plus,poly([(-.7,0),(.7,0),(.7,.35),(-.2,.35),(-.2,1.15),(-.7,1.15)])]
    elif question==6:
        shapes=[poly([(-.65,0),(.65,0),(0,1.05)]),poly([(-.75,0),(.75,0),(.75,.95),(-.75,.95)]),poly([(-.8,0),(.55,0),(.9,.95),(-.45,.95)]),poly([(-.8,.55),(0,1.15),(.8,.55),(0,-.05)])]
    elif question==7:
        heart='<path d="M 0,-.05 C -.25,.15 -.78,.48 -.72,.80 C -.68,1.20 -.20,1.25 0,.93 C .20,1.25 .68,1.20 .72,.80 C .78,.48 .25,.15 0,-.05 Z"/>'
        shapes=[heart,poly([(-.8,0),(.5,0),(.9,.95),(-.4,.95)]),poly([(-.7,0),(.8,0),(.8,.35),(-.15,.35),(-.15,1.05),(-.7,1.05)]),poly([(-.75,0),(.75,0),(-.75,1)])]
    else:
        star=[((.75 if j%2==0 else .32)*math.cos(math.radians(90+j*36)),.5+(.75 if j%2==0 else .32)*math.sin(math.radians(90+j*36))) for j in range(10)]
        shapes=[poly([(-.7,0),(.7,0),(0,1.1)]),poly([(-.8,0),(.8,0),(.45,.95),(-.45,.95)]),poly([(-.8,0),(.8,0),(.8,.9),(-.8,.9)]),poly(star)]
    groups=[]
    for i,shape in enumerate(shapes):
        x=90+180*i
        groups.append(f'<g transform="translate({x},132) scale(64,-64)" fill="#E8EFFD" stroke="#334155" stroke-width=".028" stroke-linejoin="round">{shape}</g><text x="{x}" y="174" text-anchor="middle">Hình {i+1}</text>')
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 192" role="img"><title>Bốn hình được đánh số từ Hình 1 đến Hình 4</title><rect width="720" height="192" rx="12" fill="white"/><g font-family="Arial, sans-serif" font-size="17" fill="#17263F">'+''.join(groups)+'</g></svg>'

def dimensions():
    return '<defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse"><path d="M0,0 L6,3 L0,6" fill="none" stroke="#334155" stroke-width="1"/></marker></defs>'
def dim(x1,y1,x2,y2,label,tx,ty):
    return f'<path d="M{x1},{y1} L{x2},{y2}" fill="none" stroke="#334155" stroke-width="1.5" marker-start="url(#arrow)" marker-end="url(#arrow)"/><text x="{tx}" y="{ty}" text-anchor="middle" font-size="19">{label}</text>'
def yard_svg(split=False):
    pts='100,365 532,365 532,221 316,221 316,77 100,77'
    interior='<rect x="100" y="77" width="216" height="288" fill="#E8EFFD"/><rect x="316" y="221" width="216" height="144" fill="#E3F4EC"/><path d="M316,365 V221" stroke="#334155" stroke-width="2" stroke-dasharray="7 5"/>' if split else ''
    labels=('<text x="208" y="220" text-anchor="middle">Hình 1</text><text x="424" y="300" text-anchor="middle">Hình 2</text>' if split else '<text x="208" y="204" text-anchor="middle" font-size="18">SÂN TRƯỜNG</text>')
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 445" role="img"><title>Sân hình chữ L có cạnh đáy 12 m, cạnh trái 8 m, cạnh trên 6 m và cạnh phải 4 m</title>'+dimensions()+'<rect width="660" height="445" fill="white"/><g font-family="Arial, sans-serif" fill="#17263F"><polygon points="'+pts+'" fill="#FFF0E6"/>'+interior+'<polygon points="'+pts+'" fill="none" stroke="#334155" stroke-width="2.5"/>'+dim(100,402,532,402,'12 m',316,433)+dim(60,77,60,365,'8 m',30,226)+dim(100,40,316,40,'6 m',208,26)+dim(580,221,580,365,'4 m',614,300)+labels+'</g></svg>'
def garden_svg():
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 475" role="img"><title>Khu vườn hình chữ nhật 14 m nhân 9 m, bồn hoa bên trong cách đều bốn cạnh 1 m</title>'+dimensions()+'''<rect width="720" height="475" fill="white"/><g font-family="Arial, sans-serif" fill="#17263F"><rect x="105" y="78" width="490" height="315" fill="#FFF0E6" stroke="#334155" stroke-width="2.5"/><rect x="140" y="113" width="420" height="245" fill="#E3F4EC" stroke="#334155" stroke-width="2"/><text x="350" y="245" text-anchor="middle" font-size="22">BỒN HOA</text>'''+dim(105,40,595,40,'14 m',350,25)+dim(57,78,57,393,'9 m',27,240)+dim(105,280,140,280,'1 m',122,267)+'''<rect x="110" y="435" width="30" height="22" fill="#FFF0E6" stroke="#334155"/><text x="152" y="452" font-size="17">Lối đi</text><rect x="365" y="435" width="30" height="22" fill="#E3F4EC" stroke="#334155"/><text x="408" y="452" font-size="17">Bồn hoa</text></g></svg>'''

RUBRICS={
 1:[
  [('a) Cộng hai số nguyên khác dấu và tìm được kết quả $-49$.',1),('b) Đặt thừa số chung $25$ và tính được $-500$.',.75),('c) Tính các lũy thừa, thực hiện đúng thứ tự và được $-20$.',.5)],
  [('a) Chuyển vế đúng và kết luận $x=-35$.',.75),('b) Tính $-2^3-4=-12$, giải và kết luận $x=-1$.',.5)],
  [('Lập điều kiện chia hết và tìm được $\\mathrm{BCNN}(8;12;15)=120$.',.5),('Chọn đúng bội trong khoảng đã cho và kết luận $120$ quyển vở.',.5)],
  [('a) Tính tiền hàng và tiền sau giảm giá: $115\\,000$ đồng.',.75),('b) Còn $45\\,000$ đồng, mua thêm tối đa $6$ quyển và dư $3\\,000$ đồng.',.75)],
  [('a) Tính các cạnh còn thiếu là $6$ m và $4$ m.',.25),('a) Tính chu vi $40$ m.',.25),('a) Tính diện tích $72$ m$^2$.',.5),('b) Phương án A cần $450$ viên, tổng chi phí $7\\,400\\,000$ đồng.',.5),('b) Phương án B cần $288$ viên, chi phí $6\\,912\\,000$ đồng; chọn B, dư $88\\,000$ đồng.',.5)],
 ],
 2:[
  [('a) Cộng đúng và tìm được kết quả $-46$.',1),('b) Đặt thừa số chung $42$ và tính được $-4200$.',.75),('c) Tính hoặc nhóm các lũy thừa đúng, được $-1638$.',.5)],
  [('a) Chuyển vế đúng và kết luận $x=-46$.',.75),('b) Tính $-2^5-4=-36$, giải và kết luận $x=-1$.',.5)],
  [('Lập điều kiện chia hết và tìm được $\\mathrm{BCNN}(16;20;24)=240$.',.5),('Chọn bội trong khoảng đã cho và kết luận $480$ quyển vở.',.5)],
  [('a) Tính tiền hàng $216\\,000$ đồng, sau giảm giá còn $196\\,000$ đồng.',.75),('b) Còn $54\\,000$ đồng, mua thêm tối đa $6$ quyển vở.',.75)],
  [('a) Tính chu vi khu vườn $46$ m.',.5),('a) Tính diện tích khu vườn $126$ m$^2$.',.5),('b) Tính bồn hoa $12\\times7=84$ m$^2$, lối đi $42$ m$^2$.',.25),('b) Phương án A cần ít nhất $263$ viên, chi phí $5\\,247\\,000$ đồng nếu tận dụng gạch cắt.',.25),('b) Phương án B cần $168$ viên, chi phí $5\\,376\\,000$ đồng.',.25),('b) Cả hai phương án trong ngân sách; A tiết kiệm hơn $129\\,000$ đồng. Chấp nhận chọn B nếu giải thích đúng yêu cầu ngân sách.',.25)],
 ]
}

papers=load('content/assessments.json');questions=load('content/questions.json');keys=load('private/answer-keys.json');figures=load('content/figures.json');assets=load('content/assets.json')
papers['data']=[x for x in papers['data'] if not x['id'].startswith(PREFIX)]
questions['data']=[x for x in questions['data'] if not x['id'].startswith(PREFIX)]
keys['data']={k:v for k,v in keys['data'].items() if not k.startswith(PREFIX)}
figures['data']['items']=[x for x in figures['data']['items'] if not x['id'].startswith(PREFIX)]
assets['data']=[x for x in assets['data'] if not x['id'].startswith(PREFIX)]

for number,path in enumerate([args.exam_one,args.exam_two],1):
    source=tp.strip_comments(path.read_text())
    source=re.sub(r'\\renewcommand\s*\{\\arraystretch\}\s*\{[^{}]*\}','',source)
    source=re.sub(r'\\rowcolor(?:\[[^\]]*\])?\s*\{[^{}]*\}','',source)
    source=source.replace(r'\itshape','')
    source=re.sub(r'\\hfill\b',' ',source)
    source=re.sub(r'\\begin\{eqnarray\*\}(.*?)\\end\{eqnarray\*\}',lambda m:r'\[\begin{aligned}'+m[1].replace('&=&','&=')+r'\end{aligned}\]',source,flags=re.S)
    bodies=re.findall(r'\\begin\{ex\}(.*?)\\end\{ex\}',source,re.S)
    assert len(bodies)==13,(path,len(bodies))
    exam_id=f'{PREFIX}de-{number:02d}';fig_no=[0]
    svgs=[mc_svg(number,q) for q in [6,7,8]]+([yard_svg(),yard_svg(True)] if number==1 else [garden_svg()])
    def register_figure(tikz):
        fig_no[0]+=1;fid=f'{exam_id}-h{fig_no[0]}';aid=f'{fid}-svg';name=aid+'.svg'
        svg=svgs[fig_no[0]-1]
        dest=args.data_root/'content/assets'/name;dest.parent.mkdir(exist_ok=True,parents=True);dest.write_text(svg)
        figures['data']['items'].append(dict(id=fid,engine='svg',tikz=tikz,asset=aid))
        assets['data'].append(dict(id=aid,kind='figure-svg',file=name,mime='image/svg+xml',sha1=hashlib.sha1(svg.encode()).hexdigest(),driveId=None,source=path.name,inUse=True))
        return fid
    ctx=tp.Context(on_figure=register_figure,on_question=lambda *_:None)
    ids=[];points={}
    for position,body in enumerate(bodies,1):
        q=tp.parse_question(body,ctx)
        qid=f'{exam_id}-c{position}';ids.append(qid)
        pts=.25 if position<=8 else [2.25,1.25,1,1.5,2][position-9];points[qid]=pts
        answer=q.pop('answer',None);solution=q.pop('solution')
        rubric=[dict(text=t,points=p) for t,p in RUBRICS[number][position-9]] if position>8 else None
        if number==2 and position==13:
            q['stem'].append({'t':'p','text':'Để thống nhất cách tính số gạch, giả sử được cắt và tận dụng các phần gạch còn lại, không tính hao hụt khi thi công.'})
            solution.append({'t':'p','text':'Lưu ý khi tự chấm: theo yêu cầu không vượt ngân sách, cả A và B đều đáp ứng. Nếu ưu tiên tổng chi phí thấp hơn và tận dụng được gạch cắt thì nên chọn A. Chấp nhận phương án B khi bài làm tính đúng chi phí và giải thích phù hợp yêu cầu ngân sách.'})
        chapters=[1,1,2,3,3,4,5,5,3,3,2,1,4]
        lessons=[1,6,9 if number==1 else 8,13,13,18 if number==1 else 19,21,22,14,14,12,5,20]
        q.update(id=qid,source=path.name,position=position,part='Phần I. Trắc nghiệm (2 điểm)' if position<=8 else 'Phần II. Tự luận (8 điểm)',tag=None,chapter=chapters[position-1],lessonId=f't6-c{chapters[position-1]}-b{lessons[position-1]}',difficulty='co-ban' if position<=10 else 'van-dung',points=pts,version=1,status='published',gameEligible=False,origin='tex',hints=[],texHash=hashlib.sha1(body.encode()).hexdigest())
        assert q['type']==('single' if position<=8 else 'essay')
        assert solution and (position>8 or len(q['options'])==4)
        key=dict(version=1,answer=answer,solution=solution)
        if rubric:
            assert abs(sum(x['points'] for x in rubric)-pts)<1e-9
            key['rubric']=rubric
        questions['data'].append(q);keys['data'][qid]=key
    assert fig_no[0]==len(svgs) and sum(points.values())==10
    papers['data'].append(dict(id=exam_id,type='cuoi-ki',title=f'Thi thử cuối học kì I – Đề {number:02d}',variant='thi-thu-hk1-2026',source=path.name,questionIds=ids,durationMinutes=90,mode='tu-luyen',status='published',shuffle=False,points=points))

for rel,obj in [('content/assessments.json',papers),('content/questions.json',questions),('private/answer-keys.json',keys),('content/figures.json',figures),('content/assets.json',assets)]:save(rel,obj)
write_manifest(DataDir(args.data_root),'tmath-admin')
print('Imported 2 mock exams, 26 questions, 26 solutions, 10 essay rubrics and 9 SVG figures.')
print('Parser diagnostics:',dict(tp.unknown_commands))
