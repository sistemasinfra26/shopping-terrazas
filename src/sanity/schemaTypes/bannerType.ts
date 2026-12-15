import { defineField, defineType } from "sanity";

export const bannerType = defineType({
  name: "banner",
  title: "Banners y Destacados",
  type: "document",
  fields: [
    defineField({
      name: "titulo",
      title: "Título Principal del Banner",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subtitulo",
      title: "Subtítulo o Frase Complementaria",
      type: "string",
    }),
    defineField({
      name: "etiqueta",
      title: "Badge / Etiqueta Superior",
      type: "string",
      description: "Ejemplo: NOVEDAD, PREVENTA, EXCLUSIVO, GASTRONOMÍA",
    }),
    defineField({
      name: "imagenDesktop",
      title: "Imagen Panorámica (Desktop 16:9 o 21:9)",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagenMobile",
      title: "Imagen Vertical para Móviles (Opcional)",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "textoBoton",
      title: "Texto de la Llamada a la Acción (CTA)",
      type: "string",
      initialValue: "Conocer más",
    }),
    defineField({
      name: "enlace",
      title: "Enlace de Destino",
      type: "string",
      description: "Puede ser un ancla (#trabaja-con-nosotros, #locatarios) o una URL externa",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "orden",
      title: "Orden de Prioridad",
      type: "number",
      initialValue: 1,
      description: "1 aparece primero, 2 segundo, etc.",
    }),
    defineField({
      name: "activo",
      title: "Banner Activo",
      type: "boolean",
      initialValue: true,
      description: "Desactiva este interruptor para ocultar el banner sin eliminarlo",
    }),
  ],
  preview: {
    select: {
      title: "titulo",
      subtitle: "etiqueta",
      media: "imagenDesktop",
    },
  },
});
