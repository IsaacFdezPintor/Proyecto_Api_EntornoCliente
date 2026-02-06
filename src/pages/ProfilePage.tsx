import { useAuth } from "../auth/authContext";
import { Navigate } from "react-router-dom";

export default function ProfilePage() {
    const { user, isAuthenticated, logout } = useAuth();

    // Si alguien intenta entrar aquí sin estar logueado, lo mandamos al login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <section className="card">
            <h1>Mi Perfil</h1>
            <p className="muted">Información de la cuenta de administrador</p>

            {user && (
                <div className="profile-details">
                    <div className="profile-info">
                        <p><strong>Nombre de usuario:</strong> {user.name}</p>
                        <p><strong>Correo electrónico:</strong> {user.email}</p>
                    </div>
                    
                    <hr />
                    
                    <button 
                        className="nav-btn logout" 
                        onClick={logout}
                        style={{ marginTop: '1rem', width: '100%' }}
                    >
                        Cerrar Sesión Segura
                    </button>
                </div>
            )}
        </section>
    );
}