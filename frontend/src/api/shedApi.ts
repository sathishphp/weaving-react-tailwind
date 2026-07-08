import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const ShedAPI = {
    getAll: () => API.get(`/shed/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/shed/${id}`),
    create: (data: any) => API.post("/shed/create", data),
    update: (id: number, data: any) => API.put(`/shed/update/${id}`, data),
    delete: (id: number) => API.delete(`/shed/${id}`),
    toggle: (id: number) => API.patch(`/shed/${id}/toggle`),
    updateStatus: (id: number, data: any) => API.patch(`/shed/${id}/status`, data),
};