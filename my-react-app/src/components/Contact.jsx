import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header-center">
          <span className="section-tag">📩 تواصل معي</span>
          <h2 className="section-title">لديك مشروع؟</h2>
          <p className="section-subtitle">
            لا تتردد في التواصل معي لمناقشة فكرتك وتحويلها إلى واقع
          </p>
        </div>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                placeholder="الاسم"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>

            <textarea
              rows="5"
              placeholder="رسالتك"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              required
            ></textarea>

            <button type="submit" className="btn btn-primary submit-btn">
              ✈️ إرسال الرسالة
            </button>

            {submitted && (
              <p className="success-msg">✅ تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.</p>
            )}
          </form>

          <div className="contact-info">
            <div className="info-item">
              <span dir="ltr">nermin.mohammed@example.com</span>
              <span className="info-icon">✉️</span>
            </div>
            <div className="info-item">
              <span dir="ltr">+20 100 123 4567</span>
              <span className="info-icon">📞</span>
            </div>
            <div className="info-item">
              <span>القاهرة - مصر</span>
              <span className="info-icon">📍</span>
            </div>
            <div className="info-item">
              <span dir="ltr">github.com/nermin37546-coder</span>
              <span className="info-icon">🐙</span>
            </div>
            <div className="info-item">
              <span dir="ltr">linkedin.com/in/nermin-mohammed</span>
              <span className="info-icon">💼</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}