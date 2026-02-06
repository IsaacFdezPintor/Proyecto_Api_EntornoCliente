import axios from "axios";
import { authStorage } from "../auth/authStorage";
import type { AuthSession } from "../types/Auth";

// 1. Añadimos un fallback por si el .env no carga
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000";

export const http = axios.create({ baseURL: API_BASE_URL });

http.interceptors.request.use((config) => {
    const session: AuthSession | null = authStorage.get();
    if (session?.token) {
        // 2. Mejora de compatibilidad con tipos de Axios
        config.headers.set('Authorization', `Bearer ${session.token}`);
    }
    return config;
});

http.interceptors.response.use(
    (response) => response, 
    (error) => {
        // 3. Verificamos que error.response exista antes de leer el status
        if (error.response?.status === 401) {
            authStorage.clear();
            // Solo redirigir si no estamos ya en el login para evitar bucles
            if (!window.location.pathname.includes("/login")) {
                window.location.assign("/login");
            }
        }
        return Promise.reject(error);
    }
);