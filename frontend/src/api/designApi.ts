import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const DesignAPI = {
    getAll: () => API.get(`/design/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/design/${id}`),
    create: (data: any) => API.post("/design/create", data),
    update: (id: number, data: any) => API.put(`/design/update/${id}`, data),
    delete: (id: number) => API.delete(`/design/${id}`),
    updateStatus: (id: number, data: any) => API.patch(`/design/${id}/status`, data),
};