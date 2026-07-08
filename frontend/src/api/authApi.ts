import axios from "axios";
import { BASE_URL } from "../constants";
import API from "./api";
import { tokenService } from "../services/tokenService";

export const AuthAPI = {
    getAll: () => API.get(`${BASE_URL}/employees/list`),
    refreshToken: () => axios.post(`${BASE_URL}/auth/refreshToken`, { token: tokenService.getLocalRefreshToken() }),
    signin: (credentials: { employee_code: string; password: string }) => axios.post(`${BASE_URL}/auth/signin`, credentials),
};
//export const loginAPI = (data: { employee_code: string; password: string; }) => { return API.post(`${BASE_URL}/auth/signin`, data); };
