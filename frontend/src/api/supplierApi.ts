import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const SupplierAPI = {
    getAll: () => API.get(`/supplier/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/supplier/${id}`),
    create: (data: any) => API.post("/supplier/create", data),
    update: (id: number, data: any) => API.put(`/supplier/update/${id}`, data),
    delete: (id: number) => API.delete(`/supplier/${id}`),
    updateStatus: (id: number, data: any) => API.patch(`/supplier/${id}/status`, data),
};