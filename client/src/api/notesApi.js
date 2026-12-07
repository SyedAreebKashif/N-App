import axios from "axios";

const rawBaseUrl =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:3000" : "");

const api = axios.create({
  baseURL: rawBaseUrl.replace(/\/$/, ""),
  headers: {
    "Content-Type": "application/json",
  },
});

export const getNotes = () => api.get("/api/notes/get");
export const createNote = (payload) => api.post("/api/notes/create", payload);
export const updateNote = (id, payload) =>
  api.patch(`/api/notes/update/${id}`, payload);
export const deleteNote = (id) => api.delete(`/api/notes/delete/${id}`);
