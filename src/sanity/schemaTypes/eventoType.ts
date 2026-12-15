import { defineField, defineType } from "sanity";

export const eventoType = defineType({
  name: "evento",
  title: "Eventos y Actividades",
  type: "document",
  fields: [
    defineField({
      name: "nombre",
      title: "Nombre del Evento",
      type: "string",
      description: "Ejemplo: Festival Acústico en las Terrazas o Taller de Cocina Infantil",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Identificador URL (Slug)",
      type: "slug",
      options: {
        source: "nombre",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "fechaInicio",
      title: "Fecha y Hora de Inicio",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "fechaFin",
      title: "Fecha y Hora de Cierre (Opcional)",
      type: "datetime",
    }),
    defineField({
      name: "ubicacion",
      title: "Espacio dentro del Shopping",
      type: "string",
      options: {
        list: [
          { title: "Plaza Central", value: "plaza-central" },
          { title: "Terrazas Gourmet al Aire Libre", value: "terrazas" },
          { title: "Sector Kids & Juegos", value: "kids" },
          { title: "Anfiteatro Exterior", value: "anfiteatro" },
        ],
      },
      initialValue: "plaza-central",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "categoria",
      title: "Tipo de Evento",
      type: "string",
      options: {
        list: [
          { title: "Música en Vivo & Acústicos", value: "musica" },
          { title: "Infantil & Familia", value: "familia" },
          { title: "Gastronomía & Degustaciones", value: "gastronomia" },
          { title: "Talleres & Arte", value: "talleres" },
          { title: "Moda, Tendencias & Lanzamientos", value: "moda" },
        ],
      },
      initialValue: "musica",
    }),
    defineField({
      name: "imagen",
      title: "Foto o Flyer del Evento",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "acceso",
      title: "Modalidad de Acceso",
      type: "string",
      options: {
        list: [
          { title: "Libre y Gratuito", value: "gratuito" },
          { title: "Con Registro Previo (Cupos Limitados)", value: "registro" },
          { title: "Con Entrada / Consumo Mínimo", value: "arancelado" },
        ],
      },
      initialValue: "gratuito",
    }),
    defineField({
      name: "destacado",
      title: "Destacar en Portada",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "descripcion",
      title: "Descripción y Cronograma",
      type: "text",
      rows: 4,
    }),
  ],
  preview: {
    select: {
      title: "nombre",
      subtitle: "ubicacion",
      media: "imagen",
    },
  },
});
