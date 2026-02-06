import { useEffect, useState } from "react";
import SessionForm from "../components/sessionFormProps"; // Antes TaskForm
import SessionList from "../components/SessionList"; // Antes TaskList
import { sessionService } from "../services/sessionService"; // Antes taskService
import type { Session } from "../types/Session";

export default function SessionsPage() {
  const [error, setError] = useState<string | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [peticionEnProgreso, setPeticionEnProgreso] = useState<boolean>(false);
  const [sesionSeleccionada, setSesionSeleccionada] = useState<Session | null>(null);

  // --- ACCIONES ---

  function borrarSession(sesionObjetivo: Session): void {
    if (!window.confirm(`¿Borrar sesión de ${sesionObjetivo.clientName}?`)) return;
    
    setPeticionEnProgreso(true);
    sessionService.delete(sesionObjetivo.id).then(() => {
      setSessions((prev) => prev.filter((s) => s.id !== sesionObjetivo.id));
      setPeticionEnProgreso(false);
    }).catch(() => setError("Error al borrar"));
  }

  function cancelarEdicion(): void {
    setSesionSeleccionada(null);
  }

  function editarSession(sesionActualizada: Session): void {
    setPeticionEnProgreso(true);
    sessionService.update(sesionActualizada).then(() => {
      setSessions((prev) => prev.map((s) => (s.id === sesionActualizada.id ? sesionActualizada : s)));
      setPeticionEnProgreso(false);
      cancelarEdicion();
    }).catch(() => setError("Error al actualizar"));
  }

  function anadirSession(nombreCliente: string): void {
    setPeticionEnProgreso(true);
    // Nota: El servicio debe estar preparado para crear el objeto sesión completo
    sessionService.create(nombreCliente).then((nuevaSesion) => {
      setSessions((prev) => [...prev, nuevaSesion]);
      setPeticionEnProgreso(false);
    }).catch(() => setError("Error al crear sesión"));
  }

  // --- CARGA INICIAL ---
  useEffect(() => {
    sessionService
      .getAll()
      .then((data) => setSessions(data))
      .catch((err) => {
        const msg = err.response?.data?.message || err.message;
        setError("Error al cargar sesiones: " + msg);
      })
      .finally(() => setCargando(false));
  }, []);

  return (
    <section className="card">
      <h1>Gestión de Sesiones</h1>

      <p className="muted">
        Haz clic en el nombre del cliente para ver los detalles de la reserva.
      </p>

      {!error && (
        <>
          <SessionList
            sessions={sessions}
            cargando={cargando}
            peticionEnProgreso={peticionEnProgreso}
            borrarSession={borrarSession}
            setSesionSeleccionada={setSesionSeleccionada}
          /> 

          <SessionForm
            key={sesionSeleccionada?.id ?? "nuevo"}
            anadirSession={anadirSession}
            peticionEnProgreso={peticionEnProgreso}
            sesionSeleccionada={sesionSeleccionada}
            editarSession={editarSession}
            cancelarEdicion={cancelarEdicion}
          />
        </>
      )}
      
      {error && <div className="toast error">{error}</div>}
    </section>
  );
}