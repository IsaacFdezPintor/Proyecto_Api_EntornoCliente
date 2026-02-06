import { useNavigate } from "react-router-dom";
import type { Session } from "../types/Session"; // Asegúrate de cambiar el import

type SessionListProps = {
  sessions: Session[];
  cargando: boolean;
  peticionEnProgreso: boolean;
  borrarSession: (session : Session) => void;
  setSesionSeleccionada: (session : Session) => void;
};

function SessionList({ sessions, cargando, peticionEnProgreso, setSesionSeleccionada, borrarSession }: SessionListProps) {
  const navigate = useNavigate();

  function verDetalle(session: Session) : void {
    navigate(`/sessions/${session.id}`);
  }

  return (
    <>
      {cargando && <p className="loading">Cargando sesiones...</p>}
      {!cargando && (
        <ul className="session-list">
          {sessions && sessions.length > 0 ? (
            sessions.map((session) => (
              <li key={session.id} className={`session-item ${session.status.toLowerCase()}`}>
                <div className="session-info" onClick={() => verDetalle(session)}>
                  <span className="client-name"><strong>{session.clientName}</strong></span>
                  <span className="session-type">{session.type}</span>
                  <span className="session-price">{session.price}€</span>
                </div>

                <div className="session-actions">
                  <button
                    disabled={peticionEnProgreso}
                    className="edit"
                    onClick={() => setSesionSeleccionada(session)}
                    title="Editar"
                  >
                    ✏️
                  </button>
                  <button
                    disabled={peticionEnProgreso}
                    className="delete"
                    onClick={() => borrarSession(session)}
                    title="Borrar"
                  >
                    ❌
                  </button>
                </div>
              </li>
            ))
          ) : (
            <p>No hay sesiones programadas.</p>
          )}
        </ul>
      )}
    </>
  );
}

export default SessionList;