/**
 * Resenas de Google de la home: reales, copiadas de la ficha de Google Maps de
 * Valentin Motors Barcelona (octubre de 2026). Solo de cinco estrellas y de
 * las mas largas.
 *
 * Dos estan cortadas (`truncada`): Google no deja leerlas enteras sin abrir la
 * ficha. Se muestran cortadas con un "Mas" que lleva a Google, que es lo mismo
 * que hace Google en su propio widget.
 *
 * Sin foto de perfil a proposito: la foto es un dato personal del autor y no
 * esta pensada para publicarse fuera de Google. Se usa la inicial sobre un
 * circulo de color, que es lo que Google pinta cuando el usuario no tiene foto.
 *
 * La fecha se guarda como mes (AAAA-MM) y el "Hace 2 meses" se calcula en el
 * build: escrito a mano se quedaria viejo.
 *
 * Sin schema Review/AggregateRating: Google no muestra estrellas de resenas que
 * un negocio publica sobre si mismo en su propia web.
 */
export interface Resena {
  autor: string;
  /** "Local Guide · 23 reseñas", como lo pinta Google bajo el nombre. */
  meta?: string;
  /** Mes de la resena, AAAA-MM. */
  fecha: string;
  estrellas: 5;
  texto: string;
  truncada?: boolean;
  respondida?: boolean;
  idioma?: 'en';
  /** Enlace directo a la resena en Google ("Compartir > Copiar enlace"). */
  enlace?: string;
  /** Traducciones a mano. Sin traduccion, se ensena el original. */
  traducciones?: Partial<Record<'en' | 'fr' | 'it' | 'de' | 'ca', string>>;
}

/** Ficha del negocio en Google Maps (por CID, estable aunque cambie el nombre). */
export const GOOGLE_FICHA = 'https://www.google.com/maps?cid=13602094847783077776';
export const GOOGLE_NOTA = { media: 4.3, total: 106 };

