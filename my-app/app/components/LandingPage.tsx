"use client";

import { useState, useEffect } from "react";
import {
  IconArrow,
  IconSparkle,
  IconSun,
  IconMoon,
} from "./Icons";
import HeroShowcase from "./HeroShowcase";
import Features from "./Features";
import Footer from "./Footer";
import LoginModal from "./LoginModal";

type Theme = "light" | "dark";
type ModalMode = "login" | "signup";

function Nav({
  onLogin,
  onSignup,
}: {
  onLogin: () => void;
  onSignup: () => void;
}) {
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
          <button className="btn-ghost" onClick={onLogin}>
            로그인
          </button>
          <button className="btn-primary" onClick={onSignup}>
            시작하기 <IconArrow size={14} />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero({ onSignup }: { onSignup: () => void }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-eyebrow">
          <IconSparkle size={12} />
          <span>나만의 시각 라이브러리</span>
        </div>
        <h1 className="hero-title">
          모아둔 모든 순간을,
          <br />
          <em>한 곳에서 차분하게.</em>
        </h1>
        <p className="hero-sub">
          사진과 이미지를 분류하고, 태그를 달고, 다시 꺼내보세요.
          <br />
          복잡한 설정 없이, 가볍고 단정한 개인 갤러리.
        </p>
        <div className="hero-cta">
          <button className="btn-primary lg" onClick={onSignup}>
            무료로 시작하기 <IconArrow size={15} />
          </button>
          <button className="btn-link">데모 둘러보기</button>
        </div>
        <div className="hero-meta">
          <span>
            <span className="dot" /> 무료 플랜 제공
          </span>
          <span>
            <span className="dot" /> 신용카드 불필요
          </span>
          <span>
            <span className="dot" /> 1분 안에 가입
          </span>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}

export default function LandingPage() {
  const [theme, setTheme] = useState<Theme>("light");
  const [modal, setModal] = useState<{ open: boolean; mode: ModalMode }>({
    open: false,
    mode: "login",
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const openLogin = () => setModal({ open: true, mode: "login" });
  const openSignup = () => setModal({ open: true, mode: "signup" });
  const closeModal = () => setModal((m) => ({ ...m, open: false }));
  const switchMode = (mode: ModalMode) => setModal({ open: true, mode });
  const toggleTheme = () =>
    setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <div>
      <Nav onLogin={openLogin} onSignup={openSignup} />
      <Hero onSignup={openSignup} />
      <Features />
      <Footer />

      <LoginModal
        open={modal.open}
        mode={modal.mode}
        onClose={closeModal}
        onSwitch={switchMode}
      />

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="테마 전환"
        title="테마 전환"
      >
        {theme === "light" ? <IconMoon /> : <IconSun />}
      </button>
    </div>
  );
}
