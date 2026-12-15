import { defineField, defineType } from "sanity";

export const traeTuMarcaType = defineType({
  name: "traeTuMarca",
  title: "Traé tu Marca",
  type: "document",
  fields: [
    defineField({
      name: "badge",
      title: "Badge / Etiqueta Superior",
      type: "string",
      initialValue: "Comercialización Abierta • Locales & Franquicias",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "titulo",
      title: "Título Principal",
      type: "string",
      initialValue: "Forma parte de Terrazas: Trae tu marca o franquicia",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitulo",
      title: "Descripción / Pitch Comercial",
      type: "text",
      rows: 3,
      initialValue:
        "El nuevo centro comercial y gastronómico diseñado para conectar tu negocio con un público de alto poder adquisitivo. Posiciona tu marca en un entorno exclusivo con más de +450.000 visitas mensuales estimadas.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "metricas",
      title: "Métricas del Shopping (Highlights)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "etiqueta",
              title: "Etiqueta",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "valor",
              title: "Valor / Cifra",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "descripcion",
              title: "Descripción Breve",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "etiqueta",
              subtitle: "valor",
            },
          },
        },
      ],
      initialValue: [
        {
          etiqueta: "Tráfico Estimado",
          valor: "+450K",
          descripcion: "Visitantes mensuales proyectados en el corredor de mayor poder de compra.",
        },
        {
          etiqueta: "Superficie Total",
          valor: "35.000 m²",
          descripcion: "Área comercial, gastronómica y de entretenimiento de primer nivel.",
        },
        {
          etiqueta: "Ocupación Actual",
          valor: "85%",
          descripcion: "De los locales ya reservados por marcas de primera línea.",
        },
        {
          etiqueta: "Marketing Integral",
          valor: "360°",
          descripcion: "Campaña multicanal de apertura y eventos de fidelización.",
        },
      ],
    }),
    defineField({
      name: "tipologiasEspacios",
      title: "Tipologías de Espacios Disponibles",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "id",
              title: "Identificador (slug)",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "titulo",
              title: "Nombre de la Tipología",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "metraje",
              title: "Metraje / Superficie",
              type: "string",
              description: "Ejemplo: 80 a 800 m²",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "destaque",
              title: "Característica Destacada",
              type: "string",
              description: "Ejemplo: Doble altura vidriada y frente sobre Plaza Central",
            }),
            defineField({
              name: "descripcion",
              title: "Descripción Detallada",
              type: "text",
              rows: 3,
            }),
            defineField({
              name: "imagen",
              title: "Foto del Espacio / Render",
              type: "image",
              options: { hotspot: true },
            }),
            defineField({
              name: "caracteristicas",
              title: "Especificaciones Técnicas",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
          preview: {
            select: {
              title: "titulo",
              subtitle: "metraje",
              media: "imagen",
            },
          },
        },
      ],
      initialValue: [
        {
          id: "locales",
          titulo: "Locales Comerciales & Flagships",
          metraje: "80 a 800 m²",
          destaque: "Doble altura vidriada y frente sobre Plaza Central",
          descripcion:
            "Espacios diseñados con arquitectura de vanguardia, amplios frentes vidriados para máxima visibilidad de marca, tomas de aire acondicionado central y acometida eléctrica trifásica de alta potencia.",
          caracteristicas: [
            "Vitrinas panorámicas de piso a techo",
            "Áreas de depósito y trastienda integradas",
            "Acceso directo a muelles de carga y montacargas",
            "Ideal para indumentaria, calzado y tiendas insignia",
          ],
        },
        {
          id: "gastronomia",
          titulo: "Locales Gastronómicos & Terrazas",
          metraje: "120 a 450 m²",
          destaque: "Área abierta con vistas panorámicas y gas industrial",
          descripcion:
            "Locales con infraestructura gastronómica completa: conductos de extracción reglamentaria, gas natural industrial, cámaras frigoríficas y terrazas semicubiertas.",
          caracteristicas: [
            "Conducto de extracción y campanas homologadas",
            "Conexión a gas natural industrial e instalación de agua trifásica",
            "Área de mesas exteriores exclusivas con calefacción radiante",
            "Horario nocturno extendido con acceso independiente",
          ],
        },
        {
          id: "islas",
          titulo: "Islas Comerciales & Pop-Up Kiosks",
          metraje: "15 a 45 m²",
          destaque: "Ubicadas en los nodos peatonales de mayor circulación",
          descripcion:
            "Puntos comerciales estratégicos en los pasillos de circulación principal y plazas temáticas. Perfectos para conceptos de alta rotación, cosmética, perfumería o café express.",
          caracteristicas: [
            "Visibilidad 360° en pasillos de alto tráfico",
            "Conexión eléctrica, red de datos e iluminación regulable",
            "Costos fijos optimizados y rápida puesta en marcha",
            "Flexibilidad de plazos para activaciones temporales o anuales",
          ],
        },
        {
          id: "wellness",
          titulo: "Grandes Tiendas, Fitness & Servicios",
          metraje: "200 a 1.200 m²",
          destaque: "Grandes superficies para conceptos diferenciales",
          descripcion:
            "Superficies amplias diseñadas para gimnasios premium, clínicas de salud estética, centros de coworking corporativo o salas tecnológicas.",
          caracteristicas: [
            "Refuerzo estructural de losas para equipamiento pesado",
            "Vestuarios y núcleos sanitarios exclusivos",
            "Acceso directo desde el parking cubierto por ascensor",
            "Condiciones comerciales personalizadas según proyecto",
          ],
        },
      ],
    }),
    defineField({
      name: "beneficiosMarcas",
      title: "Beneficios y Propuesta de Valor para Marcas",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "titulo",
              title: "Título",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "descripcion",
              title: "Descripción",
              type: "text",
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "titulo",
              subtitle: "descripcion",
            },
          },
        },
      ],
      initialValue: [
        {
          titulo: "Infraestructura 100% Garantizada",
          descripcion:
            "Generadores propios de energía de respaldo total para todo el centro comercial, fibra óptica dedicada para sistemas POS y muelles independientes para recepción de mercadería sin colapsos.",
        },
        {
          titulo: "Seguridad & Gestión Integral",
          descripcion:
            "Equipo de seguridad privada 24 horas, más de 300 cámaras HD con analítica de flujo, brigada de primeros auxilios y gestión centralizada de residuos y reciclaje.",
        },
        {
          titulo: "Acompañamiento en Ventas",
          descripcion:
            "Inclusión de tu local en el programa de fidelidad Club Terrazas, promociones bancarias financiadas por el shopping y activaciones periódicas en fechas clave.",
        },
      ],
    }),
    defineField({
      name: "telefonoComercial",
      title: "Teléfono / Línea Directa Comercial",
      type: "string",
      initialValue: "+54 11 4890-2150 (Ext. 4)",
    }),
    defineField({
      name: "emailComercial",
      title: "Correo Electrónico de Locaciones",
      type: "string",
      initialValue: "comercial@shoppingterrazas.com",
    }),
    defineField({
      name: "brochurePdf",
      title: "Dossier Comercial / Planos (PDF)",
      type: "file",
      description: "Archivo PDF descargable para marcas interesadas",
      options: {
        accept: ".pdf",
      },
    }),
    defineField({
      name: "textoBotonContacto",
      title: "Texto del Botón de Postulación",
      type: "string",
      initialValue: "Postular mi Marca para este Espacio",
    }),
  ],
  preview: {
    select: {
      title: "titulo",
      subtitle: "badge",
    },
  },
});
