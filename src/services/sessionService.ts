import type { Session } from '../types/Session';
import { http } from './http';

// Usamos la instancia 'http' que ya tiene la baseURL y el token configurados
const API_URL = "/sessions";

export const sessionService = {
    // Obtener una sesión por ID
    get(id: number): Promise<Session> {
        return http.get<Session>(`${API_URL}/${id}`).then(response => response.data);
    },

    // Obtener todas las sesiones del usuario logueado
    getAll(): Promise<Session[]> {
        return http.get<Session[]>(API_URL).then(response => response.data);
    },

    // Borrar una sesión
    delete(id: number): Promise<void> {
        return http.delete<void>(`${API_URL}/${id}`).then(() => {});
    },

    // Crear una sesión (ahora enviamos clientName y valores por defecto)
    create(clientName: string): Promise<Session> {
        return http.post<Session>(API_URL, {
            clientName: clientName,
            type: "Sesión General", // Valor por defecto
            price: 0,               // Valor por defecto
            status: "Pendiente",    // Valor por defecto
            date: new Date().toISOString().split('T')[0] // Fecha de hoy
        }).then(response => response.data);
    },

    // Actualizar una sesión (usamos PATCH para actualizaciones parciales)
    update(session: Session): Promise<Session> {
        return http.patch<Session>(`${API_URL}/${session.id}`, session)
            .then(response => response.data);
    }
};