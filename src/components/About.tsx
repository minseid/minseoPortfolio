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
            사용자 관점에서 문제를 정의하고 빠르게 구현한 뒤, 데이터를 바탕으로 개선하는 개발 방식을 지향합니다.
          </p>
          <p className="muted" style={{ marginTop: 12 }}>
            재사용 가능한 컴포넌트 구조와 협업 친화적인 코드 스타일을 중요하게 생각하며, 유지보수 가능한 서비스를 만듭니다.
          </p>
        </div>
      </div>
    </section>
  );
}
