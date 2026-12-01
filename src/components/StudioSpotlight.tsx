import { Link } from 'react-router-dom';
import { IconChart, IconFlask, IconRuler } from './Icons';
import { STUDIO_ACTIVITY_COUNT, STUDIO_WORKSHOPS } from '../studio/catalog';

/** Code-native classroom illustration; all text and entry points remain real HTML. */
export function StudioWorkbench() {
  return (
    <svg className="studio-workbench" viewBox="0 0 440 290" fill="none" aria-hidden="true" focusable="false">
      <ellipse cx="228" cy="253" rx="190" ry="19" fill="#2d1026" fillOpacity=".24" />
      <path d="M42 231H405" stroke="#f5bed0" strokeWidth="9" strokeLinecap="round" />
      <g transform="rotate(-8 96 136)">
        <rect x="24" y="53" width="146" height="165" rx="19" fill="#fff8fc" />
        <rect x="39" y="69" width="116" height="27" rx="7" fill="#f8d9e5" />
        <path d="M54 82H93M54 180H137M54 191H108" stroke="#b04b72" strokeWidth="5" strokeLinecap="round" />
        <circle cx="97" cy="137" r="30" fill="#f8d9e5" />
        <path d="M97 137V107A30 30 0 0 1 127 137Z" fill="#e8336e" />
        <path d="M97 107V167M67 137H127" stroke="white" strokeWidth="3" />
      </g>
      <g transform="rotate(7 334 145)">
        <rect x="276" y="70" width="139" height="151" rx="19" fill="#e6f7f3" />
        <path d="M298 192H393M310 181V151M340 181V129M370 181V109" stroke="#228976" strokeWidth="13" strokeLinecap="round" />
        <path d="M298 92H354" stroke="#6aaca0" strokeWidth="5" strokeLinecap="round" />
      </g>
      <rect x="143" y="91" width="151" height="137" rx="19" fill="#fff1cf" stroke="#eccd8c" strokeWidth="2" />
      <path d="M161 209H277M176 111V209M201 111V209M226 111V209M251 111V209M161 133H277M161 158H277M161 183H277" stroke="#e9d7aa" />
      <path d="M174 188L224 119L266 188Z" fill="#ffb77d" fillOpacity=".55" stroke="#9c5428" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="224" cy="119" r="5" fill="#9c5428" />
      <circle cx="174" cy="188" r="5" fill="#9c5428" />
      <circle cx="266" cy="188" r="5" fill="#9c5428" />
      <path d="M225 44V61M216 52H234M365 32V46M358 39H372" stroke="#ffc7dd" strokeWidth="4" strokeLinecap="round" />
      <circle cx="61" cy="29" r="5" fill="#e6f7f3" />
    </svg>
  );
}

export function StudioSpotlight() {
  return (
    <div className="studio-home-shell">
      <section className="studio-spotlight" aria-labelledby="studio-home-title">
        <div className="studio-spotlight-copy">
          <p className="studio-eyebrow"><IconFlask size={23} /> TMATH STUDIO</p>
          <h2 id="studio-home-title">Chạm vào Toán học.<br />Tự tay khám phá.</h2>
          <p>Thử mô hình, kiểm chứng kết quả và tìm ra quy tắc qua những tình huống gần gũi mỗi ngày.</p>
          <p className="studio-home-facts">{STUDIO_WORKSHOPS.length} xưởng theo chương <span>·</span> {STUDIO_ACTIVITY_COUNT} hoạt động tương tác</p>
          <div className="studio-actions">
            <Link className="btn studio-btn-light" to="/studio">Khám phá TMath Studio</Link>
            <a className="studio-light-link" href={`${import.meta.env.BASE_URL}number-lab/`}>Bắt đầu với Number Lab</a>
          </div>
        </div>
        <div className="studio-spotlight-art"><StudioWorkbench /></div>
        <nav className="studio-topic-links" aria-label="Khám phá Studio theo chủ đề">
          <Link to="/studio?nhom=so"><IconFlask /><span>Số và phép tính</span></Link>
          <Link to="/studio?nhom=hinh"><IconRuler /><span>Hình học</span></Link>
          <Link to="/studio?nhom=du-lieu"><IconChart /><span>Dữ liệu và xác suất</span></Link>
        </nav>
      </section>
    </div>
  );
}
