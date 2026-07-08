import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const CompanyAPI = {
    getAll: () => API.get(`/company/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/company/${id}`),
    create: (data: any) => API.post("/company/create", data),
    update: (id: number, data: any) => API.put(`/company/update/${id}`, data),
    delete: (id: number) => API.delete(`/company/${id}`),
    toggle: (id: number) => API.patch(`/company/${id}/toggle`),
    updateStatus: (id: number, data: any) => API.patch(`/company/${id}/status`, data),
};