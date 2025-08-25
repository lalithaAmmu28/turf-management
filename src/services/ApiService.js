// src/services/ApiService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5000"; // JSON Server base URL

const ApiService = {
  get: (url) => axios.get(`${API_BASE_URL}${url}`),
  post: (url, data) => axios.post(`${API_BASE_URL}${url}`, data),
  put: (url, data) => axios.put(`${API_BASE_URL}${url}`, data),
  delete: (url) => axios.delete(`${API_BASE_URL}${url}`),
};

export default ApiService;
