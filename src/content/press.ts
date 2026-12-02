/**
 * Cobertura de prensa real, verificada artículo por artículo (URL, titular
 * y fecha confirmados contra la nota publicada) el 2026-12-02. Todas las
 * notas son de La Capital de Mar del Plata (lacapitalmdp.com), que resultó
 * ser el medio con más cobertura de la compañía. Citas textuales y breves,
 * con atribución — no se reescriben ni se inventan declaraciones.
 */
export type PressItem = {
  id: string;
  date: string; // ISO date de publicación
  outlet: string;
  headline: string;
  quote?: string;
  url: string;
};

export const pressItems: PressItem[] = [
  {
    id: "lacapital-2026-08-13",
    date: "2026-08-13",
    outlet: "La Capital de Mar del Plata",
    headline: "Nueva oportunidad para disfrutar el virtuosismo de Tango Furia",
    quote: "Queremos que quienes todavía no conocen Tango Furia descubran por qué el tango puede emocionar a todas las generaciones.",
    url: "https://www.lacapitalmdp.com/nueva-oportunidad-para-disfrutar-el-virtuosismo-de-tango-furia/",
  },
  {
    id: "lacapital-2026-07-11",
    date: "2026-07-11",
    outlet: "La Capital de Mar del Plata",
    headline: "Tango Furia, nueva función entre la tradición y lo contemporáneo del género",
    quote: "Buscamos que cada detalle, desde la coreografía hasta la puesta en escena, aporte a la experiencia del público.",
    url: "https://www.lacapitalmdp.com/tango-furia-nueva-funcion-entre-la-tradicion-y-lo-contemporaneo-del-genero/",
  },
  {
    id: "lacapital-2026-06-07",
    date: "2026-06-07",
    outlet: "La Capital de Mar del Plata",
    headline: '"Fue emocionante ver cómo el tango genera la misma pasión y conexión"',
    quote: "Fue emocionante ver cómo el tango genera la misma pasión y conexión más allá de las fronteras.",
    url: "https://www.lacapitalmdp.com/fue-emocionante-ver-como-el-tango-genera-la-misma-pasion-y-conexion/",
  },
  {
    id: "lacapital-2026-05-14",
    date: "2026-05-14",
    outlet: "La Capital de Mar del Plata",
    headline: 'La compañía "Tango Furia" parte rumbo a Polonia',
    quote: "Somos conscientes de que es el resultado de mucho esfuerzo y sacrificio.",
    url: "https://www.lacapitalmdp.com/la-compania-tango-furia-parte-rumbo-a-polonia/",
  },
  {
    id: "lacapital-2026-04-26",
    date: "2026-04-26",
    outlet: "La Capital de Mar del Plata",
    headline: "Último show de Tango Furia, antes de su gira por Polonia",
    url: "https://www.lacapitalmdp.com/ultimo-show-de-tango-furia-antes-de-su-gira-por-polonia/",
  },
];
