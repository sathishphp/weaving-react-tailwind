import { LIMIT, PAGE } from "../constants";
import API from "./api";

export const MachineAPI = {
    getAll: () => API.get(`/machine/list?page=${PAGE}&limit=${LIMIT}`),
    getOne: (id: number) => API.get(`/machine/${id}`),
    create: (data: any) => API.post("/machine/create", data),
    update: (id: number, data: any) => API.put(`/machine/update/${id}`, data),
    delete: (id: number) => API.delete(`/machine/${id}`),
    updateStatus: (id: number, data: any) => API.patch(`/machine/${id}/status`, data),
};