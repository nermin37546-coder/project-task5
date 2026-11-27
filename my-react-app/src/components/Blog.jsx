import React from "react";
import { blogPosts } from "../data/portfolioData";

export default function Blog() {
  return (
    <section id="blog" className="section">
      <div className="container">
        <div className="section-header-center">
          <span className="section-tag">✍️ أحدث المقالات</span>
          <h2 className="section-title">أحدث المقالات</h2>
          <p className="section-subtitle">مقالات ومواضيع تقنية أشاركها معكم</p>
        </div>

        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article className="blog-card" key={post.id}>
              <div className="blog-thumb">
                <span
                  className="blog-badge"
                  style={{ color: post.color }}
                  dir="ltr"
                >
                  {post.badge}
                </span>
              </div>
              <div className="blog-content">
                <h3>{post.title}</h3>
                <span className="blog-date">📅 {post.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}