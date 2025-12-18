import axios from "axios";
import { api } from "../config";

export const signupUser = (data) => {
  return axios.post(`${api}/signup`, data);
};

export const loginUser = (data) => {
  return axios.post(`${api}/login`, data);
};
