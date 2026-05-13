"use client";

import { Icons } from "./Icons";

interface NavProps {
  onLogin: () => void;
  onSignup: () => void;
}

export default function Nav({ onLogin, onSignup }: NavProps) {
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
            시작하기 <Icons.Arrow size={14} />
          </button>
        </div>
      </div>
    </nav>
  );
}
