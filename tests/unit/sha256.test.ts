import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { sha256, toHex } from '../../src/lib/sha256';

describe('SHA-256 dự phòng', () => {
  it('khớp với thư viện chuẩn', () => {
    for (const s of ['', 'abc', 'Tập hợp – ∈ ∉', 'x'.repeat(200)]) {
      expect(toHex(sha256(new TextEncoder().encode(s)))).toBe(createHash('sha256').update(s, 'utf8').digest('hex'));
    }
  });
});
