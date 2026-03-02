import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({ // this will create an axios api caller which can be used to call different http requests
  baseURL: `${BASE_URL}/api`, // This matches your backend port
});

// This automatically attaches the JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token'); // we store the jwt token in localstorage so it is taken from there
  if (token) { // if the token is valid then create in the header add Authorization fiedl with 'Bearer ${token}' as value
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export { BASE_URL };
export default api; // return the created object for axios so that this can be used to make all the calls instead of importing axios in every page