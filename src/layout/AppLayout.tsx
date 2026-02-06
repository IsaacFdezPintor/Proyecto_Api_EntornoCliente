import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/authContext";

export default function AppLayout() {
    const { isAuthenticated, user, logout } = useAuth();
    
    return (
        <div>
            <header className="navbar">
                <div className="navbar-inner">
                    {/* Cambiamos el nombre de la aplicación */}
                    <span className="brand">📸 Studio Manager</span>
                    
                    <nav className="navlinks">
                        {/* Cambiamos /tasks por /sessions */}
                        { isAuthenticated && user && <NavLink to="/sessions">Sesiones</NavLink> }
                        
                        <NavLink to="/about">Acerca de</NavLink>
                        
                        { isAuthenticated && user && <NavLink to="/profile">Mi Perfil</NavLink> }
                        
                        { !isAuthenticated && <NavLink to="/login">Entrar</NavLink> }
                        { !isAuthenticated && <NavLink to="/register">Registro</NavLink> }
                        
                        { isAuthenticated && user && (
                            <>
                                <div className="nav-username">
                                    <span className="username-message">Hola, </span>
                                    <span className="username-name">{user.name}</span>
                                </div>
                                <button className="nav-btn logout" onClick={logout}>Cerrar Sesión</button>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main className="page">
                {/* Aquí es donde se renderizarán las páginas (Login, SessionsPage, etc.) */}
                <Outlet />
            </main>
        </div>
    );
}