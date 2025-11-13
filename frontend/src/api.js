import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((req) => {
  const user = localStorage.getItem("user");

  if (user) {
    const parsedUser = JSON.parse(user);
    const token = parsedUser.token;

    // Decode token and check expiry
    const decoded = jwtDecode(token);
    if (decoded.exp * 1000 < Date.now()) {
      // Token expired — logout
      localStorage.removeItem("user");
      window.location.href = "/login";
      return req;
    }

    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;
