import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div>
          <h2>Contact</h2>
          <p className="muted">협업/프로젝트 문의는 아래 연락처로 편하게 주세요.</p>
          <div className="contact-list">
            <div className="contact-item"><Mail size={20} /> minstandup@naver.com</div>
            <div className="contact-item"><Phone size={20} /> +82 10-6471-9329</div>
            <div className="contact-item"><MapPin size={20} /> Uijeongbu, South Korea</div>
          </div>
        </div>

        <form className="card contact-form">
          <input placeholder="이름" className="contact-input" />
          <input placeholder="이메일" type="email" className="contact-input" />
          <textarea placeholder="메시지" rows={5} className="contact-input contact-textarea" />
          <button className="btn btn-primary contact-submit" type="button">보내기</button>
        </form>
      </div>
    </section>
  );
}
