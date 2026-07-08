import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const StopcodeAPI = {
    getAll: () => API.get(`/stop-code/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/stop-code/${id}`),
    create: (data: any) => API.post("/stop-code/create", data),
    update: (id: number, data: any) => API.put(`/stop-code/update/${id}`, data),
    delete: (id: number) => API.delete(`/stop-code/${id}`),
    toggle: (id: number) => API.patch(`/stop-code/${id}/toggle`),
    updateStatus: (id: number, data: any) => API.patch(`/stop-code/${id}/status`, data),
};