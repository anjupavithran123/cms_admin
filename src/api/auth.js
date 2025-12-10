/*  api/auth.js    */

import axios from "axios";

const API = `${import.meta.env.VITE_BACKEND_URL}/api/auth`;

export const loginAdmin = async (email, password) => {
  return await axios.post(`${API}/login`, { email, password });
};
