import axios from "axios";

//https://api.themoviedb.org/3/movie/now_playing?api_key=3d7f60fa0b5d478c9efa7244f2c0e4b0&language=pt-BR

// Base da URL: https://api.themoviedb.org/3/
//URL DA API: /movie/now_playing?api_key=3d7f60fa0b5d478c9efa7244f2c0e4b0&language=pt-BR

const api = axios.create({
  baseURL: " https://api.themoviedb.org/3/",
});

export default api;
