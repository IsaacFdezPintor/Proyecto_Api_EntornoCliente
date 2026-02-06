import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="home-container" style={{ textAlign: 'center', padding: '3rem' }}>
      <h1>📸 PhotoManager Pro</h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
        La plataforma definitiva para gestionar tus sesiones fotográficas, clientes y entregas.
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Link to="/login" className="btn-primary" style={{ padding: '0.8rem 1.5rem', background: '#007bff', color: 'white', borderRadius: '5px', textDecoration: 'none' }}>
          Iniciar Sesión
        </Link>
        <Link to="/register" style={{ padding: '0.8rem 1.5rem', border: '1px solid #007bff', color: '#007bff', borderRadius: '5px', textDecoration: 'none' }}>
          Crear Cuenta
        </Link>
      </div>

      <section style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem' }}>
        <div>
          <h3>🚀 Rápido</h3>
          <p>Gestiona tus citas en segundos.</p>
        </div>
        <div>
          <h3>🔒 Seguro</h3>
          <p>Tus datos protegidos con JWT.</p>
        </div>
        <div>
          <h3>📊 Organizado</h3>
          <p>Todo el historial en un solo lugar.</p>
        </div>
      </section>
    </div>
  );
}