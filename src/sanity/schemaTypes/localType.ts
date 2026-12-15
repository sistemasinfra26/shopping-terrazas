import { defineField, defineType } from "sanity";

export const localType = defineType({
  name: "local",
  title: "Locales y Marcas",
  type: "document",
  fields: [
    defineField({
      name: "nombre",
      title: "Nombre del Local o Marca",
      type: "string",
      validation: (rule) => rule.required().error("El nombre del local es obligatorio"),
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
      name: "categoria",
      title: "Categoría Comercial",
      type: "string",
      options: {
        list: [
          { title: "Moda, Ropa y Calzado", value: "moda" },
          { title: "Gastronomía & Terrazas Gourmet", value: "gastronomia" },
          { title: "Belleza, Cuidado y Cosmética", value: "belleza" },
          { title: "Tecnología y Electrónica", value: "tecnologia" },
          { title: "Hogar, Diseño y Decoración", value: "hogar" },
          { title: "Entretenimiento y Juegos", value: "entretenimiento" },
          { title: "Servicios y Atención", value: "servicios" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logotipo / Isotipo de la Marca",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagenPortada",
      title: "Foto del Local / Fachada / Vitrina",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "planta",
      title: "Nivel / Ubicación en el Shopping",
      type: "string",
      options: {
        list: [
          { title: "Planta Baja - Plaza Central", value: "PB" },
          { title: "Nivel 1 - Paseo Comercial & Terrazas", value: "N1" },
          { title: "Nivel 2 - Entretenimiento y Cines", value: "N2" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "numeroLocal",
      title: "Número de Local",
      type: "string",
      description: "Ejemplo: L-104 o Isla 02",
    }),
    defineField({
      name: "horario",
      title: "Horario de Atención",
      type: "string",
      initialValue: "Lunes a Domingos de 10:00 a 22:00 hs",
    }),
    defineField({
      name: "telefono",
      title: "Teléfono / WhatsApp de Contacto",
      type: "string",
    }),
    defineField({
      name: "sitioWeb",
      title: "Sitio Web Oficial",
      type: "url",
    }),
    defineField({
      name: "instagram",
      title: "Usuario de Instagram",
      type: "string",
      description: "Ejemplo: @shoppingterrazas",
    }),
    defineField({
      name: "estado",
      title: "Estado del Local",
      type: "string",
      options: {
        list: [
          { title: "Abierto al Público", value: "abierto" },
          { title: "Próxima Apertura", value: "proximamente" },
          { title: "En Remodelación", value: "remodelacion" },
        ],
        layout: "radio",
      },
      initialValue: "abierto",
    }),
    defineField({
      name: "destacado",
      title: "Destacar en Página Principal",
      type: "boolean",
      description: "Activa esta opción para mostrarlo en la sección de marcas destacadas del inicio",
      initialValue: false,
    }),
    defineField({
      name: "descripcion",
      title: "Descripción Breve de la Marca",
      type: "text",
      rows: 3,
      description: "Resumen atractivo de la propuesta y productos del local",
    }),
  ],
  preview: {
    select: {
      title: "nombre",
      subtitle: "categoria",
      media: "logo",
    },
  },
});
