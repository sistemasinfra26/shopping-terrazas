import { defineField, defineType } from "sanity";

export const carteleraType = defineType({
  name: "cartelera",
  title: "Cartelera de Cine",
  type: "document",
  fields: [
    defineField({
      name: "titulo",
      title: "Título de la Película",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Identificador URL (Slug)",
      type: "slug",
      options: {
        source: "titulo",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "genero",
      title: "Género Cinematográfico",
      type: "string",
      description: "Ejemplo: Acción / Aventura, Animación, Comedia, Suspenso",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "duracion",
      title: "Duración en Minutos",
      type: "number",
      description: "Ejemplo: 125 (para 2h 05m)",
    }),
    defineField({
      name: "clasificacion",
      title: "Calificación por Edad",
      type: "string",
      options: {
        list: [
          { title: "ATP (Apta para Todo Público)", value: "ATP" },
          { title: "+13 (Mayores de 13 años)", value: "+13" },
          { title: "+16 (Mayores de 16 años)", value: "+16" },
          { title: "+18 (Mayores de 18 años)", value: "+18" },
        ],
      },
      initialValue: "ATP",
    }),
    defineField({
      name: "poster",
      title: "Póster Oficial",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "trailerUrl",
      title: "Enlace al Trailer (YouTube / Vimeo)",
      type: "url",
    }),
    defineField({
      name: "estado",
      title: "Estado de Exhibición",
      type: "string",
      options: {
        list: [
          { title: "En Cartelera Hoy", value: "en-cartelera" },
          { title: "Próximo Estreno", value: "proximo-estreno" },
          { title: "Preventa Exclusiva", value: "preventa" },
        ],
      },
      initialValue: "en-cartelera",
    }),
    defineField({
      name: "formatos",
      title: "Formatos Disponibles",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "2D Digital Castellano", value: "2D-Castellano" },
          { title: "2D Digital Subtitulada", value: "2D-Subtitulada" },
          { title: "3D Digital", value: "3D" },
          { title: "Sala VIP Premium", value: "VIP" },
        ],
      },
    }),
    defineField({
      name: "horarios",
      title: "Horarios de Funciones",
      type: "string",
      description: "Ejemplo: 15:30 • 18:00 • 20:45 • 23:00 hs",
    }),
    defineField({
      name: "enlaceVenta",
      title: "Enlace de Compra de Entradas",
      type: "url",
    }),
    defineField({
      name: "sinopsis",
      title: "Sinopsis",
      type: "text",
      rows: 4,
    }),
  ],
  preview: {
    select: {
      title: "titulo",
      subtitle: "genero",
      media: "poster",
    },
  },
});
