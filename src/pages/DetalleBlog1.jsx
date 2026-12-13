import React from 'react';
import { Link } from 'react-router-dom';
import blogImg1 from '../assets/img/blog-pasteleria1.jpg';

export function DetalleBlog1() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none text-muted">Inicio</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/blog" className="text-decoration-none text-muted">Blog</Link>
              </li>
              <li className="breadcrumb-item active text-danger fw-bold" aria-current="page">
                Bizcocho Esponjoso
              </li>
            </ol>
          </nav>

          <span className="badge bg-warning text-dark mb-2 fw-bold">Recetas</span>
          <h1 className="fw-bold mb-3 text-dark">
            Secretos de pastelería: Cómo lograr un bizcocho esponjoso 🎂
          </h1>
          <div className="d-flex align-items-center gap-3 text-muted small mb-4 border-bottom pb-3">
            <span><i className="bi bi-person-circle me-1"></i> Maestro Pastelero</span>
            <span><i className="bi bi-calendar3 me-1"></i> 10 Oct 2026</span>
            <span><i className="bi bi-clock me-1"></i> 5 min de lectura</span>
          </div>

          <div className="mb-4 rounded-3 overflow-hidden shadow-sm">
            <img 
              src={blogImg1} 
              alt="Preparación de bizcocho artesanal" 
              className="w-100 object-fit-cover"
              style={{ maxHeight: '400px' }} 
            />
          </div>

          <div className="content fs-5 text-secondary">
            <p>
              La base de toda gran torta comienza en el horneado de un buen bizcocho. En <strong>Pastelería Mil Sabores</strong> cuidamos cada detalle de temperatura e ingredientes para lograr una miga suave, aireada y húmeda:
            </p>

            <h3 className="fw-bold text-danger mt-4 mb-3">1. Ingredientes a Temperatura Ambiente</h3>
            <p>
              Utilizar huevos y mantequilla a temperatura ambiente permite que la mezcla incorpore aire de manera uniforme durante el batido, evitando que el bizcocho quede denso.
            </p>

            <h3 className="fw-bold text-danger mt-4 mb-3">2. Tamizado y Horneado Parejo</h3>
            <ul>
              <li><strong>Harina tamizada:</strong> Elimina grumos y oxigena los ingredientes secos.</li>
              <li><strong>No abrir el horno antes de tiempo:</strong> Evita cambios bruscos de temperatura durante los primeros 25 minutos.</li>
              <li><strong>Remojo artesanal:</strong> Un almíbar ligero realza la humedad y frescura por más días.</li>
            </ul>

            <div className="p-4 my-4 bg-light rounded-3 border-start border-4 border-danger">
              <p className="mb-0 fst-italic text-dark fw-medium">
                "Tip: Deja enfriar el bizcocho sobre una rejilla antes de rellenar y decorar para que la crema mantenga su firmeza."
              </p>
            </div>
          </div>

          <div className="border-top pt-4 mt-5 d-flex justify-content-between align-items-center">
            <Link to="/blog" className="btn btn-outline-danger fw-bold">
              <i className="bi bi-arrow-left me-2"></i>Volver al Blog
            </Link>
            <Link to="/productos" className="btn btn-danger fw-bold">
              Ver Tortas en Tienda <i className="bi bi-bag-check ms-1"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalleBlog1;