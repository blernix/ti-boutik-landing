import { Archivo_Black, Cormorant_Garamond, Instrument_Serif } from "next/font/google";

/* Les trois écritures des boutiques recodées dans la landing (aucune iframe
   pour la transformation au scroll) :
   - Archivo Black : l'enseigne du modèle Rétro ;
   - Cormorant Garamond : les titres du modèle Zetwal ;
   - Instrument Serif : les titres du modèle Lagon.
   Déclarées une seule fois, importées par `landing-refonte` et
   `landing-refonte-sections`. */
export const archivo = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const cormorant = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});
