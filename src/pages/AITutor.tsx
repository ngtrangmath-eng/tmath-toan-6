import { TutorPanel } from '../components/Tutor';
import { useTitle } from '../lib/hooks';

export function AITutor() {
  useTitle('Gia sư Toán học cá nhân');
  return <div className="page ai-tutor-page"><div className="page-head"><p className="kicker">Robot T đồng hành</p><h1>Gia sư Toán học cá nhân</h1><p>Hiểu từng bước – Học theo cách của em.</p></div><TutorPanel ctx={{}} workspace /></div>;
}
