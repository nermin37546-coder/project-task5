import React, { useState } from "react";
import { projects } from "../data/portfolioData";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("الكل");
  const categories = ["الكل", "ويب", "تطبيق", "أخرى"];

  const filteredProjects =
    activeFilter === "الكل"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header-center">
          <span className="section-tag">💼 مشاريعي</span>
          <h2 className="section-title">أبرز المشاريع</h2>
          <p className="section-subtitle">
            مجموعة من المشاريع والتطبيقات التي قمت بتنفيذها وتطويرها
          </p>

          <div className="filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? "active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div
                className="project-banner"
                style={{ background: project.gradient }}
              >
                <span className="project-icon">{project.icon}</span>
              </div>

              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-links">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-demo"
                  >
                    👁️ معاينة
                  </a>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-code"
                  >
                    💻 الكود
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}