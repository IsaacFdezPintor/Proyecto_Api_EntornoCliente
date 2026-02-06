import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { sessionService } from "../services/sessionService"; // Cambiado de taskService
import type { Session } from "../types/Session"; // Cambiado de Task

export default function SessionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [cargando, setCargando] = useState<boolean>(true);
  const [sesion, setSesion] = useState<Session | undefined | null>(undefined);

  useEffect(() => {
    if (id) {
      // Llamamos al servicio de sesiones
      sessionService.get(parseInt(id))
        .then((data) => setSesion(data))
        .catch(() => setSesion(null))
        .finally(() => setCargando(false));
    }
  }, [id]);

  if (!id) return <p>No se ha proporcionado una ID válida.</p>;
  
  if (sesion === null) return <p>La sesión no existe o no tienes permiso para verla.</p>;

  return (
    <section className="task-hero"> {/* Mantenemos las clases CSS para no romper el diseño */}
      <div className="task-hero-top">
        <Link className="link" to="/sessions">← Volver a la lista</Link>
        {!cargando && sesion && (
          <span className={sesion.status === "Confirmada" ? "badge badge-ok" : "badge badge-pending"}>
            {sesion.status.toUpperCase()}
          </span>
        )}
      </div>

      {!cargando && sesion && (
        <>
          <h1 className="task-hero-title">{sesion.clientName}</h1>
          <div className="session-details-grid">
            <p><strong>Tipo de evento:</strong> {sesion.type}</p>
            <p><strong>Fecha:</strong> {sesion.date}</p>
            <p><strong>Presupuesto:</strong> {sesion.price}€</p>
            <p className="muted">ID de Registro: {sesion.id}</p>
          </div>
        </>
      )}

      {cargando && <p>Cargando detalles de la sesión...</p>}

      <div className="task-hero-actions">
        <Link className="btn" to="/sessions">Ver todas las sesiones</Link>
      </div>
    </section>
  );
}