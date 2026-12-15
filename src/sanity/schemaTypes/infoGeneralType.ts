import { defineField, defineType } from "sanity";

export const infoGeneralType = defineType({
  name: "infoGeneral",
  title: "Información General del Shopping",
  type: "document",
  fields: [
    defineField({
      name: "nombre",
      title: "Nombre del Centro Comercial",
      type: "string",
      initialValue: "Shopping Terrazas",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "direccion",
      title: "Dirección / Ubicación",
      type: "string",
      initialValue: "Av. Principal 1250, Zona Norte",
    }),
    defineField({
      name: "telefono",
      title: "Teléfono de Atención al Cliente",
      type: "string",
      initialValue: "+54 11 5263-8800",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp de Contacto",
      type: "string",
      initialValue: "+54 9 11 3820-9900",
    }),
    defineField({
      name: "emailContacto",
      title: "Email General / Informes",
      type: "string",
      initialValue: "contacto@shoppingterrazas.com",
    }),
    defineField({
      name: "emailComercial",
      title: "Email Locatarios / Comercial",
      type: "string",
      initialValue: "locatarios@shoppingterrazas.com",
    }),
    defineField({
      name: "horarioLocales",
      title: "Horario Locales Comerciales",
      type: "string",
      initialValue: "Lunes a Domingos de 10:00 a 22:00 hs",
    }),
    defineField({
      name: "horarioGastronomia",
      title: "Horario Terrazas Gourmet",
      type: "string",
      initialValue: "Domingos a Jueves hasta las 00:00 hs • Viernes y Sábados hasta las 02:00 hs",
    }),
    defineField({
      name: "horarioCines",
      title: "Horario Cines & Entretenimiento",
      type: "string",
      initialValue: "Todos los días primera función 14:00 hs • Última trasnoche 00:30 hs",
    }),
    defineField({
      name: "instagramUrl",
      title: "Enlace Instagram",
      type: "url",
      initialValue: "https://instagram.com/shoppingterrazas",
    }),
    defineField({
      name: "facebookUrl",
      title: "Enlace Facebook",
      type: "url",
      initialValue: "https://facebook.com/shoppingterrazas",
    }),
    defineField({
      name: "linkedinUrl",
      title: "Enlace LinkedIn",
      type: "url",
      initialValue: "https://linkedin.com/company/shopping-terrazas",
    }),
    defineField({
      name: "alertaActiva",
      title: "Activar Barra de Anuncio / Novedad Superior",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "textoAlerta",
      title: "Texto del Anuncio Superior",
      type: "string",
      description: "Mensaje breve para informar aperturas, horarios especiales de feriados, etc.",
    }),
  ],
  preview: {
    select: {
      title: "nombre",
      subtitle: "direccion",
    },
  },
});
