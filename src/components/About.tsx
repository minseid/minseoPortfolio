export function About() {
  return (
    <section id="about" className="section">
      <div className="container grid grid-2 about-grid">
        <div className="about-photo-wrap card">
          <img
            src="/KakaoTalk_20251222_082638906.png"
            alt="프로필 사진"
            className="about-photo"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "https://placehold.co/600x700/e5e7eb/94a3b8?text=Profile";
            }}
          />
        </div>
        <div>
          <h2>About Me</h2>
          <p className="muted">
            문제를 구조적으로 분석하고, 안정적으로 동작하는 백엔드와 소프트웨어를 만드는 개발자입니다.
          </p>
          <p className="muted" style={{ marginTop: 12 }}>
            백엔드·로봇 프로젝트 경험을 바탕으로 사용자에게 실제로 도움이 되는 서비스를 구현합니다.


          </p>
        </div>
      </div>
    </section>
  );
}
