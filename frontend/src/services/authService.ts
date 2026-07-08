// src/services/authService.ts
import { AuthAPI } from "../api/authApi";
import toast from "react-hot-toast";

export const loginUser = async (form: {
    employee_code: string;
    password: string;
}) => {
    try {
        const res = await AuthAPI.signin(form);

        const { accessToken, refreshToken, employee } = res.data;

        // ✅ Save tokens
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("refreshToken", refreshToken);

        // Optional: Save employee
        //localStorage.setItem("employee", JSON.stringify(employee));

        toast.success("Login successful");

        return employee;
    } catch (error: any) {
        const message =
            error.response?.data?.message || "Login failed";

        toast.error(message);
        return null;
    }
};