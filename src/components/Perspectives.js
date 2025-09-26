import React from "react";
import "./styles/Perspectives.css";
import blogImg from "../assets/images/blog.jpg"; // replace with your image

const posts = [
  {
    title: "Top Cloud Security Practices for SaaS Products",
    desc: "A quick guide to keeping your app secure and compliant. A quick guide to keeping your app secure and compliant.",
    link: "#",
  },
  {
    title: "Top Cloud Security Practices for SaaS Products",
    desc: "A quick guide to keeping your app secure and compliant. A quick guide to keeping your app secure and compliant.",
    link: "#",
  },
  {
    title: "Top Cloud Security Practices for SaaS Products",
    desc: "A quick guide to keeping your app secure and compliant. A quick guide to keeping your app secure and compliant.",
    link: "#",
  },
];

const Perspectives = () => {
  return (
    <section className="perspectives">
      <div className="container">
        <h2 className="perspectives-title">
          Tech <span>Perspectives</span>
        </h2>
        <p className="perspectives-subtitle">
          Stay updated with the latest in technology, product development,
          design trends, and digital transformation — all from the minds behind
          Techfyrox.
        </p>

        <div className="posts-grid">
          {posts.map((post, index) => (
            <div key={index} className="post-card">
              <div className="post-image">
                <img src={blogImg} alt={post.title} />
                <span className="badge">New Release</span>
              </div>
              <h3>{post.title}</h3>
              <p>{post.desc}</p>
              <a href={post.link} className="read-more">
                Continue Reading &gt;
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Perspectives;
