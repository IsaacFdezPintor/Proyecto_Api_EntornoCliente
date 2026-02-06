import { useState } from "react";
import { useAuth } from "../auth/authContext";
import { Link, Navigate } from "react-router-dom";
import { AuthService } from "../services/authService";

interface DatosRegistro {
  email: string,
  password: string,
  name: string
}

export default function RegisterPage() {
    const { isAuthenticated } = useAuth();
    const [datosRegistro, setDatosRegistro] = useState<DatosRegistro>({email: "", password: "", name: ""})
    const [loading, setLoading] = useState<boolean>(false);
    const [mensaje, setMensaje] = useState<{texto: string, tipo: string} | null>(null);

    // Redirigimos a /sessions si ya está dentro
    if (isAuthenticated) {
      return <Navigate to="/sessions" replace />
    }

    async function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      setMensaje(null);
      setLoading(true);

      try {
        const {email, name, password} = datosRegistro;
        // AuthService.register enviará los datos a tu server.js
        await AuthService.register(email.trim(), password, name.trim());
        setMensaje({texto: "Registro completado con éxito", tipo: "success"});
      } catch (error) {
        if (AuthService.isAuthError(error)) {
          setMensaje({texto: "Error: " + error.response?.data.message, tipo: "error"});
        } else {
          setMensaje({texto: "Error de conexión con el servidor", tipo: "error"});
        }
      } finally {
        setLoading(false);
      }
    }

    return (
      <section className="card">
        <h1>Crear Cuenta</h1>
        { mensaje && mensaje.tipo === "success" ? (
          <div className="success-message">
            <p>¡Bienvenido al panel de Studio Manager!</p>
            <p>Ya puedes <Link to="/login" className="link-text">iniciar sesión aquí</Link>.</p>
          </div>
        ) : (
          <>
            <p className="muted">Únete para gestionar tus sesiones fotográficas</p>
            <form onSubmit={handleSubmit}>
              <div className="form-row login-row">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  value={datosRegistro.name}
                  onChange={(e) => setDatosRegistro({...datosRegistro, name: e.target.value})}
                  required
                />

                <input
                  type="email" // Validación de email nativa
                  placeholder="Correo electrónico"
                  value={datosRegistro.email}
                  onChange={(e) => setDatosRegistro({...datosRegistro, email: e.target.value})}
                  required
                />

                <input
                  type="password" // Ocultar contraseña
                  placeholder="Contraseña"
                  value={datosRegistro.password}
                  onChange={(e) => setDatosRegistro({...datosRegistro, password: e.target.value})}
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? "Creando cuenta..." : "Registrarme"}
                </button>
              </div>
            </form>
            {mensaje && <div className={`toast ${mensaje.tipo}`}>{mensaje.texto}</div>}
          </>
        )}
      </section>
    );
}