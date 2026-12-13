
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const checkBackend = () => API.get("/health");

export const predictTraffic = (trafficData) =>
  API.post("/predict", trafficData);

export default API;