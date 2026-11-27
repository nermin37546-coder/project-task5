import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="social-icons">
          <a href="https://github.com/nermin37546-coder" target="_blank" rel="noreferrer" aria-label="GitHub">🐙</a>
          <a href="#contact" aria-label="LinkedIn">💼</a>
          <a href="#contact" aria-label="Twitter">🐦</a>
          <a href="#contact" aria-label="YouTube">▶️</a>
        </div>

        <p className="copyright">
          جميع الحقوق محفوظة © 2026 Nermin Mohammed
        </p>

        <a href="#home" className="logo" dir="ltr">
          &lt;DevPortfolio/&gt;
        </a>
      </div>
    </footer>
  );
}