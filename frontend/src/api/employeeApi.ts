import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const EmployeeAPI = {
    getAll: () => API.get(`/employee/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/employee/${id}`),
    getEmployeeDetails: (name: string) => API.get(`/employee/findEmployeeDetails/${name}`),
    create: (data: any) => API.post("/employee/create", data),
    update: (id: number, data: any) => API.put(`/employee/update/${id}`, data),
    delete: (id: number) => API.delete(`/employee/${id}`),
    updateStatus: (id: number, data: any) => API.patch(`/employee/${id}/status`, data),
};