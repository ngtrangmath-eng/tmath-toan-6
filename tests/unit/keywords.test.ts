import { describe, expect, it } from 'vitest';
import { computePoints, isGuessCorrect, lettersPerCorrect, normalizeVi, parseVietnameseDate, toTiles } from '../../src/domain/keywords';

describe('Cái rương bí mật – kiểm tra đáp án', () => {
  it('chấp nhận có dấu/không dấu, hoa/thường, khoảng trắng', () => {
    const k = { keyword: 'Điện Biên Phủ' };
    for (const g of ['Điện Biên Phủ', 'dien bien phu', 'DIENBIENPHU', '  Điện  biên phu ', 'Dien Bien Phủ']) expect(isGuessCorrect(k, g)).toBe(true);
    expect(isGuessCorrect(k, 'Điện Biên')).toBe(false);
    expect(isGuessCorrect(k, '')).toBe(false);
    expect(normalizeVi('Đền Hùng')).toBe('DENHUNG');
  });

  it('chấp nhận cách viết khác do giáo viên khai báo', () => {
    const k = { keyword: 'Cách mạng tháng Tám', accept: ['Cách mạng tháng 8'] };
    expect(isGuessCorrect(k, 'cach mang thang 8')).toBe(true);
    expect(isGuessCorrect(k, 'Cách mạng tháng tám')).toBe(true);
  });

  it('đọc ngày theo nhiều định dạng tương đương', () => {
    for (const g of ['2/9/1945', '02/09/1945', '2-9-1945', '2.9.1945', 'ngày 2 tháng 9 năm 1945', 'ngay 02 thang 09 nam 1945', '2 9 1945'])
      expect(parseVietnameseDate(g)).toBe('2/9/1945');
    expect(parseVietnameseDate('31/13/1945')).toBeNull();
    expect(parseVietnameseDate('1945')).toBeNull();
    expect(isGuessCorrect({ keyword: '2/9/1945' }, '02/09/1945')).toBe(true);
    expect(isGuessCorrect({ keyword: '2/9/1945' }, '9/2/1945')).toBe(false);
  });

  it('ô chữ giữ dấu cách và dấu "/" luôn hiện', () => {
    const t = toTiles('Pác Bó');
    expect(t.map((x) => x.ch).join('')).toBe('PÁC BÓ');
    expect(t.filter((x) => x.hideable)).toHaveLength(5);
    expect(toTiles('7/5/1954').filter((x) => !x.hideable).map((x) => x.ch)).toEqual(['/', '/']);
  });

  it('số chữ mở và điểm thưởng', () => {
    expect(lettersPerCorrect(5, 'co-ban')).toBe(1);
    expect(lettersPerCorrect(5, 'nang-cao')).toBe(3);
    expect(lettersPerCorrect(19, 'co-ban')).toBe(4);
    expect(computePoints({ mathCorrect: 3, hintsUsed: 1, solved: true, hiddenWhenSolved: 4 })).toBe(30 + 50 + 20 - 5);
    expect(computePoints({ mathCorrect: 0, hintsUsed: 3, solved: false, hiddenWhenSolved: 0 })).toBe(0);
  });
});
