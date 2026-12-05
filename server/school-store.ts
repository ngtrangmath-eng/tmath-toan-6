export interface D1Result { results: Record<string, unknown>[]; meta: { changes: number }; success: boolean }
export interface D1Statement { bind(...values: unknown[]): D1Statement; run(): Promise<D1Result>; all(): Promise<D1Result>; first<T>(): Promise<T | null> }
export interface SchoolDatabase { prepare(sql: string): D1Statement; batch(statements: D1Statement[]): Promise<D1Result[]> }
export interface SchoolSnapshot { version: number; chunks: Map<string, { kind: string; payload: string }>; state: Record<string, unknown> }

/** Schema is migration-owned. Each JSON chunk stays below the D1 row limit. */
export function encodeSchoolState(state: Record<string, unknown>) {
  const chunks = new Map<string, { kind: string; payload: string }>();
  for (const [field, value] of Object.entries(state)) {
    const array = Array.isArray(value), object = value !== null && typeof value === 'object' && !array;
    if (!array && !object) { chunks.set(field + ':00000', { kind: 'scalar', payload: JSON.stringify(value) }); continue; }
    const entries = array ? value : Object.entries(value as Record<string, unknown>);
    let items: unknown[] = [], length = 0, index = 0;
    const flush = () => { chunks.set(`${field}:${String(index++).padStart(5, '0')}`, { kind: array ? 'array' : 'object', payload: JSON.stringify(items) }); items = []; length = 0; };
    for (const entry of entries) {
      const size = JSON.stringify(entry).length * 3;
      if (size > 1_500_000) throw new Error('Một bản ghi quá lớn để lưu.');
      if (items.length && (length + size > 128_000 || items.length >= 64)) flush();
      items.push(entry); length += size;
    }
    if (items.length || index === 0) flush();
  }
  return chunks;
}
export async function loadSchoolState(db: SchoolDatabase): Promise<SchoolSnapshot> {
  const results = await db.batch([
    db.prepare('INSERT OR IGNORE INTO school_revision (id, version, writer) VALUES (1, 0, ?)').bind(''),
    db.prepare('SELECT version FROM school_revision WHERE id = 1'),
    db.prepare('SELECT key, kind, payload FROM school_state ORDER BY key'),
  ]);
  const chunks = new Map<string, { kind: string; payload: string }>(), state: Record<string, unknown> = {};
  let size = 0;
  for (const row of results[2].results) {
    const key = String(row.key), kind = String(row.kind), payload = String(row.payload);
    size += payload.length;
    if (size > 20_000_000) throw new Error('Dữ liệu cần được lưu trữ bớt trước khi tải.');
    chunks.set(key, { kind, payload });
    const field = key.slice(0, key.lastIndexOf(':')), value = JSON.parse(payload);
    if (kind === 'scalar') state[field] = value;
    else if (kind === 'array') state[field] = [...((state[field] as unknown[]) ?? []), ...value];
    else state[field] = { ...((state[field] as object) ?? {}), ...Object.fromEntries(value) };
  }
  return { version: Number(results[1].results[0].version), chunks, state };
}

/** CAS and all guarded writes commit in one D1 transaction. A conflict writes no rows. */
export async function saveSchoolState(db: SchoolDatabase, before: SchoolSnapshot, state: Record<string, unknown>, guest?: { key: string; payload: string }) {
  const chunks = encodeSchoolState(state), changed = [...chunks].filter(([key, chunk]) => before.chunks.get(key)?.payload !== chunk.payload || before.chunks.get(key)?.kind !== chunk.kind);
  const removed = [...before.chunks.keys()].filter(key => !chunks.has(key));
  if (!changed.length && !removed.length && !guest) return true;
  const writer = crypto.randomUUID();
  const statements = [db.prepare('UPDATE school_revision SET version = version + 1, writer = ? WHERE id = 1 AND version = ?').bind(writer, before.version)];
  for (let i = 0; i < changed.length; i += 20) {
    const group = changed.slice(i, i + 20);
    statements.push(db.prepare(`INSERT INTO school_state (key, kind, payload) SELECT column1, column2, column3 FROM (VALUES ${group.map(() => '(?, ?, ?)').join(', ')}) WHERE EXISTS (SELECT 1 FROM school_revision WHERE id = 1 AND writer = ?) ON CONFLICT(key) DO UPDATE SET kind = excluded.kind, payload = excluded.payload`).bind(...group.flatMap(([key, chunk]) => [key, chunk.kind, chunk.payload]), writer));
  }
  for (let i = 0; i < removed.length; i += 20) {
    const group = removed.slice(i, i + 20);
    statements.push(db.prepare(`DELETE FROM school_state WHERE key IN (${group.map(() => '?').join(', ')}) AND EXISTS (SELECT 1 FROM school_revision WHERE id = 1 AND writer = ?)`).bind(...group, writer));
  }
  if (guest) statements.push(db.prepare('INSERT INTO school_guests (key, payload, expires_at) SELECT ?, ?, ? WHERE EXISTS (SELECT 1 FROM school_revision WHERE id = 1 AND writer = ?) ON CONFLICT(key) DO UPDATE SET payload = excluded.payload, expires_at = excluded.expires_at').bind(guest.key, guest.payload, Date.now() + 86_400_000, writer));
  if (statements.length > 45) throw new Error('Thay đổi quá lớn. Hãy chia thành các lần cập nhật nhỏ hơn.');
  const result = await db.batch(statements);
  return result[0].meta.changes === 1;
}