export const RESENAS: Resena[] = [
  // Ficha de Barcelona.
  {
    autor: 'Alejandro Franco',
    meta: '2 reseñas',
    fecha: '2026-12',
    estrellas: 5,
    texto: 'Después de recorrer varios talleres de la zona y muchos meses intentando localizar una avería importante en mi 997 Turbo. Jordi y su equipo consiguieron dar con ella! Al final todo ha quedado resuelto y el coche ha vuelto a ser el de antes!!! Un trato muy profesional! Gracias!',
    enlace: 'https://maps.app.goo.gl/TSyYsugaSki4dTFBA',
    traducciones: {
      en: 'After going round several workshops in the area and spending many months trying to track down a serious fault in my 997 Turbo. Jordi and his team managed to find it! In the end everything has been sorted and the car is back to its old self!!! Very professional treatment! Thank you!',
      fr: 'Après avoir fait le tour de plusieurs ateliers de la région et passé de nombreux mois à essayer de localiser une panne importante sur ma 997 Turbo. Jordi et son équipe ont réussi à la trouver ! Au final tout est résolu et la voiture est redevenue comme avant !!! Un accueil très professionnel ! Merci !',
      it: 'Dopo aver girato diverse officine della zona e passato molti mesi a cercare di individuare un guasto importante sulla mia 997 Turbo. Jordi e il suo team sono riusciti a trovarlo! Alla fine è tutto risolto e la macchina è tornata quella di prima!!! Un trattamento molto professionale! Grazie!',
      de: 'Nachdem ich mehrere Werkstätten in der Gegend abgeklappert und viele Monate versucht hatte, einen größeren Defekt an meinem 997 Turbo zu finden. Jordi und sein Team haben ihn gefunden! Am Ende ist alles behoben und das Auto ist wieder ganz das alte!!! Sehr professioneller Umgang! Danke!',
      ca: "Després de recórrer diversos tallers de la zona i molts mesos intentant localitzar una avaria important al meu 997 Turbo. En Jordi i el seu equip van aconseguir trobar-la! Al final tot ha quedat resolt i el cotxe ha tornat a ser el d'abans!!! Un tracte molt professional! Gràcies!",
    },
  },
  // Ficha de Madrid.
  {
    autor: 'Francisco Unoil',
    meta: 'Local Guide · 14 reseñas · 2 fotos',
    fecha: '2026-11',
    estrellas: 5,
    texto: 'Unos profesionales como la copa de un pino. Llevé un coche a un chequeo pre compra y detectaron un vicio oculto muy grave. Desde el primer empleado hasta el propietario demuestran un nivel altísimo en el conocimiento de la marca.',
    enlace: 'https://maps.app.goo.gl/4jisxZWd9tDHhzSk6',
    traducciones: {
      en: 'Professionals through and through. I took a car in for a pre-purchase check and they found a very serious hidden defect. From the first employee to the owner, they show an extremely high level of knowledge of the marque.',
      fr: "Des professionnels hors pair. J'ai amené une voiture pour un contrôle avant achat et ils ont détecté un vice caché très grave. Du premier employé jusqu'au propriétaire, tous font preuve d'une très grande connaissance de la marque.",
      it: "Professionisti con la P maiuscola. Ho portato un'auto per un controllo pre acquisto e hanno scoperto un vizio occulto molto grave. Dal primo dipendente fino al titolare, dimostrano un livello altissimo di conoscenza del marchio.",
      de: 'Profis durch und durch. Ich habe ein Auto zur Ankaufsuntersuchung gebracht und sie haben einen sehr schweren versteckten Mangel entdeckt. Vom ersten Mitarbeiter bis zum Inhaber zeigen alle eine enorm hohe Kenntnis der Marke.',
      ca: "Uns professionals de cap a peus. Vaig portar un cotxe a una revisió precompra i van detectar un vici ocult molt greu. Des del primer empleat fins al propietari demostren un nivell altíssim de coneixement de la marca.",
    },
  },
  {
    autor: 'Théo Garrouste',
    meta: '4 reseñas · 1 foto',
    fecha: '2026-08',
    estrellas: 5,
    texto: 'Dejé un 997 para un mantenimiento clásico, y desafortunadamente la correa accesoria se rompió durante una prueba en su taller. Jordi gestionó la situación de forma muy profesional y justa para ambas partes. Gracias por su ayuda y comprensión. Volveré y lo recomiendo.',
    respondida: true,
  },
  {
    autor: 'Frank Hoogeboom',
    fecha: '2026-08',
    estrellas: 5,
    texto: 'Un concesionario Porsche al que acudo con muchísimo gusto y en el que estoy realmente satisfecho. Es una auténtica empresa familiar, y eso se nota en todos los',
    truncada: true,
  },
  {
    autor: 'Sportback 20',
    meta: 'Local Guide · 23 reseñas · 17 fotos',
    fecha: '2021-10',
    estrellas: 5,
    texto: 'Grandes profesionales y mejores personas. Sin duda un taller especialista Porsche de referencia. Jordi y su equipo se implican al máximo para ayudar en cualquier problema, por importante que sea. Un 10!',
    respondida: true,
  },
  {
    autor: 'Richard Verburg',
    meta: '5 reseñas',
    fecha: '2025-10',
    estrellas: 5,
    texto: 'Fantastic experience with the Valentin Motors is what I can say. They are very professional. Their work is very detailed and at a level you would expect when you want to have work done on your Porsche. Prices are good, they are always available and very helpful! Keep up the good work',
    respondida: true,
    idioma: 'en',
  },
  {
    autor: 'Francesc Serrate',
    meta: '8 reseñas',
    fecha: '2025-10',
    estrellas: 5,
    texto: 'PROFESIONALES AL 100 x 100. He tenido un problema eléctrico en un 911 que solo ellos han sido capaces de resolver. No solo eso sino que estuvieron más de 1h asesorándome del mantenimiento',
    truncada: true,
    respondida: true,
  },
  {
    autor: 'Jordi Arquer',
    meta: '4 reseñas · 1 foto',
    fecha: '2026-03',
    estrellas: 5,
    texto: 'Trato impecable en la venta y post venta de mi 911. La profesionalidad con la que Jordi y su equipo tratan al cliente es excelente. Recomiendo Valentín Motors al 100%.',
    respondida: true,
  },
];

/** Frases de "hace cuanto" de un idioma (salen de src/datos/home.ts). */
export interface FrasesHace {
  semanas: string; mes: string; meses: (n: number) => string;
  ano: string; anos: (n: number) => string;
}

/** "Hace 2 meses", "Hace un año"... como Google, contado desde el build. */
export function haceCuanto(fecha: string, frases: FrasesHace, hoy = new Date()): string {
  const [a, m] = fecha.split('-').map(Number);
  const meses = (hoy.getFullYear() - a) * 12 + (hoy.getMonth() + 1 - m);
  if (meses < 1) return frases.semanas;
  if (meses === 1) return frases.mes;
  if (meses < 12) return frases.meses(meses);
  const anos = Math.floor(meses / 12);
  return anos === 1 ? frases.ano : frases.anos(anos);
}

/** El "4 reseñas · 1 foto" de Google, en otro idioma. "Local Guide" se queda. */
export function metaResena(meta: string, frases: { resenas: (n: number) => string; fotos: (n: number) => string }): string {
  return meta
    .replace(/(\d+) reseñas?/, (_, n) => frases.resenas(Number(n)))
    .replace(/(\d+) fotos?/, (_, n) => frases.fotos(Number(n)));
}
