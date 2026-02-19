import axios from "axios";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com/";

export const fetchMovies = async (searchTerm) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        s: searchTerm,     // search query
        apikey: API_KEY,
        type: "movie"      // optional, to fetch only movies
      }
    });
    // OMDb returns data.Search array
    return response.data.Search || [];
  } catch (error) {
    console.error("OMDb fetch error:", error);
    return [];
  }
};
