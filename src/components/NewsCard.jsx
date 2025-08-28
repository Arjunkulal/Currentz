import React from "react";
import "./NewsCard.css";

function NewsCard({ article }) {
  if (!article) return null;

  const { title, description, url, urlToImage, source } = article;

  return (
    <div className="news-card">
      <img
        src={urlToImage || "/placeholder.jpg"}
        alt={title}
        className="news-card-img"
        loading="lazy"
      />
      <div className="news-card-content">
        <h2 className="news-card-title">{title}</h2>
        <p className="news-card-desc">{description}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="read-more">
          Read More
        </a>
        <div className="news-card-source">{source?.name}</div>
      </div>
    </div>
  );
}

export default NewsCard;
