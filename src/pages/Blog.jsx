import React from 'react';
import { Link } from 'react-router-dom';

export function Blog() {
  const articulos = [
    {
      id: 1,
      titulo: 'Secretos de pastelería: Cómo lograr un bizcocho esponjoso',
      resumen: 'Conoce las técnicas de batido y horneado que usamos en nuestro taller para lograr tortas húmedas y llenas de sabor.',
      fecha: '10 Oct 2026',
      categoria: 'Recetas'
    },
    {
      id: 2,
      titulo: 'La historia de la Torta Mil Hojas en la repostería chilena',
      resumen: 'Descubre el origen de este clásico pastel de hojarasca crujiente relleno con manjar artesanal.',
      fecha: '05 Oct 2026',
      categoria: 'Tradición'
    }
  ];

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h1 className="fw-bold text-danger">Blog Mil Sabores 🍰</h1>
        <p className="text-muted">Novedades, historia de la repostería artesanal y consejos dulces.</p>
      </div>

      <div className="row g-4 justify-content-center">
        {articulos.map((art) => (
          <div className="col-md-6" key={art.id}>
            <div className="card h-100 border-0 shadow-sm p-3">
              <div className="card-body">
                <span className="badge bg-warning text-dark mb-2 fw-bold">{art.categoria}</span>
                <h4 className="card-title fw-bold text-dark">{art.titulo}</h4>
                <p className="card-text text-muted">{art.resumen}</p>
              </div>
              <div className="card-footer bg-transparent border-0 d-flex justify-content-between align-items-center">
                <small className="text-muted">{art.fecha}</small>
                <Link 
                  to={`/blog/${art.id}`} 
                  className="btn btn-link text-danger p-0 fw-bold text-decoration-none"
                >
                  Leer más <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;