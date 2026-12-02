/**
 * Cobertura de prensa real, verificada artículo por artículo (URL, titular
 * y fecha confirmados contra la nota publicada) el 2026-12-02. Todas las
 * notas son de La Capital de Mar del Plata (lacapitalmdp.com), que resultó
 * ser el medio con más cobertura de la compañía. Citas textuales y breves,
 * con atribución — no se reescriben ni se inventan declaraciones.
 *
 * En la versión en inglés, el titular se traduce (es solo para
 * navegación) pero la cita textual se mantiene en español — traducir una
 * declaración directa y presentarla como si fuera la cita original
 * tergiversaría lo que dijo la persona. `summaryEn` da el sentido en
 * inglés sin pretender ser una cita.
 */
export type PressItem = {
  id: string;
  date: string; // ISO date de publicación
  outlet: string;
  headline: string;
  headlineEn: string;
  quote?: string;
  summaryEn?: string;
  url: string;
};

export const pressItems: PressItem[] = [
  {
    id: "lacapital-2026-08-13",
    date: "2026-08-13",
    outlet: "La Capital de Mar del Plata",
    headline: "Nueva oportunidad para disfrutar el virtuosismo de Tango Furia",
    headlineEn: "Another chance to see the virtuosity of Tango Furia",
    quote: "Queremos que quienes todavía no conocen Tango Furia descubran por qué el tango puede emocionar a todas las generaciones.",
    summaryEn: "Director Emmanuel Marín said the company wants newcomers to discover why tango can move every generation.",
    url: "https://www.lacapitalmdp.com/nueva-oportunidad-para-disfrutar-el-virtuosismo-de-tango-furia/",
  },
  {
    id: "lacapital-2026-07-11",
    date: "2026-07-11",
    outlet: "La Capital de Mar del Plata",
    headline: "Tango Furia, nueva función entre la tradición y lo contemporáneo del género",
    headlineEn: "Tango Furia's new show spans tradition and contemporary tango",
    quote: "Buscamos que cada detalle, desde la coreografía hasta la puesta en escena, aporte a la experiencia del público.",
    summaryEn: "Marín said every detail, from choreography to staging, is meant to add to the audience's experience.",
    url: "https://www.lacapitalmdp.com/tango-furia-nueva-funcion-entre-la-tradicion-y-lo-contemporaneo-del-genero/",
  },
  {
    id: "lacapital-2026-06-07",
    date: "2026-06-07",
    outlet: "La Capital de Mar del Plata",
    headline: '"Fue emocionante ver cómo el tango genera la misma pasión y conexión"',
    headlineEn: '"It was moving to see tango spark the same passion and connection"',
    quote: "Fue emocionante ver cómo el tango genera la misma pasión y conexión más allá de las fronteras.",
    summaryEn: "Marín, on returning from the Poland tour, said it was moving to see tango spark the same passion and connection across borders.",
    url: "https://www.lacapitalmdp.com/fue-emocionante-ver-como-el-tango-genera-la-misma-pasion-y-conexion/",
  },
  {
    id: "lacapital-2026-05-14",
    date: "2026-05-14",
    outlet: "La Capital de Mar del Plata",
    headline: 'La compañía "Tango Furia" parte rumbo a Polonia',
    headlineEn: '"Tango Furia" company departs for Poland',
    quote: "Somos conscientes de que es el resultado de mucho esfuerzo y sacrificio.",
    summaryEn: "Marín said the tour, funded through raffles, bingos and dinner shows, was the result of a lot of effort and sacrifice.",
    url: "https://www.lacapitalmdp.com/la-compania-tango-furia-parte-rumbo-a-polonia/",
  },
  {
    id: "lacapital-2026-04-26",
    date: "2026-04-26",
    outlet: "La Capital de Mar del Plata",
    headline: "Último show de Tango Furia, antes de su gira por Polonia",
    headlineEn: "Tango Furia's last show before its Poland tour",
    url: "https://www.lacapitalmdp.com/ultimo-show-de-tango-furia-antes-de-su-gira-por-polonia/",
  },
];
