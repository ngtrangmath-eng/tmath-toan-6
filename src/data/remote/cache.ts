// Bộ nhớ tạm của trình duyệt cho học liệu (IndexedDB – đủ chỗ cho vài MB). Không có IndexedDB: chỉ giữ trong phiên.

export interface Cache {
  get<T>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
}

export function memoryCache(): Cache {
  const m = new Map<string, unknown>();
  return { get: async <T,>(k: string) => m.get(k) as T | undefined, set: async (k, v) => { m.set(k, v); } };
}

export function browserCache(name = 'tmath-cache'): Cache {
  if (typeof indexedDB === 'undefined') return memoryCache();
  let dbp: Promise<IDBDatabase> | null = null;
  const open = () => (dbp ??= new Promise((resolve, reject) => {
    const r = indexedDB.open(name, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  }));
  const fallback = memoryCache();
  return {
    async get<T>(key: string) {
      try {
        const db = await open();
        return await new Promise<T | undefined>((resolve, reject) => {
          const req = db.transaction('kv', 'readonly').objectStore('kv').get(key);
          req.onsuccess = () => resolve(req.result as T | undefined);
          req.onerror = () => reject(req.error);
        });
      } catch {
        return fallback.get<T>(key);
      }
    },
    async set(key, value) {
      try {
        const db = await open();
        await new Promise<void>((resolve, reject) => {
          const tx = db.transaction('kv', 'readwrite');
          tx.objectStore('kv').put(value, key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch {
        await fallback.set(key, value);
      }
    },
  };
}
