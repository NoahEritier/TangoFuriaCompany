/**
 * Verified milestones only (press dated 2025-2026, per project brief).
 * No founding year is given anywhere in the brief — don't compute or
 * invent one. Shared by Historia and Sala de Prensa so every page cites
 * the same facts instead of each rewriting them from memory.
 */
export type Milestone = {
  id: string;
  date: string; // ISO date when known, else just the year as "YYYY"
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
};

export const milestones: Milestone[] = [
  {
    id: "mundial-2020",
    date: "2020",
    title: "Subcampeones del Mundial de Tango",
    titleEn: "Runners-up, Tango World Championship",
    description: "Emmanuel Marín y Lola Gutiérrez Rey, subcampeones del Mundial de Tango.",
    descriptionEn: "Emmanuel Marín and Lola Gutiérrez Rey, runners-up at the Tango World Championship.",
  },
  {
    id: "estrella-2024",
    date: "2024",
    title: "Premio Estrella de Mar",
    titleEn: "Estrella de Mar Award",
    description: "Mejor Espectáculo de Danza, temporada de verano en Mar del Plata.",
    descriptionEn: "Best Dance Show, summer season in Mar del Plata.",
  },
  {
    id: "faro-2024",
    date: "2024",
    title: "Premio Faro de Oro",
    titleEn: "Faro de Oro Award",
    description: "Reconocimiento a la trayectoria escénica de la compañía.",
    descriptionEn: "Recognition for the company's stage career.",
  },
  {
    id: "eterno-2025",
    date: "2025-01-11",
    title: 'Estreno de "Eterno"',
    titleEn: '"Eterno" premieres',
    description: "Nueva producción sumada al repertorio de temporada junto a \"Tango Furia\".",
    descriptionEn: "A new production added to the season repertoire alongside \"Tango Furia.\"",
  },
  {
    id: "mumbai-2025",
    date: "2025-01",
    title: "Festival Mood Indigo, Mumbai",
    titleEn: "Mood Indigo Festival, Mumbai",
    description: "Primera gira de la compañía por India.",
    descriptionEn: "The company's first tour of India.",
  },
  {
    id: "estrella-2026",
    date: "2026",
    title: "Premio Estrella de Mar",
    titleEn: "Estrella de Mar Award",
    description: "Mejor Espectáculo de Danza, por segunda vez.",
    descriptionEn: "Best Dance Show, for the second time.",
  },
  {
    id: "interes-cultural-2026",
    date: "2026",
    title: "Declaración de Interés Cultural",
    titleEn: "Declared of Cultural Interest",
    description: "Embajadores Turísticos de Mar del Plata.",
    descriptionEn: "Named Tourism Ambassadors of Mar del Plata.",
  },
  {
    id: "polonia-2026",
    date: "2026-05-15",
    title: "Gira por Polonia",
    titleEn: "Poland tour",
    description:
      "Salida desde el Hotel Hermitage de Mar del Plata hacia Łukowica, Varsovia, Cracovia y Kielce: funciones, milongas (entre ellas \"Noche de Invierno\" en Varsovia y \"La Primera Tanda\" en Cracovia) y masterclasses. Segunda gira internacional de Emmanuel Marín con su propia compañía — todo el elenco son ex alumnos suyos. Fuente: lacapitalmdp.com, 07/06/2026.",
    descriptionEn:
      "Departing from Hotel Hermitage in Mar del Plata for Łukowica, Warsaw, Kraków and Kielce: shows, milongas (including \"Noche de Invierno\" in Warsaw and \"La Primera Tanda\" in Kraków) and masterclasses. Emmanuel Marín's second international tour with his own company — the entire cast are his former students. Source: lacapitalmdp.com, 06/07/2026.",
  },
  {
    id: "embajada-2026",
    date: "2026-05-25",
    title: "Embajada Argentina en Varsovia",
    titleEn: "Argentine Embassy in Warsaw",
    description: "Función especial por el 25 de mayo.",
    descriptionEn: "A special show for Argentina's May 25 national holiday.",
  },
  {
    id: "identidades-marplatenses-2026",
    date: "2026",
    title: "Distinción \"Identidades Marplatenses\"",
    titleEn: '"Identidades Marplatenses" distinction',
    description:
      "Reconocimiento por el aporte a la cultura local, confirmado junto con la Declaración de Interés Cultural. Fuente: lacapitalmdp.com, 07/06/2026.",
    descriptionEn:
      "Recognition for its contribution to local culture, confirmed alongside the Cultural Interest declaration. Source: lacapitalmdp.com, 06/07/2026.",
  },
];

export const tourStops = [
  { city: "Mumbai", cityEn: "Mumbai", country: "India", countryEn: "India", note: "Festival Mood Indigo", noteEn: "Mood Indigo Festival", year: "2025" },
  { city: "Varsovia", cityEn: "Warsaw", country: "Polonia", countryEn: "Poland", note: "Función en la Embajada Argentina", noteEn: "Show at the Argentine Embassy", year: "2026" },
  { city: "Cracovia", cityEn: "Kraków", country: "Polonia", countryEn: "Poland", note: "Función y milonga abierta", noteEn: "Show and open-door milonga", year: "2026" },
  { city: "Kielce", cityEn: "Kielce", country: "Polonia", countryEn: "Poland", note: "Masterclass dictada por el elenco", noteEn: "Masterclass taught by the cast", year: "2026" },
  { city: "Łukowica", cityEn: "Łukowica", country: "Polonia", countryEn: "Poland", note: "Taller y función", noteEn: "Workshop and show", year: "2026" },
] as const;
