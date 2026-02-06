import { useState } from "react";
import { useAuth } from "../auth/authContext";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginPage() {
    const { isAuthenticated, login } = useAuth();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    // Redirigimos a /sessions si ya está logueado
    if (isAuthenticated) {
      return <Navigate to="/sessions" replace />
    }

    async function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      setError(null);
      setLoading(true);

      try {
        // LLAMADA DIRECTA AL BACKEND
        // Usamos la URL completa para que el navegador sepa que debe ir al puerto 3000
        const response = await axios.post("http://localhost:3000/auth/login", {
          email: email.trim(),
          password: password
        });

        // El servidor devuelve { token, user }
        const data = response.data;
        
        // Ejecutamos la función login del contexto para guardar el token
        login(data);
        
        // Redirigimos al panel de sesiones
        navigate("/sessions", { replace: true });
        
      } catch (err: any) {
        console.error("Error en login:", err);
        // Si el servidor nos da un mensaje de error, lo mostramos
        const message = err.response?.data?.message || "Email o contraseña incorrectos";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    return (
      <section className="card">
        <h1>Entrar al Panel</h1>
        <p className="muted">Gestión de Sesiones Fotográficas</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row login-row">
            <input
              type="email"
              placeholder="Tu email (ej: admin@gmail.com)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />

            <input
              type="password"
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Verificando..." : "Entrar"}
            </button>
          </div>
        </form>
        
        {error && (
          <div className="toast error" style={{ marginTop: '1rem', color: 'red', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem' }}>
          ¿No tienes cuenta? <a href="/register">Regístrate aquí</a>
        </p>
      </section>
    );
}