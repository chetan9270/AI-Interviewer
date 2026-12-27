import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:6000/api",
  withCredentials: true,
});

export const startInterview = async (data) => {
  const response = await api.post("/interview/start", data);
  return response.data;
};

export const getInterview = async (id) => {
  const response = await api.get(`/interview/${id}`);
  return response.data;
};

export const submitAnswer = async (data) => {
  const response = await api.post("/interview/answer", data);
  return response.data;
};