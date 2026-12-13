// Claves para el almacenamiento local (localStorage)
const DB_PRODUCTOS_KEY = 'sakura_productos';
const DB_CARRITO_KEY = 'sakura_carrito';
const DB_USUARIOS_KEY = 'sakura_usuarios';

// Definición de rutas de imágenes
const torta1 = '/src/assets/img/torta-chocolate.png';
const torta2 = '/src/assets/img/torta-milhojas.png';
const torta3 = '/src/assets/img/torta-tresleches.png';
const torta4 = '/src/assets/img/torta-selvanegra.png';
const postre1 = '/src/assets/img/cheesecake-frutos.png';
const postre2 = '/src/assets/img/tiramisu.png';
const postre3 = '/src/assets/img/pie-limon.png';
const pan1 = '/src/assets/img/cupcakes-vainilla.png';
const pan2 = '/src/assets/img/rollo-canela.png';
const pan3 = '/src/assets/img/croissant-almendras.png';

// Catálogo inicial
const productosIniciales = [
  {
    id: 1,
    nombre: 'Torta de Chocolate Ganache',
    descripcion: 'Bizcocho húmedo de cacao con relleno y cobertura de ganache belga.',
    precio: 18990,
    categoria: 'Tortas',
    stock: 12,
    imagen: torta1
  },
  {
    id: 2,
    nombre: 'Torta Mil Hojas Manjar',
    descripcion: 'Crujientes capas de hojarasca artesanal rellenas con manjar de campo.',
    precio: 16500,
    categoria: 'Tortas',
    stock: 10,
    imagen: torta2
  },
  {
    id: 3,
    nombre: 'Torta Tres Leches Tradicional',
    descripcion: 'Bizcocho esponjoso bañado en tres leches con merengue suave.',
    precio: 15990,
    categoria: 'Tortas',
    stock: 15,
    imagen: torta3
  },
  {
    id: 4,
    nombre: 'Torta Selva Negra',
    descripcion: 'Bizcocho de chocolate, crema chantilly y cerezas maceradas.',
    precio: 17990,
    categoria: 'Tortas',
    stock: 8,
    imagen: torta4
  },
  {
    id: 5,
    nombre: 'Cheesecake de Frutos Rojos',
    descripcion: 'Base crocante de galleta con crema de queso y salsa de berries.',
    precio: 12990,
    categoria: 'Postres',
    stock: 18,
    imagen: postre1
  },
  {
    id: 6,
    nombre: 'Tiramisú Italiano Artesanal',
    descripcion: 'Postre clásico con galletas savoiardi, café espresso y mascarpone.',
    precio: 4990,
    categoria: 'Postres',
    stock: 22,
    imagen: postre2
  },
  {
    id: 7,
    nombre: 'Pie de Limón Merengue',
    descripcion: 'Masa sablé crujiente con crema de limón natural y merengue dorado.',
    precio: 11500,
    categoria: 'Postres',
    stock: 14,
    imagen: postre3
  },
  {
    id: 8,
    nombre: 'Caja 6 Cupcakes Vainilla',
    descripcion: 'Cupcakes esponjosos de vainilla decorados con buttercream.',
    precio: 8990,
    categoria: 'Panadería Dulce',
    stock: 20,
    imagen: pan1
  },
  {
    id: 9,
    nombre: 'Rollo de Canela Glaseado',
    descripcion: 'Masa brioche horneada con canela ceilan y glaseado de queso crema.',
    precio: 2990,
    categoria: 'Panadería Dulce',
    stock: 30,
    imagen: pan2
  },
  {
    id: 10,
    nombre: 'Croissant de Almendras',
    descripcion: 'Hojaldre francés relleno con crema frangipane y almendras laminadas.',
    precio: 3490,
    categoria: 'Panadería Dulce',
    stock: 25,
    imagen: pan3
  }
];

// Usuarios iniciales de prueba
const usuariosIniciales = [
  {
    id: 1,
    nombre: 'Administrador Mil Sabores',
    email: 'admin@milsabores.cl',
    password: 'admin123',
    rol: 'ADMIN'
  },
  {
    id: 2,
    nombre: 'Cliente Prueba',
    email: 'cliente@milsabores.cl',
    password: 'user123',
    rol: 'USER'
  }
];

// ==========================================
// 2. FUNCIONES DE INICIALIZACIÓN (localStorage)
// ==========================================
export const inicializarBD = () => {
  if (!localStorage.getItem(DB_PRODUCTOS_KEY)) {
    localStorage.setItem(DB_PRODUCTOS_KEY, JSON.stringify(productosIniciales));
  }
  if (!localStorage.getItem(DB_CARRITO_KEY)) {
    localStorage.setItem(DB_CARRITO_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_USUARIOS_KEY)) {
    localStorage.setItem(DB_USUARIOS_KEY, JSON.stringify(usuariosIniciales));
  }
};

// ==========================================
// 3. OPERACIONES CRUD PARA PRODUCTOS
// ==========================================

export const obtenerProductos = () => {
  inicializarBD();
  const productosJSON = localStorage.getItem(DB_PRODUCTOS_KEY);
  return JSON.parse(productosJSON) || [];
};

export const obtenerProductoPorId = (id) => {
  const productos = obtenerProductos();
  return productos.find((prod) => prod.id === Number(id));
};

export const guardarProducto = (producto) => {
  const productos = obtenerProductos();

  if (producto.id) {
    const index = productos.findIndex((p) => p.id === Number(producto.id));
    if (index !== -1) {
      productos[index] = { ...productos[index], ...producto };
    }
  } else {
    const nuevoId = productos.length > 0 ? Math.max(...productos.map((p) => p.id)) + 1 : 1;
    const nuevoProducto = { ...producto, id: nuevoId };
    productos.push(nuevoProducto);
  }

  localStorage.setItem(DB_PRODUCTOS_KEY, JSON.stringify(productos));
  return productos;
};

export const eliminarProducto = (id) => {
  const productos = obtenerProductos();
  const productosFiltrados = productos.filter((prod) => prod.id !== Number(id));
  localStorage.setItem(DB_PRODUCTOS_KEY, JSON.stringify(productosFiltrados));
  return productosFiltrados;
};

// ==========================================
// 4. OPERACIONES PARA EL CARRITO DE COMPRAS
// ==========================================

export const obtenerCarrito = () => {
  inicializarBD();
  const carritoJSON = localStorage.getItem(DB_CARRITO_KEY);
  return JSON.parse(carritoJSON) || [];
};

export const guardarCarrito = (carrito) => {
  localStorage.setItem(DB_CARRITO_KEY, JSON.stringify(carrito));
};

export const vaciarCarritoBD = () => {
  localStorage.setItem(DB_CARRITO_KEY, JSON.stringify([]));
};

// ==========================================
// 5. OPERACIONES PARA USUARIOS Y AUTENTICACIÓN
// ==========================================

export const obtenerUsuarios = () => {
  inicializarBD();
  const usuariosJSON = localStorage.getItem(DB_USUARIOS_KEY);
  return JSON.parse(usuariosJSON) || [];
};

export const autenticarUsuario = (email, password) => {
  const usuarios = obtenerUsuarios();
  const usuarioEncontrado = usuarios.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  
  if (usuarioEncontrado) {
    const { password, ...datosUsuario } = usuarioEncontrado;
    return datosUsuario;
  }
  return null;
};