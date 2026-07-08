import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const BranchAPI = {
    getAll: () => API.get(`/branch/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/branch/${id}`),
    create: (data: any) => API.post("/branch/create", data),
    update: (id: number, data: any) => API.put(`/branch/update/${id}`, data),
    delete: (id: number) => API.delete(`/branch/${id}`),
    toggle: (id: number) => API.patch(`/branch/${id}/toggle`),
    updateStatus: (id: number, data: any) => API.patch(`/branch/${id}/status`, data),
};