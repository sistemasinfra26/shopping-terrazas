import { defineField, defineType } from "sanity";

export const trabajaConNosotrosType = defineType({
  name: "trabajaConNosotros",
  title: "Trabajá con Nosotros",
  type: "document",
  fields: [
    defineField({
      name: "badge",
      title: "Badge / Etiqueta Superior",
      type: "string",
      initialValue: "OPORTUNIDADES LABORALES • BOLSA DE EMPLEO OFICIAL",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "titulo",
      title: "Título Principal",
      type: "string",
      initialValue: "Trabajá con Nosotros",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitulo",
      title: "Descripción Introductoria",
      type: "text",
      rows: 3,
      initialValue:
        "Estamos formando el equipo de Shopping Terrazas que acompañará la apertura de un nuevo punto de encuentro para Santiago del Estero. Te invitamos a conocer nuestras oportunidades laborales.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "textoOportunidades",
      title: "Título Tarjeta de Vacantes",
      type: "string",
      initialValue: "Oportunidades laborales",
    }),
    defineField({
      name: "descripcionOportunidades",
      title: "Descripción Tarjeta de Vacantes",
      type: "text",
      rows: 2,
      initialValue:
        "Conocé el listado de vacantes disponibles en Shopping Terrazas y postulate a través de nuestro portal.",
    }),
    defineField({
      name: "hiringRoomUrl",
      title: "URL de Integración HiringRoom (Iframe)",
      type: "url",
      description:
        "Endpoint del widget oficial de HiringRoom (ej: https://hiringroom.com/api/vacancies/get_vacancy_list_frame/terrazas)",
      initialValue:
        "https://hiringroom.com/api/vacancies/get_vacancy_list_frame/terrazas",
    }),
    defineField({
      name: "mostrarIframe",
      title: "Activar / Desactivar Portal Embebido",
      type: "boolean",
      description:
        "Permite desplegar u ocultar el visor interactivo de HiringRoom en la página.",
      initialValue: true,
    }),
    defineField({
      name: "emailRrhh",
      title: "Correo de Contacto de RR. HH.",
      type: "string",
      initialValue: "rrhh@shoppingterrazas.com",
    }),
    defineField({
      name: "textoBaseGeneral",
      title: "Título para Postulación Espontánea",
      type: "string",
      initialValue: "Sumate a nuestra base de talentos",
    }),
    defineField({
      name: "descripcionBaseGeneral",
      title: "Descripción para Postulación Espontánea",
      type: "text",
      rows: 2,
      initialValue:
        "¿Ninguna vacante se ajusta a tu perfil hoy? Cargá tu CV y quedá en nuestra base para futuras búsquedas.",
    }),
    defineField({
      name: "enlaceBaseGeneral",
      title: "Enlace Directo para Cargar CV",
      type: "url",
      initialValue: "https://terrazas.hiringroom.com/jobs",
    }),
    defineField({
      name: "tituloProcesoSeleccion",
      title: "Título del Proceso de Selección",
      type: "string",
      initialValue: "Cómo inicia nuestro proceso de selección",
    }),
    defineField({
      name: "pasosProcesoSeleccion",
      title: "Pasos del Proceso de Selección",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "titulo",
              title: "Nombre del Paso",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "descripcion",
              title: "Descripción del Paso",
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
          titulo: "Postulación",
          descripcion: "elegí una vacante o dejá tu CV en nuestro portal.",
        },
        {
          titulo: "Evaluación",
          descripcion: "revisamos tu perfil y su ajuste a cada búsqueda.",
        },
        {
          titulo: "Contacto",
          descripcion:
            "si tu perfil avanza, nos comunicamos con vos para coordinar las entrevistas.",
        },
      ],
    }),
    defineField({
      name: "beneficios",
      title: "Beneficios de Trabajar en Shopping Terrazas",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "titulo",
              title: "Título del Beneficio",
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
          titulo: "Desarrollo Continuo",
          descripcion:
            "Capacitación permanente y planes de crecimiento en un centro comercial en plena expansión.",
        },
        {
          titulo: "Entorno de Vanguardia",
          descripcion:
            "Instalaciones modernas, terrazas abiertas, áreas de descanso y tecnología de última generación.",
        },
        {
          titulo: "Beneficios Exclusivos",
          descripcion:
            "Descuentos corporativos en locales comerciales, gastronomía gourmet y servicios del shopping.",
        },
        {
          titulo: "Estabilidad & Respaldo",
          descripcion:
            "Excelente clima laboral, políticas de inclusión y solidez institucional para tu futuro.",
        },
      ],
    }),
    defineField({
      name: "vacantesDestacadas",
      title: "Vacantes Destacadas Urgentes (Opcional)",
      description:
        "Búsquedas prioritarias que RR. HH. puede destacar directamente en la web por encima del portal.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "puesto",
              title: "Puesto / Título de la Búsqueda",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "area",
              title: "Área o Departamento",
              type: "string",
              options: {
                list: [
                  { title: "Atención al Cliente & Informes", value: "atencion" },
                  { title: "Operaciones & Mantenimiento", value: "operaciones" },
                  { title: "Seguridad & Monitoreo", value: "seguridad" },
                  { title: "Marketing & Comercial", value: "marketing" },
                  { title: "Administración & Finanzas", value: "administracion" },
                  { title: "Gastronomía & Terrazas", value: "gastronomia" },
                ],
              },
            }),
            defineField({
              name: "modalidad",
              title: "Modalidad y Horario",
              type: "string",
              initialValue: "Presencial • Turno Rotativo",
            }),
            defineField({
              name: "descripcion",
              title: "Descripción Breve del Puesto",
              type: "text",
              rows: 3,
            }),
            defineField({
              name: "linkPostulacion",
              title: "Enlace Directo de Postulación",
              type: "url",
            }),
          ],
          preview: {
            select: {
              title: "puesto",
              subtitle: "area",
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "titulo",
      subtitle: "badge",
    },
  },
});
