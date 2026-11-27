import React from "react";
import { skills, stats } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="skills-box">
          {skills.map((skill, index) => (
            <div className="skill-item" key={index}>
              <div className="skill-header" dir="ltr">
                <span className="skill-percent">{skill.level}%</span>
                <span className="skill-name">{skill.name}</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="about-info">
          <span className="section-tag">👤 عني</span>
          <h2 className="section-title">نبذة مختصرة</h2>
          <p className="about-desc">
            مطورة واجهات ويب وطالبة نظم معلومات الأعمال، أمتلك خبرة في تطوير
            تطبيقات حديثة وسريعة الاستجابة باستخدام React و JavaScript و Bootstrap，
            وأركز دائماً على جودة الكود وبساطة التصميم.
          </p>

          <div className="stats-grid">
            {stats.map((item, idx) => (
              <div className="stat-card" key={idx}>
                <span className="stat-number" dir="ltr">{item.number}</span>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}