import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // JSON Server URL
});

export default API;
