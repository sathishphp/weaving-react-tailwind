import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const DepartmentAPI = {
    getAll: () => API.get(`/department/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/department/${id}`),
    create: (data: any) => API.post("/department/create", data),
    update: (id: number, data: any) => API.put(`/department/update/${id}`, data),
    delete: (id: number) => API.delete(`/department/${id}`),
    updateStatus: (id: number, data: any) => API.patch(`/department/${id}/status`, data),
};