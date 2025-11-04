import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://recotest.pythonanywhere.com/',
});

export default apiClient;
