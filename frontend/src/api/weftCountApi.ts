import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const WeftCountAPI = {
    getAll: () => API.get(`/weft-count/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/weft-count/${id}`),
    create: (data: any) => API.post("/weft-count/create", data),
    update: (id: number, data: any) => API.put(`/weft-count/update/${id}`, data),
    delete: (id: number) => API.delete(`/weft-count/${id}`),
    updateStatus: (id: number, data: any) => API.patch(`/weft-count/${id}/status`, data),
};