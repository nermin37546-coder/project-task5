import React from "react";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-visual">
          <div className="laptop-card">
            <div className="floating-tag tag-top" dir="ltr">&lt;/&gt;</div>
            <div className="react-logo-circle">⚛️</div>
            <div className="floating-tag tag-bottom" dir="ltr">&lt;/&gt;</div>
          </div>
        </div>

        <div className="hero-text">
          <span className="greeting-badge">👋 مرحباً، أنا نرمين محمد </span>
          <h2 className="role-title" dir="ltr">Frontend &amp; React Developer</h2>
          <p className="hero-desc">
            مطورة واجهات مستخدم متخصصة في بناء تطبيقات ويب حديثة ومتجاوبة باستخدام
            React وأدوات الويب الحديثة مع الاهتمام بتجربة المستخدم.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              🚀 تواصل معي
            </a>
            <a href="#about" className="btn btn-outline">
              📄 تحميل السيرة الذاتية
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}