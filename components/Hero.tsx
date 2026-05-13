"use client";

import { Icons } from "./Icons";
import HeroShowcase from "./HeroShowcase";

interface HeroProps {
  onSignup: () => void;
}

export default function Hero({ onSignup }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-eyebrow">
          <Icons.Sparkle size={12} />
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
            무료로 시작하기 <Icons.Arrow size={15} />
          </button>
          <button className="btn-link">데모 둘러보기</button>
        </div>
        <div className="hero-meta">
          <span><span className="dot" />무료 플랜 제공</span>
          <span><span className="dot" />신용카드 불필요</span>
          <span><span className="dot" />1분 안에 가입</span>
        </div>

        <HeroShowcase />
      </div>
    </section>
  );
}
