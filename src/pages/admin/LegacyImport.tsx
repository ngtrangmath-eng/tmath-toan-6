import { useState } from 'react';
import { api } from '../../data';
import type { LegacyImportPreview } from '../../data/api';
import { ConfirmButton } from '../../components/ConfirmButton';
import { downloadText } from '../../lib/csv';
import { errorText, useToast } from '../../lib/hooks';
export function LegacyImport({ reload }: { reload: () => void }) {
  const [text, setText] = useState(''), [preview, setPreview] = useState<LegacyImportPreview | null>(null), [busy, setBusy] = useState(false), toast = useToast();
  return <section className="panel"><h2>Chuyển dữ liệu cũ vào hệ thống chung</h2><p>Mở trang này trên trình duyệt từng dùng TMath, tải bản sao dữ liệu cũ rồi chọn tệp để xem trước. Dữ liệu trên máy được giữ nguyên; mật khẩu đang dùng của các tài khoản được nhập sẽ tiếp tục sử dụng được.</p>
    <div className="btn-row"><button className="btn btn-secondary" onClick={() => { try { const raw = localStorage.getItem('tmath.v1.db'); if (!raw) return toast('Trình duyệt này không có dữ liệu TMath cũ.', 'error'); downloadText('TMath_du-lieu-cu-tren-may.json', JSON.stringify({ app: 'tmath', exportedAt: new Date().toISOString(), data: { ...JSON.parse(raw), sessions: [] } }), 'application/json'); } catch (error) { toast(errorText(error), 'error'); } }}>Tải dữ liệu cũ trên máy này</button>
    <label className="btn btn-ghost">Chọn bản sao lưu để xem trước<input type="file" accept=".json,application/json" className="sr-only" disabled={busy} onChange={async e => { const file = e.target.files?.[0]; if (!file) return; setBusy(true); setPreview(null); setText(''); try { const value = await file.text(); const result = await api.previewLegacyImport(value); setText(value); setPreview(result); } catch (error) { toast(errorText(error), 'error'); } finally { setBusy(false); } }} /></label></div>
    {busy && <p role="status">Đang kiểm tra dữ liệu…</p>}
    {preview && <div className="alert alert-info"><p><strong>Xem trước:</strong> {preview.users} tài khoản ({preview.students} học sinh, {preview.teachers} giáo viên), {preview.classes} lớp.</p><p>Quản trị viên trong tệp cũ được nhập với vai trò giáo viên; quyền quản trị hệ thống chung được giữ theo tài khoản hiện tại.{preview.recoded > 0 && ` Có ${preview.recoded} mã học sinh trùng sẽ được cấp mã mới; tên đăng nhập và kết quả được giữ.`}</p>
    {preview.conflicts.length > 0 ? <><p>Có dữ liệu trùng, chưa thể nhập:</p><ul>{preview.conflicts.slice(0, 10).map((line, i) => <li key={i}>{line}</li>)}</ul></> : <ConfirmButton className="btn" confirmText="Bấm lần nữa để nhập dữ liệu đã xem trước" onConfirm={async () => { if (busy) return; setBusy(true); try { const result = await api.importLegacyData(text); toast(`Đã nhập ${result.users} tài khoản và ${result.classes} lớp`); setText(''); setPreview(null); reload(); } catch (error) { toast(errorText(error), 'error'); } finally { setBusy(false); } }}>Nhập dữ liệu vào hệ thống chung</ConfirmButton>}</div>}
    <p className="small muted">Tệp sao lưu chứa dữ liệu học tập và bản băm mật khẩu. Giữ tệp riêng tư, không đăng lên GitHub hoặc chia sẻ công khai.</p>
  </section>;
}
