import React from 'react';
import { Link } from 'react-router-dom';
import blogImg2 from '../assets/img/blog-pasteleria2.jpg';

export function DetalleBlog2() {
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
                Historia Torta Mil Hojas
              </li>
            </ol>
          </nav>

          <span className="badge bg-warning text-dark mb-2 fw-bold">Tradición</span>
          <h1 className="fw-bold mb-3 text-dark">
            La historia de la Torta Mil Hojas en la repostería chilena 🥧
          </h1>
          <div className="d-flex align-items-center gap-3 text-muted small mb-4 border-bottom pb-3">
            <span><i className="bi bi-person-circle me-1"></i> Equipo Mil Sabores</span>
            <span><i className="bi bi-calendar3 me-1"></i> 05 Oct 2026</span>
            <span><i className="bi bi-clock me-1"></i> 4 min de lectura</span>
          </div>

          <div className="mb-4 rounded-3 overflow-hidden shadow-sm">
            <img 
              src={blogImg2} 
              alt="Torta Mil Hojas Artesanal" 
              className="w-100 object-fit-cover"
              style={{ maxHeight: '400px' }} 
            />
          </div>

          <div className="content fs-5 text-secondary">
            <p>
              La **Torta Mil Hojas** es uno de los íconos más queridos de la pastelería tradicional en Chile, reconocida por el contraste entre sus finas capas crujientes de hojarasca y la suavidad del manjar.
            </p>

            <h3 className="fw-bold text-danger mt-4 mb-3">Del Hojaldre Europeo al Manjar Local</h3>
            <p>
              Inspirada en el clásico <em>mille-feuille</em> francés, la versión chilena sustituyó la crema pastelera por manjar cocido lentamente y cobertura de merengue o azúcar flor, convirtiéndose en protagonista de celebraciones familiares.
            </p>

            <h3 className="fw-bold text-danger mt-4 mb-3">Preparación Artesanal Día a Día</h3>
            <p>
              En <strong>Pastelería Mil Sabores</strong> estiramos y horneamos cada disco de hojarasca el mismo día para conservar su textura crocante característica. Encuéntrala en nuestro catálogo en línea.
            </p>
          </div>

          <div className="border-top pt-4 mt-5 d-flex justify-content-between align-items-center">
            <Link to="/blog" className="btn btn-outline-danger fw-bold">
              <i className="bi bi-arrow-left me-2"></i>Volver al Blog
            </Link>
            <Link to="/productos" className="btn btn-danger fw-bold">
              Explorar Pastelería <i className="bi bi-bag-check ms-1"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetalleBlog2;