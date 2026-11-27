import React from "react";

export default function Navbar({ darkMode, toggleTheme }) {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="تبديل المظهر"
          title={darkMode ? "الوضع الفاتح" : "الوضع الداكن"}
        >
          {darkMode ? "🌙" : "☀️"}
        </button>

        <nav className="nav-links">
          <a href="#home">الرئيسية</a>
          <a href="#about">عني</a>
          <a href="#projects">المشاريع</a>
          <a href="#blog">المدونة</a>
          <a href="#contact">تواصل</a>
        </nav>

        <a href="#home" className="logo" dir="ltr">
          &lt;DevPortfolio/&gt;
        </a>
      </div>
    </header>
  );
}