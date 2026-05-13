"use client";

import { useState, useEffect } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import LoginModal from "@/components/LoginModal";
import { Icons } from "@/components/Icons";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [modal, setModal] = useState<{ open: boolean; mode: "login" | "signup" }>({
    open: false,
    mode: "login",
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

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
        onClose={() => setModal((m) => ({ ...m, open: false }))}
        onSwitch={(mode) => setModal({ open: true, mode })}
      />

      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="테마 전환"
        title="테마 전환"
      >
        {theme === "light" ? <Icons.Moon /> : <Icons.Sun />}
      </button>
    </div>
  );
}
