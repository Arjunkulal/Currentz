import React, { useState, useEffect } from "react";
import { fetchNews } from "../api/newsApi";
import CategoryBar from "../components/CategoryBar";
import NewsCard from "../components/NewsCard";
import SearchBar from "../components/SearchBar";
import "./Home.css";

function Home() {
  const [category, setCategory] = useState("general");
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

//   useEffect(() => {
//     const getNews = async () => {
//       setLoading(true);
//       setError("");
//       try {
//         const articles = await fetchNews({ category, query: search });
//         setNews(articles);
//       } catch (err) {
//         setError("Failed to load news. Please try again.");
//       }
//       setLoading(false);
//     };
//     getNews();
//   }, [category, search]);

useEffect(() => {
  const getNews = async () => {
    console.log("Fetching news for category:", category, "search:", search); // <--- Add this
    setLoading(true);
    setError("");
    try {
      const articles = await fetchNews({ category, query: search });
      console.log("Articles fetched:", articles.length);
      setNews(articles);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load news. Please try again.");
    }
    setLoading(false);
  };
  getNews();
}, [category, search]);


  return (
    <div className="home">
      <CategoryBar activeCategory={category} setCategory={setCategory} />
      <SearchBar onSearch={setSearch} />
      {loading && <div className="loader">Loading...</div>}
      {error && <div className="error">{error}</div>}
      <div className="news-list">
        {news && news.length > 0
          ? news.map((article, idx) => <NewsCard key={idx} article={article} />)
          : !loading && <div>No news found.</div>
        }
      </div>
    </div>
  );
}

export default Home;
