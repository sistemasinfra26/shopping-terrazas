import { groq } from "next-sanity";

// Consulta de Locales y Marcas
export const localesQuery = groq`
  *[_type == "local"] | order(nombre asc) {
    _id,
    nombre,
    "slug": slug.current,
    categoria,
    logo,
    imagenPortada,
    planta,
    numeroLocal,
    horario,
    telefono,
    sitioWeb,
    instagram,
    estado,
    destacado,
    descripcion
  }
`;

// Consulta de Marcas Destacadas para Home
export const localesDestacadosQuery = groq`
  *[_type == "local" && destacado == true] | order(nombre asc) {
    _id,
    nombre,
    "slug": slug.current,
    categoria,
    logo,
    imagenPortada,
    planta,
    numeroLocal,
    estado
  }
`;

// Consulta de Promociones y Descuentos vigentes
export const promocionesQuery = groq`
  *[_type == "promocion" && (!defined(fechaFin) || fechaFin >= now())] | order(destacada desc, fechaFin asc) {
    _id,
    titulo,
    "slug": slug.current,
    descuento,
    imagen,
    fechaInicio,
    fechaFin,
    bancos,
    destacada,
    terminos,
    "local": local->{
      _id,
      nombre,
      logo,
      "slug": slug.current
    }
  }
`;

// Consulta de Eventos y Actividades
export const eventosQuery = groq`
  *[_type == "evento" && (!defined(fechaInicio) || fechaInicio >= now())] | order(fechaInicio asc) {
    _id,
    nombre,
    "slug": slug.current,
    fechaInicio,
    fechaFin,
    ubicacion,
    categoria,
    imagen,
    acceso,
    destacado,
    descripcion
  }
`;

// Consulta de Películas en Cartelera
export const carteleraQuery = groq`
  *[_type == "cartelera"] | order(estado asc, titulo asc) {
    _id,
    titulo,
    "slug": slug.current,
    genero,
    duracion,
    clasificacion,
    poster,
    trailerUrl,
    estado,
    formatos,
    horarios,
    enlaceVenta,
    sinopsis
  }
`;

// Consulta de Banners de Portada activos
export const bannersQuery = groq`
  *[_type == "banner" && activo == true] | order(orden asc) {
    _id,
    titulo,
    subtitulo,
    etiqueta,
    imagenDesktop,
    imagenMobile,
    textoBoton,
    enlace,
    orden
  }
`;

// Consulta de Información General del Shopping
export const infoGeneralQuery = groq`
  *[_type == "infoGeneral"][0] {
    _id,
    nombre,
    direccion,
    telefono,
    whatsapp,
    emailContacto,
    emailComercial,
    horarioLocales,
    horarioGastronomia,
    horarioCines,
    instagramUrl,
    facebookUrl,
    linkedinUrl,
    alertaActiva,
    textoAlerta
  }
`;

// Consulta de Sección "Trabajá con Nosotros"
export const trabajaConNosotrosQuery = groq`
  *[_type == "trabajaConNosotros"] | order(_updatedAt desc)[0] {
    _id,
    badge,
    titulo,
    subtitulo,
    textoOportunidades,
    descripcionOportunidades,
    hiringRoomUrl,
    mostrarIframe,
    emailRrhh,
    textoBaseGeneral,
    descripcionBaseGeneral,
    enlaceBaseGeneral,
    tituloProcesoSeleccion,
    pasosProcesoSeleccion[] {
      _key,
      titulo,
      descripcion
    },
    beneficios[] {
      _key,
      titulo,
      descripcion
    },
    vacantesDestacadas[] {
      _key,
      puesto,
      area,
      modalidad,
      descripcion,
      linkPostulacion
    }
  }
`;

// Consulta de Sección "Traé tu Marca" (Comercial / Locatarios)
export const traeTuMarcaQuery = groq`
  *[_type == "traeTuMarca"] | order(_updatedAt desc)[0] {
    _id,
    badge,
    titulo,
    subtitulo,
    metricas[] {
      _key,
      etiqueta,
      valor,
      descripcion
    },
    tipologiasEspacios[] {
      _key,
      id,
      titulo,
      metraje,
      destaque,
      descripcion,
      imagen,
      "imagenUrl": imagen.asset->url,
      caracteristicas
    },
    beneficiosMarcas[] {
      _key,
      titulo,
      descripcion
    },
    telefonoComercial,
    emailComercial,
    "brochurePdfUrl": brochurePdf.asset->url,
    textoBotonContacto
  }
`;
