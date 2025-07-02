import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL, // set in .env
  withCredentials: true, // sends cookies with every request
});

export default axiosInstance;
