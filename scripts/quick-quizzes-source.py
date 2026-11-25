# -*- coding: utf-8 -*-
"""Nguồn BẢN NHÁP "Kiểm tra nhanh – Em đã hiểu bài chưa?" cho Toán 6 (KNTT).
Do trợ lý soạn, trạng thái 'draft': học sinh CHỈ thấy sau khi giáo viên duyệt trong Khu vực giáo viên.
Chạy: python3 scripts/quick-quizzes-source.py  -> ../tmath-admin/seed/quick-quizzes.json (có kiểm tra đáp án tự động)."""
import json, math, os
from itertools import permutations

def p(t): return {"t": "p", "text": t}
def m(t): return {"t": "math", "tex": t}
def L(*items): return {"t": "list", "lettered": True, "items": [list(i) if isinstance(i, (list, tuple)) else [p(i)] for i in items]}
SRC = "TMath – bản nháp Kiểm tra nhanh (trợ lý soạn, chờ giáo viên duyệt)"
Q = []; QUIZ = []

def mcq(qid, lesson, ch, stem, opts, ans, sol, diff="co-ban", hint=None):
    assert len(opts) == 4 and len(set(opts)) == 4
    Q.append(dict(id=qid, source=SRC, origin="tro-ly", chapter=ch, lessonId=lesson, difficulty=diff, level=None, part=None, tag="kiem-tra-nhanh",
                  type="single", stem=stem, options=opts, answer=ans, solution=sol, hints=[hint] if hint else [], version=1, status="draft", gameEligible=True))

def essay(qid, lesson, ch, stem, sol, rubric, final, diff="van-dung", hint=None, default_points=None):
    tot = sum(r["points"] for r in rubric)
    assert abs(tot - default_points) < 1e-9, (qid, tot, default_points)
    Q.append(dict(id=qid, source=SRC, origin="tro-ly", chapter=ch, lessonId=lesson, difficulty=diff, level=None, part=None, tag="kiem-tra-nhanh",
                  type="essay", stem=stem, solution=sol, rubric=rubric, finalAnswer=final, hints=[hint] if hint else [], points=default_points,
                  version=1, status="draft", gameEligible=False))

def R(text, pts, final=False):
    d = {"text": text, "points": pts}
    if final: d["final"] = True
    return d

def quiz(lesson, ids):
    QUIZ.append(dict(lessonId=lesson, questionIds=ids, points=[1, 1, 3, 5], status="draft"))

# ---------------- Bài 1. Tập hợp ----------------
A = {x for x in range(0, 100) if x < 4}; assert A == {0, 1, 2, 3}
mcq("kn-t6-c1-b1-c2", "t6-c1-b1", 1, [p(r"Cho tập hợp $A=\{x\in\mathbb N\mid x<4\}$. Khẳng định nào sau đây đúng?")],
    [r"$4\in A$", r"$0\notin A$", r"$3\in A$", r"$A=\{1;2;3\}$"], 2,
    [p(r"Ta có $A=\{0;1;2;3\}$ nên $3\in A$."), p(r"$4\notin A$ vì $4$ không nhỏ hơn $4$; $0\in A$ vì $0\in\mathbb N$ và $0<4$; $A$ có cả phần tử $0$ nên $A\neq\{1;2;3\}$.")],
    hint="Liệt kê các số tự nhiên nhỏ hơn 4, nhớ rằng 0 cũng là số tự nhiên.")
B = [x for x in range(0, 50) if 5 < x <= 10]; assert B == [6, 7, 8, 9, 10]
essay("kn-t6-c1-b1-c3", "t6-c1-b1", 1,
      [p(r"Gọi $B$ là tập hợp các số tự nhiên lớn hơn $5$ và không vượt quá $10$."),
       L(r"Viết tập hợp $B$ bằng hai cách: liệt kê các phần tử và chỉ ra tính chất đặc trưng cho các phần tử.",
         r"Điền kí hiệu $\in$ hoặc $\notin$ thích hợp: $5\ \square\ B$; $10\ \square\ B$.")],
      [L([p(r"Liệt kê: $B=\{6;7;8;9;10\}$."), p(r"Tính chất đặc trưng: $B=\{x\in\mathbb N\mid 5<x\le 10\}$ (hoặc $B=\{x\in\mathbb N\mid 5<x<11\}$).")],
         [p(r"$5\notin B$ (vì $5$ không lớn hơn $5$); $10\in B$ (vì $10$ không vượt quá $10$).")])],
      [R(r"Liệt kê đúng $B=\{6;7;8;9;10\}$", 1, True), R(r"Viết đúng tính chất đặc trưng, ví dụ $B=\{x\in\mathbb N\mid 5<x\le 10\}$ (chấp nhận cách viết tương đương đúng)", 1),
       R(r"Điền đúng $5\notin B$", 0.5), R(r"Điền đúng $10\in B$", 0.5)],
      {"label": r"Tập hợp $B$ (liệt kê phần tử)", "kind": "set", "accept": ["{6;7;8;9;10}"]}, diff="co-ban", default_points=3,
      hint="“Không vượt quá 10” nghĩa là nhỏ hơn hoặc bằng 10.")
