// Lista de servicios disponibles
const servicios = [
  {
    id: 1,
    nombre: "Diseño Web",
    categoria: "web",
    descripcion: "Crea sitios web atractivos y funcionales.",
    imagen: "img/diseño-web.jpg"
  },
  {
    id: 2,
    nombre: "Branding y Marca",
    categoria: "marca",
    descripcion: "Desarrolla una identidad visual coherente.",
    imagen: "img/branding.jpg"
  },
  {
    id: 3,
    nombre: "UX/UI",
    categoria: "web",
    descripcion: "Diseña experiencias digitales centradas en el usuario.",
    imagen: "img/ux-ui.jpg"
  },
  {
    id: 4,
    nombre: "Ilustración Digital",
    categoria: "digital",
    descripcion: "Aprende técnicas de ilustración modernas.",
    imagen: "img/ilustracion.jpg"
  }
];

// Carrito de servicios simulados
let carrito = [];

// Renderizar servicios en el catálogo
function renderServicios(lista) {
  const contenedor = document.getElementById("catalogo-servicios");
  contenedor.innerHTML = "";

  lista.forEach(servicio => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");

    tarjeta.innerHTML = `
      <img src="${servicio.imagen}" alt="${servicio.nombre}">
      <h4>${servicio.nombre}</h4>
      <p>${servicio.descripcion}</p>
      <button onclick="agregarAlCarrito(${servicio.id})">Agregar</button>
    `;

    contenedor.appendChild(tarjeta);
  });
}

// Agregar servicio al carrito
function agregarAlCarrito(id) {
  const servicio = servicios.find(s => s.id === id);
  carrito.push(servicio);
  actualizarCarrito();
}

// Actualizar ícono del carrito
function actualizarCarrito() {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.length;
  }
}

// Filtro de servicios por texto o categoría
function aplicarFiltros() {
  const texto = document.getElementById("buscador").value.toLowerCase();
  const categoria = document.getElementById("filtro-categoria").value;

  const filtrados = servicios.filter(s => {
    const coincideTexto = s.nombre.toLowerCase().includes(texto);
    const coincideCategoria = categoria === "todos" || s.categoria === categoria;
    return coincideTexto && coincideCategoria;
  });

  renderServicios(filtrados);
}

// Eventos de filtro y búsqueda
document.addEventListener("DOMContentLoaded", () => {
  renderServicios(servicios);
  actualizarCarrito();

  const buscador = document.getElementById("buscador");
  const filtro = document.getElementById("filtro-categoria");

  if (buscador && filtro) {
    buscador.addEventListener("input", aplicarFiltros);
    filtro.addEventListener("change", aplicarFiltros);
  }
});