"use client";

import { useState } from "react";

type Mode = "login" | "signup";

type Props = {
  open: boolean;
  mode: Mode;
  onClose: () => void;
  onSwitch: (mode: Mode) => void;
};

export default function LoginModal({ open, mode, onClose, onSwitch }: Props) {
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
          <span className="brand-mark">
            <span className="brand-dot" />
          </span>
          <span className="brand-name">my</span>
        </div>

        <h3 className="modal-title">
          {isSignup ? "계정 만들기" : "다시 오신 것을 환영합니다"}
        </h3>
        <p className="modal-sub">
          {isSignup
            ? "이메일로 가입하고 갤러리를 시작해 보세요."
            : "이메일로 로그인하세요."}
        </p>

        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            onClose();
          }}
        >
          {isSignup && (
            <label className="field">
              <span>이름</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
              />
            </label>
          )}
          <label className="field">
            <span>이메일</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>
          <label className="field">
            <span>비밀번호</span>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="••••••••"
              required
            />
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
            <>
              이미 계정이 있으신가요?{" "}
              <a onClick={() => onSwitch("login")}>로그인</a>
            </>
          ) : (
            <>
              아직 계정이 없으신가요?{" "}
              <a onClick={() => onSwitch("signup")}>가입하기</a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
