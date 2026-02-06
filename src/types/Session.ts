export type SessionStatus = "Pendiente" | "Confirmada" | "Cancelada";

export type Session = {
    id: number;
    clientName: string;
    type: string;
    price: number;
    status: SessionStatus;
    date: string;
    userId: number; // Relación con el usuario que creó la sesión
}