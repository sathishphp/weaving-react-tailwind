import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const MachineBrandAPI = {
    getAll: () => API.get(`/machine-brand/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/machine-brand/${id}`),
    create: (data: any) => API.post("/machine-brand/create", data),
    update: (id: number, data: any) => API.put(`/machine-brand/update/${id}`, data),
    delete: (id: number) => API.delete(`/machine-brand/${id}`),
    toggle: (id: number) => API.patch(`/machine-brand/${id}/toggle`),
    updateStatus: (id: number, data: any) => API.patch(`/machine-brand/${id}/status`, data),
};