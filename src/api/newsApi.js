import axios from "axios";


const API_KEY =   process.env.REACT_APP_API_KEY;  /*import.meta.env.VITE_NEWS_API_KEY*/;
const BASE_URL = "https://newsapi.org/v2/top-headlines";


export const fetchNews = async ({ category = "general", query = "" }) => {
  const params = {
    // country: "in",
    category,
    apikey: API_KEY,
    pageSize:23,
  };
  if (query) params.q = query;

  try {
    const response = await axios.get(BASE_URL, { params });
    console.log('News API response:', response.data);
    return response.data.articles;
  } catch (error) {
    console.error(error); 
    throw error;
  }
};
