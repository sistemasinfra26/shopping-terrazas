import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schema } from "./src/sanity/schemaTypes";
import { dataset, projectId } from "./src/sanity/env";

export default defineConfig({
  basePath: "/studio",
  name: "shopping-terrazas-studio",
  title: "Shopping Terrazas | Studio Editorial",
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({
      title: "Contenido Editorial",
    }),
  ],
});
