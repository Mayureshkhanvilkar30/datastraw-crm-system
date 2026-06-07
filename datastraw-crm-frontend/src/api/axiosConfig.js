import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Yeh tumhare backend server ka address hai
});

export default api;