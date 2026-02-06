import { useState, useEffect } from "react";
import type { Session } from "../types/Session"; // Asegúrate de que este tipo exista

type SessionFormProps = {
    anadirSession : (nombre: string) => (void);
    editarSession : (sesion: Session) => (void);
    cancelarEdicion: () => (void);
    peticionEnProgreso: boolean;
    sesionSeleccionada: Session | null
}

function SessionForm({anadirSession, peticionEnProgreso, sesionSeleccionada, editarSession, cancelarEdicion} : SessionFormProps ) {
    // Sincronizamos el estado cuando cambia la sesión seleccionada
    const [clientName, setClientName] = useState(sesionSeleccionada?.clientName ?? "");

    useEffect(() => {
        setClientName(sesionSeleccionada?.clientName ?? "");
    }, [sesionSeleccionada]);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (clientName.trim().length > 0) {
            if (sesionSeleccionada != null) {
                const nuevaSesion : Session = {...sesionSeleccionada, clientName: clientName}
                editarSession(nuevaSesion)
            } else {
                anadirSession(clientName.trim())
                setClientName("")
            }
        }
    }

    return <>
    <h2>{sesionSeleccionada ? `Editar sesión: ${sesionSeleccionada.clientName}` : "Nueva Sesión Fotográfica"}</h2>
    <form onSubmit={handleSubmit}>
        <input 
            type="text" 
            placeholder="Nombre del cliente" 
            value={clientName} 
            onChange={(e) => setClientName(e.target.value)} 
        />
        <button type="submit" disabled={peticionEnProgreso}>
            { sesionSeleccionada ? "Guardar Cambios" : "Crear Sesión"}
        </button>
        { sesionSeleccionada && (
            <button className="cancel" disabled={peticionEnProgreso} onClick={cancelarEdicion}>
                Cancelar
            </button>
        )}
    </form>
    </>;
}

export default SessionForm;