import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
      <h1 style={{ fontSize: '5rem', color: '#ff4d4d', margin: 0 }}>404</h1>
      <h2 style={{ marginBottom: '1rem' }}>¡Ups! Cámara fuera de foco</h2>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        La página que buscas no existe o ha sido movida a otro carrete.
      </p>
      
      <button 
        onClick={() => navigate("/")}
        className="btn-primary"
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Volver al Inicio
      </button>
    </section>
  );
}