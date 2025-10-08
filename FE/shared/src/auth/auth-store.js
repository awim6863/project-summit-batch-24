import { jwtDecode } from "jwt-decode";
import axios from 'axios';

class AuthStore {

  constructor() {
    this.token = localStorage.getItem("token") || null;
    this.user = this.token ? jwtDecode(this.token) : null;
    this.subscribers = [];
    this.api = axios.create({baseURL: "http://localhost:3000"});

    // Add interceptor
    this.api.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  setToken(token) {
    if (token) {
      localStorage.setItem("token", token);
      this.token = token;
      this.user = jwtDecode(token);

    } else {
      localStorage.removeItem("token");
      this.token = null;
      this.user = null;
    }
    this.notify();
  }

  getToken() {
    return this.token;
  }

  getUser() {
    return this.user;
  }

  subscribe(cb) {
    this.subscribers.push(cb);
    return () => {
      this.subscribers = this.subscribers.filter((fn) => fn !== cb);
    };
  }

  notify() {
    this.subscribers.forEach((cb) => cb(this.token, this.user));
  }

  getApiClient(){
    return this.api;
  }
}

const authStore = new AuthStore();
export default authStore;
