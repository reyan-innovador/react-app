import axios from "axios";
import { getItem } from "../Storage/Index";
// export const baseURL = "https://api.ischoolforme.innovadorhub.com/api";
// export const baseURL = "http://192.168.18.12:5013/api";
export const baseURL = "https://easyfee.osquare.solutions/api";

const Axios = axios.create({
  baseURL: baseURL,
});

Axios.interceptors.request.use(
  async (config) => {
    try {
      const { token } = getItem("token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        config.headers.Accept = `application/json`;
      }
    } catch (error) {
      console.log(error);
    }
    return config;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("LOGOUT");
    }
    return Promise.reject(error);
  }
);

Axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("LOGOUT");
    }
    return Promise.reject(error);
  }
);

export { Axios };

export const contentUrl = "http://ischoolforme-backend.i-school.live/api";
