import { type SchemaTypeDefinition } from "sanity";
import { localType } from "./localType";
import { promocionType } from "./promocionType";
import { eventoType } from "./eventoType";
import { carteleraType } from "./carteleraType";
import { bannerType } from "./bannerType";
import { infoGeneralType } from "./infoGeneralType";
import { trabajaConNosotrosType } from "./trabajaConNosotrosType";
import { traeTuMarcaType } from "./traeTuMarcaType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    localType,
    promocionType,
    eventoType,
    carteleraType,
    bannerType,
    infoGeneralType,
    trabajaConNosotrosType,
    traeTuMarcaType,
  ],
};
