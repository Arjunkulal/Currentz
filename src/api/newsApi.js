import axios from "axios";

// const API_KEY = ""; // <-- PUT your NewsAPI.org key here
// const BASE_URL = "https://newsapi.org/v2/top-headlines";


// export const fetchNews = async ({ category = "general", query = "" }) => {
//   const params = {
//     country: "in",
//     category,
//     apiKey: API_KEY,
//     pageSize: 20,
//   };
//   if (query) params.q = query;

//   try {
//     const response = await axios.get(BASE_URL, { params });
//     console.log('News API response:', response.data);
//     return response.data.articles;
//   } catch (error) {
//     console.error(error);  // Debug errors here
//     throw error;
//   }
// };

// import axios from "axios";

// const API_KEY = "pub_e03fb21bbcca443c84bdabde27427149"; // Replace with your NewsData.io key
// const BASE_URL = "https://newsdata.io/api/1/news";

// export const fetchNews = async ({ category = "", query = "" }) => {
//   const params = {
//     apikey: API_KEY,
//     country: "in",
//     language: "en",
//     page: 1,
//   };

//   if (category) params.category = category;
//   if (query) params.q = query;

//   try {
//     const response = await axios.get(BASE_URL, { params });
//     console.log("NewsData.io response:", response.data);
//     return response.data.results || [];
//   } catch (error) {
//     console.error("NewsData.io fetch error:", error.response?.data || error.message);
//     throw error;
//   }
// };


// import axios from "axios";

// const API_KEY = "pub_e03fb21bbcca443c84bdabde27427149"; // Replace with your API key
// const BASE_URL = "https://newsdata.io/api/1/news";

// export const fetchNews = async ({ category = "", query = "", page = 1 }) => {
//   const params = {
//     apikey: API_KEY,
//     country: "in",
//     language: "en",
//     category,
//     q: query,
//     page
//   };

//   try {
//     const response = await axios.get(BASE_URL, { params });
//     console.log("NewsData.io response:", response.data);
//     return {
//       articles: response.data.results || [],
//       nextPage: response.data.nextPage || null,
//     };
//   } catch (error) {
//     console.error("NewsData.io fetch error:", error.response?.data || error.message);
//     throw error;
//   }
// };
const API_KEY = import.meta.env.VITE_NEWS_API_KEY;


export const fetchNews = async ({ category = "", query = "", page = 1 }) => {
  const params = {
    apikey: import.meta.env.VITE_NEWS_API_KEY,
    country: "in",
    language: "en",
    category,
    q: query,
    page,
  };

  try {
  const response = await axios.get('/api/1/news', { params });
  const articles = response.data.results || [];
  console.log("Fetched articles:", articles.length);
  return articles;
} catch (error) {
  throw error;
}

};