C = [n for n in range(10, 100) if n // 10 + n % 10 == 5]; assert C == [14, 23, 32, 41, 50]
D = [n for n in C if n % 2 == 0]; assert D == [14, 32, 50]
essay("kn-t6-c1-b1-c4", "t6-c1-b1", 1,
      [p(r"Gọi $C$ là tập hợp các số tự nhiên có hai chữ số mà tổng hai chữ số bằng $5$."),
       L(r"Viết tập hợp $C$ bằng cách liệt kê các phần tử.", r"Tập hợp $C$ có bao nhiêu phần tử?",
         r"Viết tập hợp $D$ gồm các phần tử của $C$ là số chẵn.")],
      [L([p(r"Chữ số hàng chục khác $0$ và không lớn hơn $5$. Xét lần lượt chữ số hàng chục là $1;2;3;4;5$ thì chữ số hàng đơn vị tương ứng là $4;3;2;1;0$."), p(r"Vậy $C=\{14;23;32;41;50\}$.")],
         r"Tập hợp $C$ có $5$ phần tử.", r"$D=\{14;32;50\}$.")],
      [R(r"Câu a: liệt kê đúng, đủ $C=\{14;23;32;41;50\}$ (thiếu hoặc thừa mỗi số trừ $0{,}5$ điểm)", 2), R(r"Câu b: $C$ có $5$ phần tử", 1, True),
       R(r"Câu c: $D=\{14;32;50\}$ (thiếu số $50$ hoặc thừa số lẻ trừ $0{,}5$ điểm/số)", 2)],
      {"label": r"Số phần tử của tập hợp $C$", "kind": "number", "accept": ["5"]}, default_points=5,
      hint="Xét lần lượt chữ số hàng chục từ 1 đến 5.")
quiz("t6-c1-b1", ["t6-c1-on-tap-c1", "kn-t6-c1-b1-c2", "kn-t6-c1-b1-c3", "kn-t6-c1-b1-c4"])

# ---------------- Bài 2. Cách ghi số tự nhiên ----------------
assert str(8532079)[1] == "5" and 5 * 10**5 == 500000
mcq("kn-t6-c1-b2-c2", "t6-c1-b2", 1, [p(r"Trong số $8\,532\,079$, chữ số $5$ có giá trị là")],
    [r"$5$", r"$500$", r"$500\,000$", r"$50\,000$"], 2,
    [p(r"Chữ số $5$ đứng ở hàng trăm nghìn nên có giá trị $5\cdot100\,000=500\,000$.")])
n = 5 * 10**6 + 3 * 10**5 + 4 * 10**3 + 6 * 10; assert n == 5304060
essay("kn-t6-c1-b2-c3", "t6-c1-b2", 1,
      [L(r"Viết số tự nhiên gồm $5$ triệu, $3$ trăm nghìn, $4$ nghìn và $6$ chục.", r"Viết số đó thành tổng giá trị các chữ số của nó.")],
      [L(r"Số cần viết là $5\,304\,060$.", [m(r"5\,304\,060=5\cdot1\,000\,000+3\cdot100\,000+4\cdot1\,000+6\cdot10.")])],
      [R(r"Câu a: viết đúng $5\,304\,060$", 1.5, True), R(r"Câu b: viết đúng tổng $5\cdot1\,000\,000+3\cdot100\,000+4\cdot1\,000+6\cdot10$ (chấp nhận có thêm các số hạng bằng $0$)", 1.5)],
      {"label": "Số cần viết ở câu a", "kind": "number", "accept": ["5304060"]}, diff="co-ban", default_points=3)
roman = {14: "XIV", 26: "XXVI", 29: "XXIX", 12: "XII", 24: "XXIV", 30: "XXX"}
def to_roman(x):
    s = ""
    for v, r in [(10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]:
        while x >= v: s += r; x -= v
    return s
assert all(to_roman(k) == v for k, v in roman.items())
four = [x for x in range(1000, 10000) if len(set(str(x))) == 4]; assert four[0] == 1023 and four[-1] == 9876
essay("kn-t6-c1-b2-c4", "t6-c1-b2", 1,
      [L(r"Đọc các số La Mã: $\mathrm{XIV}$; $\mathrm{XXVI}$; $\mathrm{XXIX}$.", r"Viết các số $12$; $24$; $30$ bằng số La Mã.",
         r"Viết số tự nhiên nhỏ nhất và số tự nhiên lớn nhất có bốn chữ số khác nhau.")],
      [L(r"$\mathrm{XIV}=14$; $\mathrm{XXVI}=26$; $\mathrm{XXIX}=29$.", r"$12=\mathrm{XII}$; $24=\mathrm{XXIV}$; $30=\mathrm{XXX}$.",
         r"Số nhỏ nhất có bốn chữ số khác nhau là $1\,023$ (chữ số hàng nghìn khác $0$ và nhỏ nhất là $1$, các hàng sau lần lượt nhỏ nhất là $0;2;3$). Số lớn nhất là $9\,876$.")],
      [R(r"Câu a: đọc đúng mỗi số $0{,}5$ điểm", 1.5), R(r"Câu b: viết đúng mỗi số $0{,}5$ điểm", 1.5),
       R(r"Câu c: số nhỏ nhất $1\,023$ (có giải thích)", 1, True), R(r"Câu c: số lớn nhất $9\,876$", 1)],
      {"label": "Số nhỏ nhất có bốn chữ số khác nhau", "kind": "number", "accept": ["1023"]}, default_points=5)
quiz("t6-c1-b2", ["t6-c1-on-tap-c2", "kn-t6-c1-b2-c2", "kn-t6-c1-b2-c3", "kn-t6-c1-b2-c4"])

# ---------------- Bài 3. Thứ tự trong tập hợp các số tự nhiên ----------------
assert [x for x in range(30) if 7 <= x < 10] == [7, 8, 9]
mcq("kn-t6-c1-b3-c2", "t6-c1-b3", 1, [p(r"Tập hợp các số tự nhiên $x$ thỏa mãn $7\le x<10$ là")],
    [r"$\{7;8;9;10\}$", r"$\{8;9\}$", r"$\{7;8;9\}$", r"$\{8;9;10\}$"], 2,
    [p(r"$x$ có thể bằng $7$ (vì $7\le x$) nhưng không bằng $10$ (vì $x<10$). Vậy tập hợp cần tìm là $\{7;8;9\}$.")])
assert [x for x in range(30) if 12 < x <= 16] == [13, 14, 15, 16]
essay("kn-t6-c1-b3-c3", "t6-c1-b3", 1,
      [L(r"Viết tập hợp $A=\{x\in\mathbb N\mid 12<x\le 16\}$ bằng cách liệt kê các phần tử.",
         r"Viết ba số tự nhiên liên tiếp tăng dần, trong đó số ở giữa là $a$ ($a\in\mathbb N^*$).")],
      [L(r"$A=\{13;14;15;16\}$.", r"Ba số đó là $a-1;\ a;\ a+1$ (vì $a\ge1$ nên $a-1$ là số tự nhiên).")],
      [R(r"Câu a: $A=\{13;14;15;16\}$", 1.5, True), R(r"Câu b: viết đúng $a-1;\ a;\ a+1$", 1.5)],
      {"label": r"Tập hợp $A$ (liệt kê phần tử)", "kind": "set", "accept": ["{13;14;15;16}"]}, diff="co-ban", default_points=3)
h = {"An": 148, "Bình": 152, "Chi": 145, "Dũng": 150, "Mai": 147}
assert sorted(h.values()) == [145, 147, 148, 150, 152] and sorted(v for v in h.values() if 147 < v < 152) == [148, 150]
essay("kn-t6-c1-b3-c4", "t6-c1-b3", 1,
      [p(r"Chiều cao của năm bạn trong nhóm học tập là: An $148$ cm; Bình $152$ cm; Chi $145$ cm; Dũng $150$ cm; Mai $147$ cm."),
       L(r"Sắp xếp các số đo chiều cao trên theo thứ tự tăng dần.", r"Bạn nào cao nhất? Bạn nào thấp nhất?",
         r"Viết tập hợp $M$ các số đo chiều cao (theo cm) lớn hơn $147$ và nhỏ hơn $152$ trong các số đo trên.")],
      [L(r"$145<147<148<150<152$.", r"Bình cao nhất ($152$ cm), Chi thấp nhất ($145$ cm).", r"$M=\{148;150\}$.")],
      [R("Câu a: sắp xếp đúng thứ tự tăng dần", 2), R("Câu b: nêu đúng bạn cao nhất và bạn thấp nhất (mỗi ý $0{,}5$ điểm)", 1),
       R(r"Câu c: $M=\{148;150\}$", 2, True)],
      {"label": r"Tập hợp $M$", "kind": "set", "accept": ["{148;150}"]}, default_points=5)
quiz("t6-c1-b3", ["t6-c1-on-tap-c3", "kn-t6-c1-b3-c2", "kn-t6-c1-b3-c3", "kn-t6-c1-b3-c4"])

# ---------------- Bài 4. Phép cộng và phép trừ ----------------
mcq("kn-t6-c1-b4-c1", "t6-c1-b4", 1, [p(r"Khi tính $25+37+75=(25+75)+37$, ta đã sử dụng tính chất nào của phép cộng?")],
    ["Chỉ tính chất giao hoán", "Chỉ tính chất kết hợp", "Tính chất giao hoán và tính chất kết hợp", "Tính chất phân phối của phép nhân đối với phép cộng"], 2,
    [p(r"Đổi chỗ $37$ và $75$ là dùng tính chất giao hoán; nhóm $25$ với $75$ là dùng tính chất kết hợp.")])
assert 155 + 245 == 400
mcq("kn-t6-c1-b4-c2", "t6-c1-b4", 1, [p(r"Số tự nhiên $x$ thỏa mãn $x-245=155$ là")], [r"$90$", r"$300$", r"$400$", r"$390$"], 2,
    [p(r"$x=155+245=400$. Thử lại: $400-245=155$.")])
assert 135 + 360 + 65 + 40 == 600 and 463 + 318 + 137 + 82 == 1000
essay("kn-t6-c1-b4-c3", "t6-c1-b4", 1, [p("Tính nhanh:"), L(r"$135+360+65+40$;", r"$463+318+137+82$.")],
      [L([m(r"135+360+65+40=(135+65)+(360+40)=200+400=600.")], [m(r"463+318+137+82=(463+137)+(318+82)=600+400=1\,000.")])],
      [R(r"Câu a: nhóm hợp lí và ra kết quả $600$", 1.5, True), R(r"Câu b: nhóm hợp lí và ra kết quả $1\,000$", 1.5)],
      {"label": "Kết quả câu a", "kind": "number", "accept": ["600"]}, diff="co-ban", default_points=3,
      hint="Nhóm các số hạng có tổng tròn trăm.")
sang = 1250000; chieu = sang + 380000; toi = chieu - 520000; assert (chieu, toi, sang + chieu + toi) == (1630000, 1110000, 3990000)
essay("kn-t6-c1-b4-c4", "t6-c1-b4", 1,
      [p(r"Một cửa hàng buổi sáng bán được $1\,250\,000$ đồng. Buổi chiều bán được nhiều hơn buổi sáng $380\,000$ đồng. Buổi tối bán được ít hơn buổi chiều $520\,000$ đồng."),
       L("Buổi chiều cửa hàng bán được bao nhiêu tiền?", "Buổi tối cửa hàng bán được bao nhiêu tiền?", "Cả ngày cửa hàng bán được bao nhiêu tiền?")],
      [L(r"Buổi chiều: $1\,250\,000+380\,000=1\,630\,000$ (đồng).", r"Buổi tối: $1\,630\,000-520\,000=1\,110\,000$ (đồng).",
         r"Cả ngày: $1\,250\,000+1\,630\,000+1\,110\,000=3\,990\,000$ (đồng).")],
      [R(r"Câu a: phép tính và kết quả $1\,630\,000$ đồng", 1.5), R(r"Câu b: phép tính và kết quả $1\,110\,000$ đồng", 1.5),
       R(r"Câu c: phép tính và kết quả $3\,990\,000$ đồng (sai từ câu trước nhưng cách làm đúng: cho $1$ điểm)", 2, True)],
      {"label": "Số tiền cả ngày (đồng)", "kind": "number", "accept": ["3990000"]}, default_points=5)
quiz("t6-c1-b4", ["kn-t6-c1-b4-c1", "kn-t6-c1-b4-c2", "kn-t6-c1-b4-c3", "kn-t6-c1-b4-c4"])

# ---------------- Bài 5. Phép nhân và phép chia ----------------
assert 25 * 37 * 4 == 3700
mcq("kn-t6-c1-b5-c2", "t6-c1-b5", 1, [p(r"Tính nhanh $25\cdot37\cdot4$ được kết quả là")], [r"$3\,700$", r"$370$", r"$37\,000$", r"$925$"], 0,
    [p(r"$25\cdot37\cdot4=(25\cdot4)\cdot37=100\cdot37=3\,700$.")])
assert 36 * 47 + 36 * 53 == 3600 and 144 // 12 == 12
essay("kn-t6-c1-b5-c3", "t6-c1-b5", 1, [L(r"Tính nhanh $36\cdot47+36\cdot53$.", r"Tìm số tự nhiên $x$, biết $12\cdot x=144$.")],
      [L([m(r"36\cdot47+36\cdot53=36\cdot(47+53)=36\cdot100=3\,600.")], r"$x=144:12=12$. Thử lại: $12\cdot12=144$.")],
      [R(r"Câu a: dùng tính chất phân phối, ra $3\,600$", 1.5, True), R(r"Câu b: $x=12$ (có phép tính)", 1.5)],
      {"label": "Kết quả câu a", "kind": "number", "accept": ["3600"]}, diff="co-ban", default_points=3)
q, r = divmod(1250, 48); assert (q, r) == (26, 2) and math.ceil(1250 / 48) == 27
essay("kn-t6-c1-b5-c4", "t6-c1-b5", 1,
      [p(r"Thư viện cần đóng $1\,250$ quyển sách vào các thùng. Mỗi thùng chứa được nhiều nhất $48$ quyển."),
       L("Nếu xếp đầy từng thùng thì được bao nhiêu thùng đầy và còn dư bao nhiêu quyển?", "Cần ít nhất bao nhiêu thùng để đóng hết số sách?",
         r"Viết phép chia ở câu a dưới dạng $a=b\cdot q+r$ và nêu điều kiện của số dư $r$.")],
      [L(r"$1\,250:48$ được thương $26$, dư $2$. Vậy có $26$ thùng đầy, còn dư $2$ quyển.", r"$2$ quyển còn dư cần thêm một thùng nữa: ít nhất $26+1=27$ thùng.",
         r"$1\,250=48\cdot26+2$; số dư phải nhỏ hơn số chia: $r<48$ (ở đây $r=2$, phép chia có dư nên $0<r<48$).")],
      [R(r"Câu a: $26$ thùng đầy, dư $2$ quyển", 2), R(r"Câu b: ít nhất $27$ thùng (có giải thích)", 1.5, True), R(r"Câu c: $1\,250=48\cdot26+2$ ($1$ điểm); nêu được $r<48$ – chấp nhận $0\le r<48$ hoặc $0<r<48$ ($0{,}5$ điểm)", 1.5)],
      {"label": "Số thùng ít nhất cần dùng", "kind": "number", "accept": ["27"]}, default_points=5)
quiz("t6-c1-b5", ["t6-c1-on-tap-c4", "kn-t6-c1-b5-c2", "kn-t6-c1-b5-c3", "kn-t6-c1-b5-c4"])

# ---------------- Bài 6. Lũy thừa ----------------
mcq("kn-t6-c1-b6-c2", "t6-c1-b6", 1, [p(r"Viết gọn tích $5\cdot5\cdot5\cdot5$ dưới dạng lũy thừa được")], [r"$4^5$", r"$5^4$", r"$5\cdot4$", r"$5^5$"], 1,
    [p(r"Tích của $4$ thừa số bằng nhau, mỗi thừa số bằng $5$, là $5^4$.")])
assert (2**5, 3**4, 10**3) == (32, 81, 1000)
essay("kn-t6-c1-b6-c3", "t6-c1-b6", 1, [L(r"Tính $2^5$; $3^4$; $10^3$.", r"Viết kết quả dưới dạng một lũy thừa: $7^3\cdot7^5$; $\ a^9:a^4$ ($a\neq0$).")],
      [L(r"$2^5=32$; $3^4=81$; $10^3=1\,000$.", r"$7^3\cdot7^5=7^{3+5}=7^8$; $\ a^9:a^4=a^{9-4}=a^5$.")],
      [R(r"Câu a: $2^5=32$", 0.5), R(r"Câu a: $3^4=81$", 0.5, True), R(r"Câu a: $10^3=1\,000$", 0.5), R(r"Câu b: mỗi kết quả đúng $0{,}75$ điểm", 1.5)],
      {"label": r"Giá trị của $3^4$", "kind": "number", "accept": ["81"]}, diff="co-ban", default_points=3)
assert 2**3 < 3**2 and 2**6 == 64 and 2**5 == 32
essay("kn-t6-c1-b6-c4", "t6-c1-b6", 1,
      [L(r"So sánh $2^3$ và $3^2$.", r"Tìm số tự nhiên $n$, biết $2^n=64$.",
         r"Một tế bào cứ sau mỗi giờ lại phân chia thành $2$ tế bào. Hỏi sau $5$ giờ, từ $1$ tế bào ban đầu có bao nhiêu tế bào? Viết kết quả dưới dạng lũy thừa rồi tính.")],
      [L(r"$2^3=8$, $3^2=9$ nên $2^3<3^2$.", r"$64=2^6$ nên $n=6$.", r"Sau mỗi giờ số tế bào gấp đôi: sau $5$ giờ có $2^5=32$ tế bào.")],
      [R(r"Câu a: tính đúng và kết luận $2^3<3^2$", 1.5), R(r"Câu b: $n=6$", 1.5), R(r"Câu c: viết được $2^5$ ($1$ điểm) và tính đúng $32$ tế bào ($1$ điểm)", 2, True)],
      {"label": "Số tế bào sau 5 giờ", "kind": "number", "accept": ["32"]}, default_points=5)
quiz("t6-c1-b6", ["t6-c1-on-tap-c5", "kn-t6-c1-b6-c2", "kn-t6-c1-b6-c3", "kn-t6-c1-b6-c4"])

# ---------------- Bài 7. Thứ tự thực hiện các phép tính ----------------
assert 20 - 2 * 3**2 == 2
mcq("kn-t6-c1-b7-c1", "t6-c1-b7", 1, [p(r"Giá trị của biểu thức $20-2\cdot3^2$ là")], [r"$162$", r"$2$", r"$196$", r"$14$"], 1,
    [p(r"Lũy thừa trước, rồi đến nhân, cuối cùng là trừ: $20-2\cdot9=20-18=2$.")])
mcq("kn-t6-c1-b7-c2", "t6-c1-b7", 1, [p("Với biểu thức có các dấu ngoặc, thứ tự thực hiện các phép tính là")],
    [r"$(\ )\to[\ ]\to\{\ \}$", r"$\{\ \}\to[\ ]\to(\ )$", r"$[\ ]\to(\ )\to\{\ \}$", r"$(\ )\to\{\ \}\to[\ ]$"], 0,
    [p("Thực hiện trong ngoặc tròn trước, rồi đến ngoặc vuông, cuối cùng là ngoặc nhọn.")])
assert 5 * 2**3 - 18 // 3**2 == 38 and 80 - (130 - (12 - 4)**2) == 14
essay("kn-t6-c1-b7-c3", "t6-c1-b7", 1, [p("Tính:"), L(r"$5\cdot2^3-18:3^2$;", r"$80-[130-(12-4)^2]$.")],
      [L([m(r"5\cdot2^3-18:3^2=5\cdot8-18:9=40-2=38.")], [m(r"80-[130-(12-4)^2]=80-[130-8^2]=80-[130-64]=80-66=14.")])],
      [R(r"Câu a: đúng thứ tự, ra $38$", 1.5), R(r"Câu b: đúng thứ tự ngoặc, ra $14$", 1.5, True)],
      {"label": "Kết quả câu b", "kind": "number", "accept": ["14"]}, diff="co-ban", default_points=3)
assert (60 - 15) // 3 == 15 and 4**2 // 2 + 5 == 13 and 100000 - (3 * 12000 + 2 * 8000) == 48000
essay("kn-t6-c1-b7-c4", "t6-c1-b7", 1,
      [L(r"Tìm số tự nhiên $x$, biết $3\cdot x+15=60$.", r"Tìm số tự nhiên $x$, biết $2\cdot(x-5)=4^2$.",
         r"Bạn Minh mua $3$ quyển vở, mỗi quyển giá $12\,000$ đồng và $2$ chiếc bút, mỗi chiếc giá $8\,000$ đồng. Minh đưa cho cô bán hàng $100\,000$ đồng. Viết biểu thức tính số tiền Minh được trả lại rồi tính.")],
      [L(r"$3\cdot x=60-15=45$, $x=45:3=15$.", r"$2\cdot(x-5)=16$, $x-5=8$, $x=13$.",
         [m(r"100\,000-(3\cdot12\,000+2\cdot8\,000)=100\,000-(36\,000+16\,000)=100\,000-52\,000=48\,000"), p(r"Minh được trả lại $48\,000$ đồng.")])],
      [R(r"Câu a: $x=15$", 1.5), R(r"Câu b: $x=13$", 1.5), R(r"Câu c: viết đúng biểu thức ($1$ điểm), tính đúng $48\,000$ đồng ($1$ điểm)", 2, True)],
      {"label": "Số tiền Minh được trả lại (đồng)", "kind": "number", "accept": ["48000"]}, default_points=5)
quiz("t6-c1-b7", ["kn-t6-c1-b7-c1", "kn-t6-c1-b7-c2", "kn-t6-c1-b7-c3", "kn-t6-c1-b7-c4"])

# ---------------- Bài 8. Quan hệ chia hết ----------------
assert (14 + 21) % 7 == 0 and (14 + 20) % 7 and (21 + 15) % 7 and (35 + 12) % 7
mcq("kn-t6-c2-b8-c2", "t6-c2-b8", 2, [p(r"Tổng nào sau đây chia hết cho $7$?")], [r"$14+21$", r"$14+20$", r"$21+15$", r"$35+12$"], 0,
    [p(r"$14$ và $21$ đều chia hết cho $7$ nên $14+21$ chia hết cho $7$. Ở các tổng còn lại có đúng một số hạng không chia hết cho $7$ nên tổng không chia hết cho $7$.")])
assert [d for d in range(1, 13) if 12 % d == 0] == [1, 2, 3, 4, 6, 12] and list(range(0, 40, 6)) == [0, 6, 12, 18, 24, 30, 36]
essay("kn-t6-c2-b8-c3", "t6-c2-b8", 2, [L(r"Viết tập hợp $\text{Ư}(12)$.", r"Viết tập hợp các bội của $6$ nhỏ hơn $40$.")],
      [L(r"$\text{Ư}(12)=\{1;2;3;4;6;12\}$.", r"Các bội của $6$ nhỏ hơn $40$: $\{0;6;12;18;24;30;36\}$.")],
      [R(r"Câu a: $\text{Ư}(12)=\{1;2;3;4;6;12\}$ (thiếu mỗi ước trừ $0{,}25$ điểm)", 1.5, True), R(r"Câu b: đủ $7$ bội, kể cả $0$ (thiếu số $0$ trừ $0{,}25$ điểm)", 1.5)],
      {"label": r"Tập hợp $\text{Ư}(12)$", "kind": "set", "accept": ["{1;2;3;4;6;12}"]}, diff="co-ban", default_points=3)
assert all(x % 12 == 0 for x in (36, 48, 60)) and [x for x in (15, 18, 21, 24) if (45 + x) % 9 == 0] == [18]
assert [d for d in range(3, 10) if 24 % d == 0] == [3, 4, 6, 8]
essay("kn-t6-c2-b8-c4", "t6-c2-b8", 2,
      [L(r"Không tính tổng, giải thích vì sao $36+48+60$ chia hết cho $12$.", r"Tìm $x\in\{15;18;21;24\}$ để $45+x$ chia hết cho $9$.",
         r"Lớp có $24$ học sinh được chia đều thành các nhóm, mỗi nhóm có nhiều hơn $2$ và ít hơn $10$ bạn. Mỗi nhóm có thể có bao nhiêu bạn?")],
      [L(r"$36$, $48$, $60$ đều chia hết cho $12$ nên tổng chia hết cho $12$ (tính chất chia hết của một tổng).",
         r"$45$ chia hết cho $9$ nên $45+x$ chia hết cho $9$ khi $x$ chia hết cho $9$. Trong các số đã cho chỉ có $18$. Vậy $x=18$.",
         r"Số bạn mỗi nhóm là ước của $24$, lớn hơn $2$ và nhỏ hơn $10$: $3;4;6;8$ bạn.")],
      [R("Câu a: nêu đúng mỗi số hạng chia hết cho 12 và dùng tính chất chia hết của tổng", 2), R(r"Câu b: $x=18$ (có giải thích)", 1.5),
       R(r"Câu c: tìm đúng $3;4;6;8$ (thiếu mỗi giá trị trừ $0{,}5$ điểm)", 1.5, True)],
      {"label": "Các số bạn mỗi nhóm có thể có (câu c)", "kind": "set", "accept": ["{3;4;6;8}"]}, default_points=5)
quiz("t6-c2-b8", ["t6-c2-on-tap-c1", "kn-t6-c2-b8-c2", "kn-t6-c2-b8-c3", "kn-t6-c2-b8-c4"])

# ---------------- Bài 9. Dấu hiệu chia hết ----------------
opts9 = [1234, 2025, 3012, 4105]; assert [x for x in opts9 if x % 9 == 0] == [2025]
mcq("kn-t6-c2-b9-c2", "t6-c2-b9", 2, [p(r"Số nào sau đây chia hết cho $9$?")], [r"$1\,234$", r"$2\,025$", r"$3\,012$", r"$4\,105$"], 1,
    [p(r"Tổng các chữ số của $2\,025$ là $2+0+2+5=9$ chia hết cho $9$. Các số còn lại có tổng chữ số lần lượt là $10$; $6$; $10$, không chia hết cho $9$.")])
nums = [1230, 2345, 4512, 6075]
assert [x for x in nums if x % 2 == 0] == [1230, 4512] and [x for x in nums if x % 5 == 0] == [1230, 2345, 6075] and [x for x in nums if x % 15 == 0] == [1230, 6075]
essay("kn-t6-c2-b9-c3", "t6-c2-b9", 2, [p(r"Cho các số $1\,230$; $2\,345$; $4\,512$; $6\,075$."),
      L(r"Số nào chia hết cho $2$? Số nào chia hết cho $5$?", r"Số nào chia hết cho cả $3$ và $5$? Giải thích.")],
      [L(r"Chia hết cho $2$: $1\,230$; $4\,512$. Chia hết cho $5$: $1\,230$; $2\,345$; $6\,075$.",
         r"Các số chia hết cho $5$ là $1\,230$; $2\,345$; $6\,075$; tổng các chữ số lần lượt là $6$; $14$; $18$. Vậy các số chia hết cho cả $3$ và $5$ là $1\,230$; $6\,075$.")],
      [R("Câu a: đúng các số chia hết cho 2 ($0{,}75$ điểm) và cho 5 ($0{,}75$ điểm)", 1.5), R(r"Câu b: $1\,230$; $6\,075$ có giải thích", 1.5, True)],
      {"label": "Các số chia hết cho cả 3 và 5", "kind": "set", "accept": ["{1230;6075}"]}, diff="co-ban", default_points=3)
assert [d for d in range(10) if (370 + d) % 3 == 0] == [2, 5, 8]
cand = [x for x in range(100, 1000) if x % 90 == 0 and len(set(str(x))) == 3]; assert max(cand) == 810
essay("kn-t6-c2-b9-c4", "t6-c2-b9", 2,
      [L(r"Tìm tất cả các chữ số thích hợp thay cho dấu $*$ để số $\overline{37*}$ chia hết cho $3$.",
         r"Tìm số tự nhiên lớn nhất có ba chữ số khác nhau chia hết cho cả $2$, $5$ và $9$.")],
      [L(r"$3+7+*=10+*$ chia hết cho $3$ nên $*\in\{2;5;8\}$.",
         [p(r"Số chia hết cho cả $2$ và $5$ có chữ số tận cùng là $0$. Số có dạng $\overline{ab0}$ chia hết cho $9$ khi $a+b$ chia hết cho $9$."),
          p(r"Với $a=9$ thì $b=0$ hoặc $b=9$, đều có chữ số lặp lại. Với $a=8$ thì $b=1$. Vậy số cần tìm là $810$.")])],
      [R(r"Câu a: tìm đủ $2;5;8$ (mỗi chữ số $0{,}5$ điểm, giải thích $0{,}5$ điểm)", 2),
       R(r"Câu b: lập luận tận cùng là $0$ ($1$ điểm), xét tổng chữ số chia hết cho $9$ ($1$ điểm), kết luận $810$ ($1$ điểm)", 3, True)],
      {"label": "Số cần tìm ở câu b", "kind": "number", "accept": ["810"]}, diff="nang-cao", default_points=5)
quiz("t6-c2-b9", ["t6-c2-on-tap-c2", "kn-t6-c2-b9-c2", "kn-t6-c2-b9-c3", "kn-t6-c2-b9-c4"])

# ---------------- Bài 10. Số nguyên tố ----------------
assert 2**2 * 3 * 5 == 60
mcq("kn-t6-c2-b10-c2", "t6-c2-b10", 2, [p(r"Kết quả phân tích số $60$ ra thừa số nguyên tố là")],
    [r"$60=2\cdot30$", r"$60=2^2\cdot3\cdot5$", r"$60=4\cdot15$", r"$60=2\cdot3\cdot10$"], 1,
    [p(r"$60=2\cdot2\cdot3\cdot5=2^2\cdot3\cdot5$. Các cách viết khác còn thừa số $30$; $4$; $15$; $10$ không phải số nguyên tố.")])
def is_prime(x): return x > 1 and all(x % d for d in range(2, int(x**0.5) + 1))
assert [x for x in (2, 9, 11, 15, 23, 27) if is_prime(x)] == [2, 11, 23] and 2**3 * 3 * 5 == 120
essay("kn-t6-c2-b10-c3", "t6-c2-b10", 2, [L(r"Trong các số $2$; $9$; $11$; $15$; $23$; $27$, số nào là số nguyên tố?", r"Phân tích số $120$ ra thừa số nguyên tố.")],
      [L(r"Các số nguyên tố: $2$; $11$; $23$ (các số $9$; $15$; $27$ đều có ước $3$).", r"$120=2^3\cdot3\cdot5$.")],
      [R(r"Câu a: đúng $2$; $11$; $23$ (mỗi số $0{,}5$ điểm, chọn thừa trừ $0{,}5$ điểm)", 1.5, True), R(r"Câu b: $120=2^3\cdot3\cdot5$", 1.5)],
      {"label": "Các số nguyên tố trong câu a", "kind": "set", "accept": ["{2;11;23}"]}, diff="co-ban", default_points=3)
assert 2**2 * 3 * 7 == 84 and [r for r in (2, 3, 7) if 84 % r == 0] == [2, 3, 7]
essay("kn-t6-c2-b10-c4", "t6-c2-b10", 2,
      [L(r"Phân tích số $84$ ra thừa số nguyên tố.", r"Viết tập hợp các ước nguyên tố của $84$.",
         r"Bác Ba muốn trồng $84$ cây giống thành các hàng, mỗi hàng có số cây như nhau và số hàng là một số nguyên tố. Bác có thể trồng thành mấy hàng? Khi đó mỗi hàng có bao nhiêu cây?")],
      [L(r"$84=2^2\cdot3\cdot7$.", r"Các ước nguyên tố của $84$ là $\{2;3;7\}$.",
         r"Số hàng là ước nguyên tố của $84$: trồng $2$ hàng (mỗi hàng $42$ cây), $3$ hàng (mỗi hàng $28$ cây) hoặc $7$ hàng (mỗi hàng $12$ cây).")],
      [R(r"Câu a: $84=2^2\cdot3\cdot7$", 1.5), R(r"Câu b: $\{2;3;7\}$", 1, True), R(r"Câu c: nêu đủ $3$ cách và số cây mỗi hàng (mỗi cách đúng $0{,}5$ điểm, lập luận $1$ điểm)", 2.5)],
      {"label": r"Tập hợp các ước nguyên tố của $84$", "kind": "set", "accept": ["{2;3;7}"]}, default_points=5)
quiz("t6-c2-b10", ["t6-c2-on-tap-c3", "kn-t6-c2-b10-c2", "kn-t6-c2-b10-c3", "kn-t6-c2-b10-c4"])

# ---------------- Bài 11. ƯC, ƯCLN ----------------
assert [pr for pr in ((12, 18), (9, 16), (15, 25), (14, 21)) if math.gcd(*pr) == 1] == [(9, 16)]
mcq("kn-t6-c2-b11-c2", "t6-c2-b11", 2, [p("Hai số nào sau đây là hai số nguyên tố cùng nhau?")], [r"$12$ và $18$", r"$9$ và $16$", r"$15$ và $25$", r"$14$ và $21$"], 1,
    [p(r"$\text{ƯCLN}(9,16)=1$ nên $9$ và $16$ nguyên tố cùng nhau. Các cặp còn lại có ƯCLN lần lượt là $6$; $5$; $7$ (khác $1$).")])
U18 = [d for d in range(1, 19) if 18 % d == 0]; U24 = [d for d in range(1, 25) if 24 % d == 0]
assert U18 == [1, 2, 3, 6, 9, 18] and U24 == [1, 2, 3, 4, 6, 8, 12, 24] and sorted(set(U18) & set(U24)) == [1, 2, 3, 6]
essay("kn-t6-c2-b11-c3", "t6-c2-b11", 2, [L(r"Viết các tập hợp $\text{Ư}(18)$, $\text{Ư}(24)$ rồi tìm $\text{ƯC}(18,24)$.", r"Tìm $\text{ƯCLN}(18,24)$.")],
      [L(r"$\text{Ư}(18)=\{1;2;3;6;9;18\}$; $\text{Ư}(24)=\{1;2;3;4;6;8;12;24\}$; $\text{ƯC}(18,24)=\{1;2;3;6\}$.", r"$\text{ƯCLN}(18,24)=6$.")],
      [R(r"Câu a: viết đúng hai tập hợp ước ($1$ điểm) và $\text{ƯC}(18,24)=\{1;2;3;6\}$ ($1$ điểm)", 2, True), R(r"Câu b: $\text{ƯCLN}(18,24)=6$", 1)],
      {"label": r"$\text{ƯC}(18,24)$", "kind": "set", "accept": ["{1;2;3;6}"]}, diff="co-ban", default_points=3)
assert math.gcd(24, 18) == 6 and (24 // 6, 18 // 6) == (4, 3)
essay("kn-t6-c2-b11-c4", "t6-c2-b11", 2,
      [p(r"Lớp 6A có $24$ bạn nam và $18$ bạn nữ. Cô giáo muốn chia cả lớp thành các nhóm sao cho số bạn nam ở các nhóm bằng nhau và số bạn nữ ở các nhóm cũng bằng nhau."),
       L("Có thể chia được nhiều nhất bao nhiêu nhóm?", "Khi đó mỗi nhóm có bao nhiêu bạn nam, bao nhiêu bạn nữ?")],
      [L([p(r"Số nhóm là ước chung của $24$ và $18$; số nhóm nhiều nhất là $\text{ƯCLN}(24,18)$."), m(r"24=2^3\cdot3;\quad 18=2\cdot3^2;\quad \text{ƯCLN}(24,18)=2\cdot3=6."), p(r"Chia được nhiều nhất $6$ nhóm.")],
         r"Mỗi nhóm có $24:6=4$ bạn nam và $18:6=3$ bạn nữ.")],
      [R(r"Câu a: lập luận số nhóm là ƯCLN ($1$ điểm), tìm đúng $\text{ƯCLN}(24,18)=6$ ($1{,}5$ điểm), kết luận ($0{,}5$ điểm)", 3, True),
       R("Câu b: mỗi nhóm 4 bạn nam (1 điểm), 3 bạn nữ (1 điểm)", 2)],
      {"label": "Số nhóm nhiều nhất", "kind": "number", "accept": ["6"]}, default_points=5)
quiz("t6-c2-b11", ["t6-c2-on-tap-c4", "kn-t6-c2-b11-c2", "kn-t6-c2-b11-c3", "kn-t6-c2-b11-c4"])

# ---------------- Bài 12. BC, BCNN ----------------
assert [x for x in range(30) if x % 4 == 0 and x % 6 == 0] == [0, 12, 24]
mcq("kn-t6-c2-b12-c2", "t6-c2-b12", 2, [p(r"Tập hợp các bội chung của $4$ và $6$ nhỏ hơn $30$ là")],
    [r"$\{0;12;24\}$", r"$\{12;24\}$", r"$\{0;6;12;18;24\}$", r"$\{24\}$"], 0,
    [p(r"$\text{BCNN}(4,6)=12$ nên các bội chung của $4$ và $6$ là bội của $12$: $0;12;24;36;\dots$ Các bội chung nhỏ hơn $30$ là $\{0;12;24\}$.")])
lcm = lambda a, b: a * b // math.gcd(a, b)
assert lcm(12, 30) == 60 and [x for x in range(200) if x % 60 == 0] == [0, 60, 120, 180]
essay("kn-t6-c2-b12-c3", "t6-c2-b12", 2, [L(r"Tìm $\text{BCNN}(12,30)$ bằng cách phân tích các số ra thừa số nguyên tố.", r"Viết tập hợp các bội chung của $12$ và $30$ nhỏ hơn $200$.")],
      [L([m(r"12=2^2\cdot3;\quad 30=2\cdot3\cdot5;\quad \text{BCNN}(12,30)=2^2\cdot3\cdot5=60.")], r"Các bội chung là bội của $60$: $\{0;60;120;180\}$.")],
      [R(r"Câu a: phân tích đúng ($1$ điểm), $\text{BCNN}=60$ ($1$ điểm)", 2, True), R(r"Câu b: $\{0;60;120;180\}$ (kể cả số $0$; thiếu $0$ trừ $0{,}25$ điểm)", 1)],
      {"label": r"$\text{BCNN}(12,30)$", "kind": "number", "accept": ["60"]}, diff="co-ban", default_points=3)
L3 = lcm(lcm(10, 12), 15); assert L3 == 60 and [x for x in range(150, 201) if x % 60 == 0] == [180]
essay("kn-t6-c2-b12-c4", "t6-c2-b12", 2,
      [p(r"Học sinh khối 6 của một trường khi xếp hàng $10$, hàng $12$ hay hàng $15$ đều vừa đủ, không thừa ai. Biết số học sinh khối 6 trong khoảng từ $150$ đến $200$. Tính số học sinh khối 6 của trường.")],
      [p(r"Gọi số học sinh là $x$ ($150\le x\le200$). Khi đó $x$ là bội chung của $10$, $12$, $15$."),
       m(r"10=2\cdot5;\quad 12=2^2\cdot3;\quad 15=3\cdot5;\quad \text{BCNN}(10,12,15)=2^2\cdot3\cdot5=60."),
       p(r"Bội chung của $10$, $12$, $15$ là bội của $60$: $0;60;120;180;240;\dots$ Vì $150\le x\le200$ nên $x=180$."), p(r"Vậy khối 6 có $180$ học sinh.")],
      [R("Lập luận số học sinh là bội chung của 10, 12, 15", 1), R(r"Tìm đúng $\text{BCNN}(10,12,15)=60$", 2), R(r"Liệt kê các bội của $60$", 1),
       R(r"Chọn đúng $x=180$ và kết luận", 1, True)],
      {"label": "Số học sinh khối 6", "kind": "number", "accept": ["180"]}, default_points=5)
quiz("t6-c2-b12", ["t6-c2-on-tap-c5", "kn-t6-c2-b12-c2", "kn-t6-c2-b12-c3", "kn-t6-c2-b12-c4"])

# ---------------- Bài 18. Tam giác đều, hình vuông, lục giác đều ----------------
mcq("kn-t6-c4-b18-c1", "t6-c4-b18", 4, [p("Tam giác đều là tam giác có")],
    ["ba cạnh bằng nhau và ba góc bằng nhau", "ba cạnh bằng nhau nhưng ba góc khác nhau", "chỉ hai cạnh bằng nhau", "ba góc vuông"], 0,
    [p("Tam giác đều có ba cạnh bằng nhau và ba góc bằng nhau.")])
mcq("kn-t6-c4-b18-c2", "t6-c4-b18", 4, [p("Hình lục giác đều có bao nhiêu đường chéo chính?")], [r"$2$", r"$3$", r"$6$", r"$9$"], 1,
    [p(r"Hình lục giác đều $ABCDEF$ có ba đường chéo chính $AD$, $BE$, $CF$ và chúng bằng nhau.")])
essay("kn-t6-c4-b18-c3", "t6-c4-b18", 4, [p(r"Cho hình vuông $ABCD$ có cạnh $6$ cm."),
      L(r"Nêu các đặc điểm về cạnh, góc và đường chéo của hình vuông $ABCD$.", r"Tính chu vi hình vuông $ABCD$.")],
      [L(r"Bốn cạnh bằng nhau: $AB=BC=CD=DA$; các cạnh đối song song ($AB\parallel CD$, $AD\parallel BC$); bốn góc bằng nhau và đều là góc vuông; hai đường chéo bằng nhau: $AC=BD$.", r"Chu vi: $4\cdot6=24$ (cm).")],
      [R("Câu a: cạnh bằng nhau, cạnh đối song song ($0{,}75$ điểm), góc ($0{,}75$ điểm), đường chéo ($0{,}5$ điểm)", 2), R(r"Câu b: $24$ cm", 1, True)],
      {"label": "Chu vi hình vuông (cm)", "kind": "number", "accept": ["24"]}, diff="co-ban", default_points=3)
essay("kn-t6-c4-b18-c4", "t6-c4-b18", 4,
      [p(r"Hình lục giác đều $ABCDEF$ được ghép từ $6$ tam giác đều chung đỉnh $O$ (tâm của lục giác). Mỗi tam giác đều có cạnh $4$ cm. Đường chéo chính $AD$ đi qua tâm $O$."),
       L("Tính độ dài mỗi cạnh của hình lục giác đều.", "Tính chu vi hình lục giác đều.", r"Tính độ dài đường chéo chính $AD$.",
         r"Kể tên các tam giác đều có đỉnh $O$.")],
      [L(r"Mỗi cạnh của lục giác là một cạnh của tam giác đều nên dài $4$ cm.", r"Chu vi: $6\cdot4=24$ (cm).",
         r"$AD=OA+OD=4+4=8$ (cm).", r"$OAB$, $OBC$, $OCD$, $ODE$, $OEF$, $OFA$.")],
      [R("Câu a: $4$ cm", 1), R("Câu b: $24$ cm", 1.5), R(r"Câu c: $AD=8$ cm (giải thích $AD=OA+OD$ hoặc đường chéo chính dài gấp đôi cạnh)", 1.5, True), R("Câu d: kể đủ $6$ tam giác", 1)],
      {"label": r"Độ dài đường chéo chính $AD$ (cm)", "kind": "number", "accept": ["8"]}, default_points=5)
quiz("t6-c4-b18", ["kn-t6-c4-b18-c1", "kn-t6-c4-b18-c2", "kn-t6-c4-b18-c3", "kn-t6-c4-b18-c4"])

# ---------------- Bài 19. HCN, hình thoi, HBH, hình thang cân ----------------
mcq("kn-t6-c4-b19-c1", "t6-c4-b19", 4, [p("Trong các hình sau, hình nào luôn có hai đường chéo bằng nhau?")],
    ["Hình bình hành", "Hình thoi", "Hình chữ nhật", "Hình thang bất kì"], 2,
    [p("Hình chữ nhật có hai đường chéo bằng nhau. Hình bình hành, hình thoi và hình thang nói chung không có tính chất này.")])
mcq("kn-t6-c4-b19-c2", "t6-c4-b19", 4, [p("Khẳng định nào sau đây đúng với mọi hình thoi?")],
    ["Bốn góc bằng nhau", "Hai đường chéo vuông góc với nhau", "Hai đường chéo bằng nhau", "Chỉ có hai cạnh bằng nhau"], 1,
    [p("Hình thoi có bốn cạnh bằng nhau, hai đường chéo vuông góc với nhau, các cạnh đối song song, các góc đối bằng nhau.")])
essay("kn-t6-c4-b19-c3", "t6-c4-b19", 4, [p(r"Cho hình chữ nhật $ABCD$ có $AB=8$ cm, $BC=5$ cm."),
      L(r"Tính độ dài các cạnh $CD$ và $AD$.", "Nêu đặc điểm về góc và đường chéo của hình chữ nhật.")],
      [L(r"Các cạnh đối của hình chữ nhật bằng nhau: $CD=AB=8$ cm; $AD=BC=5$ cm.", r"Bốn góc đều là góc vuông; hai đường chéo bằng nhau ($AC=BD$).")],
      [R(r"Câu a: $CD=8$ cm ($0{,}5$ điểm), $AD=5$ cm ($0{,}5$ điểm)", 1, True), R("Câu b: bốn góc vuông (1 điểm), hai đường chéo bằng nhau (1 điểm)", 2)],
      {"label": r"Độ dài $CD$ (cm)", "kind": "number", "accept": ["8"]}, diff="co-ban", default_points=3)
assert 10 < 7 + 4 and 2 * (7 + 4) == 22
essay("kn-t6-c4-b19-c4", "t6-c4-b19", 4,
      [p(r"Cho hình bình hành $MNPQ$ có $MN=7$ cm, $NP=4$ cm. Hai đường chéo $MP$ và $NQ$ cắt nhau tại $O$, biết $MP=10$ cm."),
       L(r"Tính độ dài các cạnh $PQ$ và $MQ$.", r"Tính độ dài $OM$ và $OP$.", r"Tính chu vi hình bình hành $MNPQ$.")],
      [L(r"Các cạnh đối của hình bình hành bằng nhau: $PQ=MN=7$ cm; $MQ=NP=4$ cm.",
         r"Hai đường chéo cắt nhau tại trung điểm mỗi đường nên $OM=OP=10:2=5$ (cm).", r"Chu vi: $2\cdot(7+4)=22$ (cm).")],
      [R("Câu a: mỗi cạnh $0{,}75$ điểm", 1.5), R(r"Câu b: $OM=OP=5$ cm, nêu được tính chất đường chéo", 1.5), R(r"Câu c: chu vi $22$ cm", 2, True)],
      {"label": r"Chu vi hình bình hành $MNPQ$ (cm)", "kind": "number", "accept": ["22"]}, default_points=5)
quiz("t6-c4-b19", ["kn-t6-c4-b19-c1", "kn-t6-c4-b19-c2", "kn-t6-c4-b19-c3", "kn-t6-c4-b19-c4"])

# ---------------- Bài 20. Chu vi và diện tích ----------------
assert 12 * 5 == 60 and 6 * 8 // 2 == 24
mcq("kn-t6-c4-b20-c1", "t6-c4-b20", 4, [p(r"Diện tích hình chữ nhật có chiều dài $12$ cm, chiều rộng $5$ cm là")],
    [r"$34\ \text{cm}^2$", r"$60\ \text{cm}^2$", r"$17\ \text{cm}^2$", r"$60\ \text{cm}$"], 1,
    [p(r"$S=12\cdot5=60\ (\text{cm}^2)$. Chú ý đơn vị diện tích là $\text{cm}^2$.")])
mcq("kn-t6-c4-b20-c2", "t6-c4-b20", 4, [p(r"Hình thoi có độ dài hai đường chéo là $6$ cm và $8$ cm. Diện tích hình thoi là")],
    [r"$48\ \text{cm}^2$", r"$24\ \text{cm}^2$", r"$14\ \text{cm}^2$", r"$28\ \text{cm}^2$"], 1,
    [p(r"$S=\dfrac{6\cdot8}{2}=24\ (\text{cm}^2)$.")])
assert 10 * 6 == 60 and 2 * (10 + 7) == 34
essay("kn-t6-c4-b20-c3", "t6-c4-b20", 4, [p(r"Một hình bình hành có độ dài một cạnh là $10$ cm và chiều cao tương ứng với cạnh đó là $6$ cm; cạnh còn lại dài $7$ cm."),
      L("Tính diện tích hình bình hành.", "Tính chu vi hình bình hành.")],
      [L(r"$S=10\cdot6=60\ (\text{cm}^2)$.", r"$C=2\cdot(10+7)=34$ (cm).")],
      [R(r"Câu a: $60\ \text{cm}^2$ (đúng đơn vị)", 1.5, True), R("Câu b: $34$ cm", 1.5)],
      {"label": r"Diện tích hình bình hành ($\text{cm}^2$)", "kind": "number", "accept": ["60"]}, diff="co-ban", default_points=3)
S = 25 * 16; fence = 2 * (25 + 16) - 3; bed = 4 * 6 // 2; assert (S, fence, bed, S - bed) == (400, 79, 12, 388)
essay("kn-t6-c4-b20-c4", "t6-c4-b20", 4,
      [p(r"Một mảnh vườn hình chữ nhật có chiều dài $25$ m, chiều rộng $16$ m."),
       L("Tính diện tích mảnh vườn.", r"Người ta rào xung quanh vườn, chừa một lối vào rộng $3$ m không rào. Tính chiều dài hàng rào.",
         r"Trong vườn có một bồn hoa hình thoi với hai đường chéo dài $4$ m và $6$ m. Tính diện tích phần đất còn lại để trồng rau.")],
      [L(r"$S=25\cdot16=400\ (\text{m}^2)$.", r"Chu vi vườn: $2\cdot(25+16)=82$ (m). Hàng rào dài $82-3=79$ (m).",
         r"Diện tích bồn hoa: $\dfrac{4\cdot6}{2}=12\ (\text{m}^2)$. Phần trồng rau: $400-12=388\ (\text{m}^2)$.")],
      [R(r"Câu a: $400\ \text{m}^2$", 1.5), R(r"Câu b: chu vi $82$ m ($0{,}75$ điểm), hàng rào $79$ m ($0{,}75$ điểm)", 1.5),
       R(r"Câu c: diện tích bồn hoa $12\ \text{m}^2$ ($1$ điểm), phần trồng rau $388\ \text{m}^2$ ($1$ điểm)", 2, True)],
      {"label": r"Diện tích phần trồng rau ($\text{m}^2$)", "kind": "number", "accept": ["388"]}, default_points=5)
quiz("t6-c4-b20", ["kn-t6-c4-b20-c1", "kn-t6-c4-b20-c2", "kn-t6-c4-b20-c3", "kn-t6-c4-b20-c4"])

# ---------------- Bài 13. Tập hợp các số nguyên (chưa dùng phép tính, số đối) ----------------
mcq("kn-t6-c3-b13-c1", "t6-c3-b13", 3, [p(r"Số nào sau đây là **số nguyên âm**?")],
    [r"$0$", r"$5$", r"$-7$", r"$12$"], 2,
    [p(r"Số nguyên âm là số có dấu $-$ đứng trước một số tự nhiên khác $0$, nên $-7$ là số nguyên âm."), p(r"Số $0$ không phải số nguyên âm cũng không phải số nguyên dương.")],
    hint="Số nguyên âm có dấu “−” đứng trước.")
pairs = [(-5, -2, ">"), (-3, -8, "<"), (-4, 1, "<"), (0, -1, "<")]
truth = [(a > b) if op == ">" else (a < b) for a, b, op in pairs]; assert truth == [False, False, True, False]
mcq("kn-t6-c3-b13-c2", "t6-c3-b13", 3, [p(r"Khẳng định nào sau đây **đúng**?")],
    [r"$-5>-2$", r"$-3<-8$", r"$-4<1$", r"$0<-1$"], 2,
    [p(r"Trên trục số nằm ngang, $-4$ nằm bên trái $1$ nên $-4<1$."), p(r"$-5<-2$; $-3>-8$; $0>-1$ nên các khẳng định còn lại sai.")])
xs = [3, -5, 0, -1, 7, -9]; assert sorted(xs) == [-9, -5, -1, 0, 3, 7] and max(x for x in xs if x < 0) == -1
essay("kn-t6-c3-b13-c3", "t6-c3-b13", 3, [p(r"Cho các số nguyên: $3;\ -5;\ 0;\ -1;\ 7;\ -9$."),
      L("Sắp xếp các số trên theo thứ tự tăng dần.", "Trong các số trên, số nào là số nguyên âm lớn nhất?")],
      [L(r"$-9<-5<-1<0<3<7$.", r"Các số nguyên âm là $-5;\ -1;\ -9$. Số nguyên âm lớn nhất là $-1$ (nằm gần điểm $0$ nhất, bên trái $0$).")],
      [R("Câu a: sắp xếp đúng thứ tự tăng dần", 2), R(r"Câu b: số nguyên âm lớn nhất là $-1$", 1, True)],
      {"label": "Số nguyên âm lớn nhất", "kind": "number", "accept": ["-1"]}, diff="co-ban", default_points=3)
T = {"A": 4, "B": -6, "C": 0, "D": -2}
assert min(T, key=T.get) == "B" and sorted(T.values()) == [-6, -2, 0, 4] and len([x for x in range(-10, 10) if -6 < x < -2]) == 3
essay("kn-t6-c3-b13-c4", "t6-c3-b13", 3,
      [p(r"Nhiệt độ lúc $6$ giờ sáng tại bốn điểm đo $A, B, C, D$ lần lượt là $4^\circ\mathrm{C};\ -6^\circ\mathrm{C};\ 0^\circ\mathrm{C};\ -2^\circ\mathrm{C}$."),
       L("Điểm đo nào lạnh nhất?", "Sắp xếp các nhiệt độ trên theo thứ tự tăng dần.",
         r"Trên trục số, điểm biểu diễn nhiệt độ tại $B$ nằm bên nào điểm $0$ và cách điểm $0$ bao nhiêu đơn vị?",
         r"Có bao nhiêu số nguyên $x$ thỏa mãn: nhiệt độ tại $B$ $<x<$ nhiệt độ tại $D$?")],
      [L(r"Nhiệt độ thấp nhất là $-6^\circ\mathrm{C}$ nên điểm đo $B$ lạnh nhất.", r"$-6<-2<0<4$.",
         r"Điểm $-6$ nằm bên trái điểm $0$ và cách điểm $0$ là $6$ đơn vị.", r"$-6<x<-2$ nên $x\in\{-5;-4;-3\}$: có $3$ số nguyên.")],
      [R(r"Câu a: điểm đo $B$", 1), R("Câu b: sắp xếp đúng", 1.5), R(r"Câu c: bên trái, cách $6$ đơn vị", 1), R(r"Câu d: $3$ số nguyên ($-5;-4;-3$)", 1.5, True)],
      {"label": r"Số các số nguyên $x$ ở câu d", "kind": "number", "accept": ["3"]}, default_points=5)
quiz("t6-c3-b13", ["kn-t6-c3-b13-c1", "kn-t6-c3-b13-c2", "kn-t6-c3-b13-c3", "kn-t6-c3-b13-c4"])

# ---------------- Bài 14. Phép cộng và phép trừ số nguyên ----------------
assert (-12) + (-8) == -20
mcq("kn-t6-c3-b14-c1", "t6-c3-b14", 3, [p(r"Kết quả của phép tính $(-12)+(-8)$ là")],
    [r"$20$", r"$-20$", r"$-4$", r"$4$"], 1,
    [p(r"Cộng hai số nguyên âm: cộng hai phần số tự nhiên rồi đặt dấu $-$ trước kết quả: $(-12)+(-8)=-(12+8)=-20$.")])
mcq("kn-t6-c3-b14-c2", "t6-c3-b14", 3, [p(r"Số đối của $-15$ là")],
    [r"$-15$", r"$0$", r"$15$", r"$-51$"], 2,
    [p(r"Hai số đối nhau có tổng bằng $0$: $(-15)+15=0$. Vậy số đối của $-15$ là $15$.")])
assert ((-25) + 18, 14 - (-9), (-7) - 12) == (-7, 23, -19)
essay("kn-t6-c3-b14-c3", "t6-c3-b14", 3, [p("Tính:"), L(r"$(-25)+18$;", r"$14-(-9)$;", r"$(-7)-12$.")],
      [L(r"$(-25)+18=-(25-18)=-7$.", r"$14-(-9)=14+9=23$.", r"$(-7)-12=(-7)+(-12)=-19$.")],
      [R(r"Câu a: $-7$", 1), R(r"Câu b: $23$", 1, True), R(r"Câu c: $-19$", 1)],
      {"label": "Kết quả câu b", "kind": "number", "accept": ["23"]}, diff="co-ban", default_points=3)
h0 = -45; h1 = h0 + 18; h2 = h1 - 30; assert (h1, h2, h0 - h2) == (-27, -57, 12)
essay("kn-t6-c3-b14-c4", "t6-c3-b14", 3,
      [p(r"Một tàu ngầm đang ở độ cao $-45$ m so với mực nước biển (tức là $45$ m dưới mực nước biển)."),
       L(r"Tàu nổi lên $18$ m. Tính độ cao mới của tàu.", r"Sau đó tàu lặn xuống thêm $30$ m. Tính độ cao của tàu lúc này.",
         "So với vị trí ban đầu, lúc này tàu cao hơn hay thấp hơn bao nhiêu mét?")],
      [L(r"$(-45)+18=-27$ (m).", r"$(-27)-30=-57$ (m).", r"$(-57)-(-45)=-12$ nên tàu thấp hơn vị trí ban đầu $12$ m.")],
      [R(r"Câu a: $-27$ m", 1.5), R(r"Câu b: $-57$ m", 1.5), R(r"Câu c: thấp hơn $12$ m", 2, True)],
      {"label": "Tàu thấp hơn vị trí ban đầu bao nhiêu mét", "kind": "number", "accept": ["12"]}, default_points=5)
quiz("t6-c3-b14", ["kn-t6-c3-b14-c1", "kn-t6-c3-b14-c2", "kn-t6-c3-b14-c3", "kn-t6-c3-b14-c4"])

# ---------------- Bài 15. Quy tắc dấu ngoặc ----------------
mcq("kn-t6-c3-b15-c1", "t6-c3-b15", 3, [p(r"Bỏ dấu ngoặc trong biểu thức $15-(a-b+7)$ ta được")],
    [r"$15-a+b-7$", r"$15-a-b+7$", r"$15+a-b-7$", r"$15-a+b+7$"], 0,
    [p(r"Dấu $-$ đứng trước ngoặc: bỏ ngoặc thì đổi dấu mọi số hạng trong ngoặc: $15-(a-b+7)=15-a+b-7$.")])
assert (-28) + (28 - 37) == -37
mcq("kn-t6-c3-b15-c2", "t6-c3-b15", 3, [p(r"Giá trị của biểu thức $(-28)+(28-37)$ là")],
    [r"$37$", r"$-93$", r"$-37$", r"$19$"], 2,
    [p(r"$(-28)+(28-37)=(-28)+28-37=0-37=-37$.")])
assert (135 - 49) - 135 == -49 and (-56) - (44 - 100) == 0
essay("kn-t6-c3-b15-c3", "t6-c3-b15", 3, [p("Tính hợp lí:"), L(r"$(135-49)-135$;", r"$(-56)-(44-100)$.")],
      [L(r"$(135-49)-135=135-49-135=(135-135)-49=-49$.", r"$(-56)-(44-100)=-56-44+100=-100+100=0$.")],
      [R(r"Câu a: $-49$", 1.5), R(r"Câu b: $0$", 1.5, True)],
      {"label": "Kết quả câu b", "kind": "number", "accept": ["0"]}, diff="co-ban", default_points=3)
x = 25 - 10 + 7; assert 25 - (x + 10) == -7 and x == 22
assert (372 - 195) - (372 + 5) == -200
for a in (-12, 3, 40): assert (a + 30) - (a - 20) == 50
essay("kn-t6-c3-b15-c4", "t6-c3-b15", 3,
      [L(r"Tìm số nguyên $x$, biết $25-(x+10)=-7$.", r"Tính $A=(372-195)-(372+5)$.", r"Cho $a=-12$. Tính $B=(a+30)-(a-20)$.")],
      [L(r"$25-x-10=-7$ nên $15-x=-7$, suy ra $x=15-(-7)=22$.", r"$A=372-195-372-5=(372-372)-(195+5)=-200$.",
         r"$B=a+30-a+20=(a-a)+(30+20)=50$ (giá trị không phụ thuộc vào $a$).")],
      [R(r"Câu a: bỏ ngoặc đúng, $x=22$", 2, True), R(r"Câu b: $A=-200$", 1.5), R(r"Câu c: $B=50$", 1.5)],
      {"label": r"Giá trị của $x$ ở câu a", "kind": "number", "accept": ["22"]}, default_points=5)
quiz("t6-c3-b15", ["kn-t6-c3-b15-c1", "kn-t6-c3-b15-c2", "kn-t6-c3-b15-c3", "kn-t6-c3-b15-c4"])

# ---------------- Bài 16. Phép nhân số nguyên ----------------
assert (-6) * 7 == -42
mcq("kn-t6-c3-b16-c1", "t6-c3-b16", 3, [p(r"Tích $(-6)\cdot7$ bằng")],
    [r"$42$", r"$1$", r"$-13$", r"$-42$"], 3,
    [p(r"Hai số khác dấu có tích là số âm: $(-6)\cdot7=-(6\cdot7)=-42$.")])
assert (-2) * (-3) * (-5) * 4 == -120
mcq("kn-t6-c3-b16-c2", "t6-c3-b16", 3, [p(r"Giá trị của tích $(-2)\cdot(-3)\cdot(-5)\cdot4$ là")],
    [r"$120$", r"$-120$", r"$-30$", r"$30$"], 1,
    [p(r"Tích có $3$ thừa số âm (số lẻ) nên mang dấu $-$: $(-2)\cdot(-3)\cdot(-5)\cdot4=-(2\cdot3\cdot5\cdot4)=-120$.")])
assert ((-15) * (-4), (-25) * 8 * (-4), 13 * (-7) + 13 * (-3)) == (60, 800, -130)
essay("kn-t6-c3-b16-c3", "t6-c3-b16", 3, [p("Tính (hợp lí nếu có thể):"), L(r"$(-15)\cdot(-4)$;", r"$(-25)\cdot8\cdot(-4)$;", r"$13\cdot(-7)+13\cdot(-3)$.")],
      [L(r"$(-15)\cdot(-4)=60$.", r"$(-25)\cdot8\cdot(-4)=[(-25)\cdot(-4)]\cdot8=100\cdot8=800$.", r"$13\cdot(-7)+13\cdot(-3)=13\cdot[(-7)+(-3)]=13\cdot(-10)=-130$.")],
      [R(r"Câu a: $60$", 1), R(r"Câu b: $800$", 1), R(r"Câu c: $-130$", 1, True)],
      {"label": "Kết quả câu c", "kind": "number", "accept": ["-130"]}, diff="co-ban", default_points=3)
assert 8 * (-10) == -80 and 12 * 25 + 8 * (-10) == 220 and 5 * 25 + 15 * (-10) == -25
essay("kn-t6-c3-b16-c4", "t6-c3-b16", 3,
      [p(r"Một cửa hàng ghi kết quả bán hàng như sau: mỗi chiếc áo bán ra lãi $25$ nghìn đồng (ghi là $+25$), mỗi chiếc quần bán ra lỗ $10$ nghìn đồng (ghi là $-10$)."),
       L(r"Ngày thứ nhất cửa hàng bán $8$ chiếc quần. Viết phép nhân số nguyên biểu thị kết quả bán quần và tính kết quả đó.",
         r"Ngày thứ nhất cửa hàng còn bán được $12$ chiếc áo. Tính kết quả bán hàng cả ngày.",
         r"Ngày thứ hai cửa hàng bán $5$ chiếc áo và $15$ chiếc quần. Ngày thứ hai cửa hàng lãi hay lỗ, bao nhiêu nghìn đồng?")],
      [L(r"$8\cdot(-10)=-80$ (nghìn đồng), tức là lỗ $80$ nghìn đồng.", r"$12\cdot25+8\cdot(-10)=300-80=220$ (nghìn đồng): lãi $220$ nghìn đồng.",
         r"$5\cdot25+15\cdot(-10)=125-150=-25$ (nghìn đồng): cửa hàng lỗ $25$ nghìn đồng.")],
      [R(r"Câu a: $8\cdot(-10)=-80$", 1.5), R(r"Câu b: lãi $220$ nghìn đồng", 1.5), R(r"Câu c: lỗ $25$ nghìn đồng", 2, True)],
      {"label": "Kết quả ngày thứ hai (nghìn đồng, lỗ ghi số âm)", "kind": "number", "accept": ["-25"]}, default_points=5)
quiz("t6-c3-b16", ["kn-t6-c3-b16-c1", "kn-t6-c3-b16-c2", "kn-t6-c3-b16-c3", "kn-t6-c3-b16-c4"])

# ---------------- Bài 17. Phép chia hết. Ước và bội của một số nguyên ----------------
assert (-72) // 9 == -8 and (-72) % 9 == 0
mcq("kn-t6-c3-b17-c1", "t6-c3-b17", 3, [p(r"Kết quả của phép chia $(-72):9$ là")],
    [r"$-8$", r"$8$", r"$-63$", r"$-81$"], 0,
    [p(r"Hai số khác dấu: thương là số âm. $(-72):9=-(72:9)=-8$.")])
U6 = sorted([d for d in range(-6, 7) if d != 0 and 6 % d == 0]); assert U6 == [-6, -3, -2, -1, 1, 2, 3, 6]
mcq("kn-t6-c3-b17-c2", "t6-c3-b17", 3, [p(r"Tập hợp tất cả các ước của $-6$ là")],
    [r"$\{1;2;3;6\}$", r"$\{-1;-2;-3;-6\}$", r"$\{-6;-3;-2;-1;1;2;3;6\}$", r"$\{0;1;2;3;6\}$"], 2,
    [p(r"Các ước của $-6$ gồm các ước dương $1;2;3;6$ và các số đối của chúng: $-1;-2;-3;-6$.")])
assert 36 // (-4) == -9 and (-9) * (-4) == 36
B5 = [x for x in range(-19, 15) if x % 5 == 0]; assert B5 == [-15, -10, -5, 0, 5, 10]
essay("kn-t6-c3-b17-c3", "t6-c3-b17", 3, [L(r"Tìm số nguyên $x$, biết $x\cdot(-4)=36$.", r"Viết tất cả các bội của $-5$ lớn hơn $-20$ và nhỏ hơn $15$.")],
      [L(r"$x=36:(-4)=-9$.", r"Các bội của $-5$ là $0;\ \pm5;\ \pm10;\ \pm15;\ \pm20;\ldots$ Các bội lớn hơn $-20$ và nhỏ hơn $15$ là $-15;-10;-5;0;5;10$.")],
      [R(r"Câu a: $x=-9$", 1.5, True), R("Câu b: đủ và đúng các bội", 1.5)],
      {"label": r"Giá trị của $x$ ở câu a", "kind": "number", "accept": ["-9"]}, diff="co-ban", default_points=3)
U8 = sorted([d for d in range(-8, 9) if d != 0 and 8 % d == 0]); assert U8 == [-8, -4, -2, -1, 1, 2, 4, 8]
B3 = [x for x in range(-9, 10) if x % 3 == 0]; assert B3 == [-9, -6, -3, 0, 3, 6, 9]
N = sorted(d - 2 for d in [-5, -1, 1, 5]); assert N == [-7, -3, -1, 3] and all(5 % (n + 2) == 0 for n in N)
essay("kn-t6-c3-b17-c4", "t6-c3-b17", 3,
      [L(r"Tìm tất cả các ước của $8$.", r"Tìm các số nguyên $x$ là bội của $3$ và $-10<x<10$.", r"Tìm các số nguyên $n$ sao cho $n+2$ là ước của $5$.")],
      [L(r"Các ước của $8$ là $-8;-4;-2;-1;1;2;4;8$.", r"$x\in\{-9;-6;-3;0;3;6;9\}$.",
         r"Các ước của $5$ là $-5;-1;1;5$. Từ $n+2\in\{-5;-1;1;5\}$ suy ra $n\in\{-7;-3;-1;3\}$.")],
      [R("Câu a: đủ $8$ ước (cả ước âm)", 1.5), R("Câu b: đủ $7$ số", 1.5), R(r"Câu c: $n\in\{-7;-3;-1;3\}$", 2, True)],
      {"label": r"Tập hợp các giá trị của $n$ ở câu c (viết dạng $\{\ldots\}$)", "kind": "set", "accept": ["{-7;-3;-1;3}"]}, default_points=5)
quiz("t6-c3-b17", ["kn-t6-c3-b17-c1", "kn-t6-c3-b17-c2", "kn-t6-c3-b17-c3", "kn-t6-c3-b17-c4"])

# ---------------- Bài 21. Hình có trục đối xứng ----------------
AX = {"Hình thang cân": 1, "Hình chữ nhật": 2, "Hình thoi": 2, "Tam giác đều": 3, "Hình vuông": 4, "Lục giác đều": 6, "Hình bình hành": 0}
mcq("kn-t6-c5-b21-c1", "t6-c5-b21", 5, [p(r"Hình nào sau đây **không có** trục đối xứng?")],
    ["Hình vuông", "Hình bình hành (không phải hình chữ nhật, hình thoi)", "Tam giác đều", "Hình thang cân"], 1,
    [p("Hình bình hành thông thường không có trục đối xứng. Hình vuông có $4$, tam giác đều có $3$, hình thang cân có $1$ trục đối xứng.")])
assert AX["Lục giác đều"] == 6
mcq("kn-t6-c5-b21-c2", "t6-c5-b21", 5, [p("Lục giác đều có bao nhiêu trục đối xứng?")],
    [r"$3$", r"$4$", r"$6$", r"$12$"], 2,
    [p(r"Lục giác đều có $6$ trục đối xứng: $3$ đường thẳng nối hai đỉnh đối diện và $3$ đường thẳng nối trung điểm hai cạnh đối diện.")])
assert AX["Hình chữ nhật"] + AX["Tam giác đều"] == 5
essay("kn-t6-c5-b21-c3", "t6-c5-b21", 5, [p("Cho các hình: hình chữ nhật (không phải hình vuông), tam giác đều, hình thoi (không phải hình vuông), hình tròn."),
      L(r"Hình nào có đúng $2$ trục đối xứng?", "Hình nào có vô số trục đối xứng?", "Tính tổng số trục đối xứng của hình chữ nhật và tam giác đều.")],
      [L(r"Hình chữ nhật và hình thoi (mỗi hình có $2$ trục đối xứng).", "Hình tròn (mọi đường thẳng đi qua tâm đều là trục đối xứng).", r"$2+3=5$ trục đối xứng.")],
      [R("Câu a: hình chữ nhật và hình thoi", 1), R("Câu b: hình tròn", 1), R(r"Câu c: $5$", 1, True)],
      {"label": "Tổng số trục đối xứng ở câu c", "kind": "number", "accept": ["5"]}, diff="co-ban", default_points=3)
assert 2 * (8 // 2 + 5) == 18
essay("kn-t6-c5-b21-c4", "t6-c5-b21", 5,
      [p(r"Cho hình chữ nhật $ABCD$ có $AB=8$ cm, $BC=5$ cm."),
       L("Hình chữ nhật $ABCD$ có bao nhiêu trục đối xứng? Mô tả các trục đối xứng đó.",
         r"Đường thẳng $AC$ có phải là trục đối xứng của hình chữ nhật $ABCD$ không? Vì sao?",
         r"Gấp hình chữ nhật theo trục đối xứng đi qua trung điểm của $AB$ và $CD$, ta được hai hình chữ nhật nhỏ chồng khít nhau. Tính chu vi mỗi hình chữ nhật nhỏ.")],
      [L(r"Có $2$ trục đối xứng: đường thẳng đi qua trung điểm của $AB$ và $CD$; đường thẳng đi qua trung điểm của $AD$ và $BC$.",
         r"Không. Vì $AB\neq BC$ nên khi gấp theo đường chéo $AC$, hai phần của hình không chồng khít lên nhau.",
         r"Mỗi hình chữ nhật nhỏ có kích thước $8:2=4$ cm và $5$ cm, chu vi là $2\cdot(4+5)=18$ (cm).")],
      [R(r"Câu a: $2$ trục, mô tả đúng", 2), R("Câu b: không, giải thích đúng", 1.5), R(r"Câu c: $18$ cm", 1.5, True)],
      {"label": "Chu vi mỗi hình chữ nhật nhỏ (cm)", "kind": "number", "accept": ["18"]}, default_points=5)
quiz("t6-c5-b21", ["kn-t6-c5-b21-c1", "kn-t6-c5-b21-c2", "kn-t6-c5-b21-c3", "kn-t6-c5-b21-c4"])

# ---------------- Bài 22. Hình có tâm đối xứng ----------------
mcq("kn-t6-c5-b22-c1", "t6-c5-b22", 5, [p(r"Hình nào sau đây **không có** tâm đối xứng?")],
    ["Hình vuông", "Hình tròn", "Hình thang cân", "Lục giác đều"], 2,
    [p("Hình thang cân (và tam giác đều) không có tâm đối xứng. Hình vuông, hình tròn, lục giác đều đều có tâm đối xứng.")])
mcq("kn-t6-c5-b22-c2", "t6-c5-b22", 5, [p(r"Tâm đối xứng của hình thoi $ABCD$ là")],
    [r"đỉnh $A$", r"trung điểm của cạnh $AB$", "giao điểm của hai đường chéo", "hình thoi không có tâm đối xứng"], 2,
    [p("Giao điểm của hai đường chéo là tâm đối xứng của hình thoi.")])
assert 12 // 2 == 6
essay("kn-t6-c5-b22-c3", "t6-c5-b22", 5, [L(r"Đoạn thẳng $AB$ dài $12$ cm có tâm đối xứng là điểm $O$. Điểm $O$ là điểm nào của đoạn thẳng $AB$? Tính độ dài $OA$.",
      "Trong các hình: tam giác đều, hình chữ nhật, hình thang cân, hình nào vừa có trục đối xứng vừa có tâm đối xứng?")],
      [L(r"$O$ là trung điểm của đoạn thẳng $AB$ nên $OA=12:2=6$ (cm).", "Hình chữ nhật (có $2$ trục đối xứng và có tâm đối xứng là giao điểm hai đường chéo). Tam giác đều và hình thang cân không có tâm đối xứng.")],
      [R(r"Câu a: $O$ là trung điểm, $OA=6$ cm", 2, True), R("Câu b: hình chữ nhật", 1)],
      {"label": r"Độ dài $OA$ (cm)", "kind": "number", "accept": ["6"]}, diff="co-ban", default_points=3)
assert (10 // 2, 16 // 2) == (5, 8)
essay("kn-t6-c5-b22-c4", "t6-c5-b22", 5,
      [p(r"Cho hình bình hành $ABCD$ (không phải hình chữ nhật, hình thoi) có hai đường chéo $AC=10$ cm, $BD=16$ cm cắt nhau tại $O$."),
       L(r"Điểm $O$ có phải là tâm đối xứng của hình bình hành $ABCD$ không? Vì sao?", r"Tính độ dài $OA$ và $OB$.",
         r"Hình bình hành $ABCD$ có trục đối xứng không?")],
      [L(r"Có. Giao điểm của hai đường chéo là tâm đối xứng của hình bình hành.",
         r"Hai đường chéo cắt nhau tại trung điểm của mỗi đường nên $OA=10:2=5$ (cm), $OB=16:2=8$ (cm).",
         "Không. Hình bình hành thông thường (không phải hình chữ nhật, hình thoi) không có trục đối xứng.")],
      [R("Câu a: có, giải thích đúng", 1.5), R(r"Câu b: $OA=5$ cm, $OB=8$ cm", 2, True), R("Câu c: không có trục đối xứng", 1.5)],
      {"label": r"Độ dài $OB$ (cm)", "kind": "number", "accept": ["8"]}, default_points=5)
quiz("t6-c5-b22", ["kn-t6-c5-b22-c1", "kn-t6-c5-b22-c2", "kn-t6-c5-b22-c3", "kn-t6-c5-b22-c4"])

ids = [q["id"] for q in Q]; assert len(ids) == len(set(ids))
for qz in QUIZ: assert sum(qz["points"]) == 10 and len(qz["questionIds"]) == 4
out = os.path.join(os.path.dirname(__file__), "..", "..", "tmath-admin", "seed", "quick-quizzes.json")
json.dump({"note": "Bản nháp do trợ lý soạn – chỉ hiện cho học sinh sau khi giáo viên duyệt.", "questions": Q, "quizzes": QUIZ}, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(Q), "câu nháp,", len(QUIZ), "đề")
