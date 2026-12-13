import React from 'react';
import tortasBanner from '../assets/img/banner-tortas.jpg';
import postresBanner from '../assets/img/banner-postres.jpg';
import panaderiaBanner from '../assets/img/banner-panaderia.jpg';

export function Carrusel({ alSeleccionarCategoria }) {
  return (
    <header id="heroCarousel" className="carousel slide mb-5 shadow rounded overflow-hidden" data-bs-ride="carousel">
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
      </div>
      
      <div className="carousel-inner">
        {/* Slide 1: Tortas */}
        <div 
          className="carousel-item active position-relative text-white p-5 text-center align-content-center" 
          style={{
            minHeight: '400px',
            background: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(${tortasBanner}) center/cover no-repeat`
          }}
        >
          <div className="container py-4 position-relative">
            <h1 className="display-4 fw-bold text-shadow">Tortas Artesanales</h1>
            <p className="lead fw-normal text-light fs-5">Recetas tradicionales elaboradas con ingredientes frescos para celebrar tus mejores momentos.</p>
          </div>
        </div>

        {/* Slide 2: Postres */}
        <div 
          className="carousel-item position-relative text-white p-5 text-center align-content-center" 
          style={{
            minHeight: '400px',
            background: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(${postresBanner}) center/cover no-repeat`
          }}
        >
          <div className="container py-4 position-relative">
            <h1 className="display-4 fw-bold text-shadow">Postres & Cheesecakes</h1>
            <p className="lead fw-normal text-light fs-5">Tiramisú, pie de limón y cheesecakes cremosos hechos cada mañana.</p>
          </div>
        </div>

        {/* Slide 3: Panadería Dulce */}
        <div 
          className="carousel-item position-relative text-white p-5 text-center align-content-center" 
          style={{
            minHeight: '400px',
            background: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(${panaderiaBanner}) center/cover no-repeat`
          }}
        >
          <div className="container py-4 position-relative">
            <h1 className="display-4 fw-bold text-shadow">Panadería Dulce</h1>
            <p className="lead fw-normal text-light fs-5">Cupcakes, rollos de canela y croissants recién horneados.</p>
          </div>
        </div>
      </div>
      
      <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </header>
  );
}

export default Carrusel;