import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(null), 1400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("minstandup@naver.com");
      showToast("이메일이 복사되었습니다.");
    } catch {
      showToast("복사에 실패했습니다. 다시 시도해 주세요.");
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-box">
          <h1 className="hero-title">SW · Backend Developer</h1>
          <p className="hero-text">
            안정적인 서버 아키텍처와 실용적인 소프트웨어를 설계·개발합니다.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              연락하기
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              프로젝트 보기
            </button>
          </div>
          <div className="hero-social">
            <a href="https://github.com/minseid?tab=repositories" aria-label="GitHub">
              <Github size={28} strokeWidth={1.8} />
            </a>
            <a href="https://www.linkedin.com/in/%EB%AF%BC%EC%84%9C%EC%84%9C-%EA%B9%80-708605379/" aria-label="LinkedIn">
              <Linkedin size={28} strokeWidth={1.8} />
            </a>
            <a href="https://velog.io/@minseid/posts" aria-label="Velog" className="velog-link" title="Velog">
              Velog
            </a>
            <button type="button" aria-label="Copy Email" className="icon-btn" onClick={copyEmail}>
              <Mail size={28} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
      {toastMessage && <div className="copy-toast">{toastMessage}</div>}
    </section>
  );
}
