import axios from "axios";

const api = axios.create({
    baseURL: "",
});

export const loadConfig = () => {
  return fetch("/env.json")
    .then((res) => res.json())
    .then((data) => {
      api.defaults.baseURL = data.BFF_BASE_URL;
      console.log("BFF base URL set to: ", data.BFF_BASE_URL);
    })
    .catch((error) => console.error("Failed to load config: ", error));
};

export default api;