export default function Footer() {
  return (
    <footer className="foot">
      <div className="container foot-inner">
        <div className="foot-brand">
          <span className="brand-mark sm">
            <span className="brand-dot" />
          </span>
          <span>my</span>
        </div>
        <div className="foot-links">
          <a href="#">소개</a>
          <a href="#">이용약관</a>
          <a href="#">개인정보처리방침</a>
          <a href="#">문의</a>
        </div>
        <div className="foot-copy">© 2026 my. 모든 권리 보유.</div>
      </div>
    </footer>
  );
}
