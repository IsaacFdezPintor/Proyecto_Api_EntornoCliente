import axios, { isAxiosError } from "axios";
import type { AuthSession } from "../types/Auth";

// Asegúrate de que en tu archivo .env VITE_API_BASE_URL sea http://localhost:3000
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export const AuthService = {
    // CAMBIADO: Quitamos el /auth/ para que coincida con app.post("/login"...)
    login(email: string, password: string) {
        return axios
            .post<AuthSession>(`${API_BASE_URL}/login`, { email, password })
            .then((r) => r.data);
    },

    // Mantenemos /auth/me porque en server.js lo dejamos así
    me(token: string) {
        return axios
            .get(`${API_BASE_URL}/auth/me`, { 
                headers: { Authorization: `Bearer ${token}` } 
            })
            .then((r) => r.data);
    },

    // Mantenemos /auth/register porque en server.js lo dejamos así
    register(email: string, password: string, name: string) {
        return axios
            .post(`${API_BASE_URL}/auth/register`, { email, password, name })
            .then((r) => r.data);
    },

    isAuthError: isAxiosError
};