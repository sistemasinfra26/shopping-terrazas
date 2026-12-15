import { defineField, defineType } from "sanity";

export const promocionType = defineType({
  name: "promocion",
  title: "Promociones y Descuentos",
  type: "document",
  fields: [
    defineField({
      name: "titulo",
      title: "Título de la Promoción",
      type: "string",
      description: "Ejemplo: 20% OFF en toda la tienda o 2x1 en Cenas Gourmet",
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
      name: "local",
      title: "Local o Marca Participante",
      type: "reference",
      to: [{ type: "local" }],
      description: "Selecciona el local al que pertenece esta promoción",
    }),
    defineField({
      name: "descuento",
      title: "Etiqueta / Badge de Descuento",
      type: "string",
      description: "Texto llamativo como: 30% OFF, 2x1, 3 Cuotas sin interés",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagen",
      title: "Imagen de la Promoción",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "fechaInicio",
      title: "Válida Desde",
      type: "date",
    }),
    defineField({
      name: "fechaFin",
      title: "Válida Hasta",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "bancos",
      title: "Bancos o Billeteras Adheridas",
      type: "string",
      description: "Ejemplo: Banco Galicia, Santander, Mercado Pago, Todas las tarjetas",
    }),
    defineField({
      name: "destacada",
      title: "Promoción Destacada en Inicio",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "terminos",
      title: "Bases y Condiciones / Legales",
      type: "text",
      rows: 3,
      description: "Términos legales breves (ej: No acumulable con otras promociones).",
    }),
  ],
  preview: {
    select: {
      title: "titulo",
      subtitle: "descuento",
      media: "imagen",
    },
  },
});
