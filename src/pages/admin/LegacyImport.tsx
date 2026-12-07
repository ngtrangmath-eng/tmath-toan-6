import { useState } from 'react';
import { api } from '../../data';
import type { LegacyImportPreview } from '../../data/api';
import { ConfirmButton } from '../../components/ConfirmButton';
import { downloadText } from '../../lib/csv';
import { errorText, useToast } from '../../lib/hooks';
export function LegacyImport({ reload }: { reload: () => void }) {
  const [text, setText] = useState(''), [preview, setPreview] = useState<LegacyImportPreview | null>(null), [busy, setBusy] = useState(false), toast = useToast();
  async function readPreview(value: string) {
    setBusy(true); setPreview(null); setText('');
    try { const result = await api.previewLegacyImport(value); setText(value); setPreview(result); }
    catch (error) { toast(errorText(error), 'error'); }
    finally { setBusy(false); }
  }
  function localBackup() {
    const raw = localStorage.getItem('tmath.v1.db');
    if (!raw) throw new Error('Trình duyệt này không có dữ liệu TMath cũ. Hãy mở đúng trình duyệt đã sử dụng hoặc chọn tệp sao lưu.');
    return JSON.stringify({ app: 'tmath', exportedAt: new Date().toISOString(), data: { ...JSON.parse(raw), sessions: [] } });
  }
  return <section className="panel"><h2>Chuyển tài khoản và kết quả học tập cũ</h2><p>Tài khoản trên máy chủ đã nằm trong phần quản lý. Với dữ liệu lưu riêng ở bản cũ, mở trang này trên đúng trình duyệt từng dùng TMath rồi bấm xem trước, hoặc chọn tệp sao lưu từ thiết bị khác. Hệ thống kiểm tra trùng trước khi nhập; dữ liệu gốc trên máy được giữ nguyên.</p>
    <div className="btn-row"><button className="btn btn-secondary" disabled={busy} onClick={async () => { try { await readPreview(localBackup()); } catch (error) { toast(errorText(error), 'error'); } }}>Xem trước dữ liệu cũ trên máy này</button>
    <button className="btn btn-ghost" disabled={busy} onClick={() => { try { downloadText('TMath_du-lieu-cu-tren-may.json', localBackup(), 'application/json'); } catch (error) { toast(errorText(error), 'error'); } }}>Tải bản sao dữ liệu cũ</button>
    <label className="btn btn-ghost">Chọn tệp sao lưu từ thiết bị khác<input type="file" accept=".json,application/json" className="sr-only" disabled={busy} onChange={async e => { const file = e.target.files?.[0]; if (file) await readPreview(await file.text()); e.target.value = ''; }} /></label></div>
    {busy && <p role="status">Đang kiểm tra dữ liệu…</p>}
    {preview && <div className="alert alert-info"><p><strong>Xem trước:</strong> {preview.users} tài khoản ({preview.students} học sinh, {preview.teachers} giáo viên), {preview.classes} lớp.</p><p>Quản trị viên trong tệp cũ được nhập với vai trò giáo viên; quyền quản trị hệ thống chung được giữ theo tài khoản hiện tại.{preview.recoded > 0 && ` Có ${preview.recoded} mã học sinh trùng sẽ được cấp mã mới; tên đăng nhập và kết quả được giữ.`}</p>
    {preview.conflicts.length > 0 ? <><p>Có dữ liệu trùng, chưa thể nhập:</p><ul>{preview.conflicts.slice(0, 10).map((line, i) => <li key={i}>{line}</li>)}</ul></> : <ConfirmButton className="btn" confirmText="Bấm lần nữa để nhập dữ liệu đã xem trước" onConfirm={async () => { if (busy) return; setBusy(true); try { const result = await api.importLegacyData(text); toast(`Đã nhập ${result.users} tài khoản và ${result.classes} lớp`); setText(''); setPreview(null); reload(); } catch (error) { toast(errorText(error), 'error'); } finally { setBusy(false); } }}>Nhập dữ liệu vào hệ thống chung</ConfirmButton>}</div>}
    <p className="small muted">Tài khoản cũ giữ mật khẩu đang dùng. Học sinh chưa có lớp được liệt kê trong “Học sinh”, bộ lọc “Tự học / chưa phân lớp”; có thể tham gia lớp bằng mã cô cung cấp. Tệp sao lưu chứa dữ liệu học tập và bản băm mật khẩu, cần giữ riêng tư.</p>
  </section>;
}
