import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const DesignationAPI = {
    getAll: () => API.get(`/designation/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/designation/${id}`),
    create: (data: any) => API.post("/designation/create", data),
    update: (id: number, data: any) => API.put(`/designation/update/${id}`, data),
    delete: (id: number) => API.delete(`/designation/${id}`),
    updateStatus: (id: number, data: any) => API.patch(`/designation/${id}/status`, data),
};