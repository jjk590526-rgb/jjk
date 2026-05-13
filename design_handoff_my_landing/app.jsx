const { useState, useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light"
}/*EDITMODE-END*/;

// ---------- Icons (simple, original line icons) ----------
const Icon = {
  Image: ({ size = 18, stroke = 1.6 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="8.5" cy="9" r="1.6" />
      <path d="M21 16l-5-5-9 9" />
    </svg>
  ),
  Folder: ({ size = 18, stroke = 1.6 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
    </svg>
  ),
  Search: ({ size = 18, stroke = 1.6 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  ),
  Lock: ({ size = 18, stroke = 1.6 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="10" width="16" height="11" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  ),
  Sun: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  ),
  Moon: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  ),
  Arrow: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  Sparkle: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7L12 2z" />
    </svg>
  ),
  Heart: ({ size = 16, stroke = 1.6 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
    </svg>
  ),
  Tag: ({ size = 16, stroke = 1.6 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12l-8 8-9-9V3h8l9 9z" />
      <circle cx="7.5" cy="7.5" r="1" />
    </svg>
  ),
};

// ---------- Top Nav ----------
function Nav({ onLogin, onSignup }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <a className="brand" href="#">
          <span className="brand-mark">
            <span className="brand-dot" />
          </span>
          <span className="brand-name">my</span>
        </a>
        <div className="nav-links">
          <a href="#features">기능</a>
          <a href="#gallery">갤러리</a>
          <a href="#pricing">요금</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="nav-actions">
          <button className="btn-ghost" onClick={onLogin}>로그인</button>
          <button className="btn-primary" onClick={onSignup}>
            시작하기 <Icon.Arrow size={14} />
          </button>
        </div>
      </div>
    </nav>
  );
}

// ---------- Hero ----------
function Hero({ onSignup }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-eyebrow">
          <Icon.Sparkle size={12} />
          <span>나만의 시각 라이브러리</span>
        </div>
        <h1 className="hero-title">
          모아둔 모든 순간을,<br />
          <em>한 곳에서 차분하게.</em>
        </h1>
        <p className="hero-sub">
          사진과 이미지를 분류하고, 태그를 달고, 다시 꺼내보세요.<br />
          복잡한 설정 없이, 가볍고 단정한 개인 갤러리.
        </p>
        <div className="hero-cta">
          <button className="btn-primary lg" onClick={onSignup}>
            무료로 시작하기 <Icon.Arrow size={15} />
          </button>
          <button className="btn-link">
            데모 둘러보기
          </button>
        </div>
        <div className="hero-meta">
          <span><span className="dot" /> 무료 플랜 제공</span>
          <span><span className="dot" /> 신용카드 불필요</span>
          <span><span className="dot" /> 1분 안에 가입</span>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}

// ---------- Hero Showcase: gallery preview mockup ----------
function HeroShowcase() {
  return (
    <div className="showcase">
      <div className="showcase-window">
        <div className="window-bar">
          <div className="window-dots">
            <span /><span /><span />
          </div>
          <div className="window-url">my.gallery / 2026 spring</div>
          <div className="window-tools">
            <Icon.Search size={14} />
          </div>
        </div>
        <div className="showcase-body">
          <aside className="showcase-side">
            <div className="side-section">
              <div className="side-label">컬렉션</div>
              <SideItem icon={<Icon.Image />} label="모든 사진" count="1,284" active />
              <SideItem icon={<Icon.Heart />} label="즐겨찾기" count="48" />
              <SideItem icon={<Icon.Folder />} label="여행" count="312" />
              <SideItem icon={<Icon.Folder />} label="음식 기록" count="167" />
              <SideItem icon={<Icon.Folder />} label="작업물" count="89" />
            </div>
            <div className="side-section">
              <div className="side-label">태그</div>
              <div className="side-tags">
                <span className="tag">#봄</span>
                <span className="tag">#필름</span>
                <span className="tag">#카페</span>
                <span className="tag">#동네</span>
                <span className="tag">#책상</span>
              </div>
            </div>
          </aside>

          <div className="showcase-main">
            <div className="showcase-toolbar">
              <h3>2026 봄 · 산책</h3>
              <div className="toolbar-right">
                <span className="chip">42장</span>
                <span className="chip ghost">최근순</span>
              </div>
            </div>
            <div className="grid">
              {tiles.map((t, i) => (
                <div key={i} className={`tile ${t.span || ""}`} style={{ "--tone": t.tone }}>
                  <div className="tile-shape">
                    <span className="tile-stripes" />
                    <span className="tile-mono">{t.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating cards */}
      <div className="float card-tag">
        <Icon.Tag size={14} />
        <div>
          <div className="float-label">자동 태깅</div>
          <div className="float-sub">#필름 #봄 #산책</div>
        </div>
      </div>
      <div className="float card-stat">
        <div className="stat-num">1,284</div>
        <div className="stat-label">저장된 이미지</div>
      </div>
    </div>
  );
}

const tiles = [
  { label: "IMG_2401", tone: "1", span: "tall" },
  { label: "IMG_2402", tone: "2" },
  { label: "IMG_2403", tone: "3" },
  { label: "IMG_2404", tone: "4", span: "wide" },
  { label: "IMG_2405", tone: "5" },
  { label: "IMG_2406", tone: "6" },
  { label: "IMG_2407", tone: "1" },
  { label: "IMG_2408", tone: "3" },
];

function SideItem({ icon, label, count, active }) {
  return (
    <div className={`side-item ${active ? "active" : ""}`}>
      <span className="side-icon">{icon}</span>
      <span className="side-text">{label}</span>
      <span className="side-count">{count}</span>
    </div>
  );
}

// ---------- Features Strip ----------
function Features() {
  const items = [
    { icon: <Icon.Folder size={20} />, title: "컬렉션으로 정리", desc: "주제별로 폴더를 만들고 드래그로 옮기세요." },
    { icon: <Icon.Tag size={20} />, title: "태그와 자동 분류", desc: "원하는 만큼 태그를 달고, 빠르게 다시 찾아보세요." },
    { icon: <Icon.Search size={20} />, title: "즉각적인 검색", desc: "파일명, 태그, 날짜로 단숨에 도달합니다." },
    { icon: <Icon.Lock size={20} />, title: "당신만의 공간", desc: "비공개가 기본. 원할 때만 링크로 공유합니다." },
  ];
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-head">
          <div className="section-eyebrow">FEATURES</div>
          <h2>필요한 만큼만, 정확하게.</h2>
        </div>
        <div className="feature-grid">
          {items.map((it, i) => (
            <div className="feature" key={i}>
              <div className="feature-icon">{it.icon}</div>
              <h4>{it.title}</h4>
              <p>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Login Modal ----------
function LoginModal({ open, mode, onClose, onSwitch }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  if (!open) return null;
  const isSignup = mode === "signup";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="닫기">×</button>
        <div className="modal-brand">
          <span className="brand-mark"><span className="brand-dot" /></span>
          <span className="brand-name">my</span>
        </div>
        <h3 className="modal-title">{isSignup ? "계정 만들기" : "다시 오신 것을 환영합니다"}</h3>
        <p className="modal-sub">
          {isSignup ? "이메일로 가입하고 갤러리를 시작해 보세요." : "이메일로 로그인하세요."}
        </p>

        <form className="form" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
          {isSignup && (
            <label className="field">
              <span>이름</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" />
            </label>
          )}
          <label className="field">
            <span>이메일</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
          </label>
          <label className="field">
            <span>비밀번호</span>
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" required />
          </label>

          <button className="btn-primary lg full" type="submit">
            {isSignup ? "가입하기" : "로그인"}
          </button>
        </form>

        <div className="modal-divider"><span>또는</span></div>
        <div className="oauth">
          <button className="btn-oauth">Google로 계속하기</button>
          <button className="btn-oauth">Apple로 계속하기</button>
        </div>

        <div className="modal-foot">
          {isSignup ? (
            <>이미 계정이 있으신가요? <a onClick={() => onSwitch("login")}>로그인</a></>
          ) : (
            <>아직 계정이 없으신가요? <a onClick={() => onSwitch("signup")}>가입하기</a></>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="foot">
      <div className="container foot-inner">
        <div className="foot-brand">
          <span className="brand-mark sm"><span className="brand-dot" /></span>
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

// ---------- App ----------
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [modal, setModal] = useState({ open: false, mode: "login" });

  useEffect(() => {
    document.documentElement.dataset.theme = t.theme;
  }, [t.theme]);

  return (
    <div className="page">
      <Nav
        onLogin={() => setModal({ open: true, mode: "login" })}
        onSignup={() => setModal({ open: true, mode: "signup" })}
      />
      <Hero onSignup={() => setModal({ open: true, mode: "signup" })} />
      <Features />
      <Footer />

      <LoginModal
        open={modal.open}
        mode={modal.mode}
        onClose={() => setModal({ ...modal, open: false })}
        onSwitch={(m) => setModal({ open: true, mode: m })}
      />

      <TweaksPanel title="Tweaks">
        <TweakSection title="모드">
          <TweakRadio
            label="테마"
            value={t.theme}
            options={[
              { value: "light", label: "라이트" },
              { value: "dark", label: "다크" },
            ]}
            onChange={(v) => setTweak("theme", v)}
          />
        </TweakSection>
      </TweaksPanel>

      {/* Theme quick-toggle floating button (visible always) */}
      <button
        className="theme-toggle"
        onClick={() => setTweak("theme", t.theme === "light" ? "dark" : "light")}
        aria-label="테마 전환"
        title="테마 전환"
      >
        {t.theme === "light" ? <Icon.Moon /> : <Icon.Sun />}
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
