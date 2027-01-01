/**
 * New Year’s Eve 2026 / Nochevieja 2026 — practical guide near Puerta del Sol.
 * Single block for /new-years-eve-sol-madrid/ and /es/nochevieja-sol-madrid/.
 *
 * Archived 1 Jan 2027 (event night 31 Dec 2026). Same URLs; past tense; no Event
 * JSON-LD. Hub cards hide at Madrid midnight after the event night — not at the
 * end of 1 Jan from the "31 Dec → 1 Jan" label (`until` is inclusive).
 *
 * Confirmed about Dubliners that night: the pub was open. Nothing else
 * (hours, prices, food, party extras, tickets). Do not invent data.
 *
 * CITY.deviceUrl: set this when Madrid City Council publishes the NYE 2026
 * traffic / access plan (usually late December). Until then the warning
 * links to the madrid.es home, as the copy already does.
 *
 * Hide instants = overnightEventHide('2026-12-31') in timedEvents.ts.
 */
export const NYE_GUIDE_EN = '/new-years-eve-sol-madrid/';
export const NYE_GUIDE_ES = '/es/nochevieja-sol-madrid/';

/** Event night (Europe/Madrid). Not 1 Jan from the display range. */
export const NYE_EVENT_NIGHT = '2026-12-31';
export const NYE_SHOW_UNTIL = '2026-12-31';
export const NYE_ENDS_AT = '2027-01-01T00:00:00+01:00';

export const NYE_MAPS_DIR =
  'https://www.google.com/maps/dir/?api=1&destination=Dubliners+Madrid&destination_place_id=ChIJLdKNhYAoQg0RE6Nxotwa1zw';

export const NYE_CITY = {
  madridHome: 'https://www.madrid.es/',
  metroHome: 'https://www.metromadrid.es/',
  /** Specific Ayuntamiento NYE 2026 plan page, when it exists. */
  deviceUrl: null as string | null,
} as const;

export function nyeCityDeviceHref(): string {
  return NYE_CITY.deviceUrl || NYE_CITY.madridHome;
}

export const NYE_METRO_ALTERNATIVES = [
  { name: 'Sevilla', lines: 'L2' },
  { name: 'Ópera', lines: 'L2, L5, R' },
  { name: 'Tirso de Molina', lines: 'L1' },
  { name: 'Antón Martín', lines: 'L1' },
  { name: 'Callao', lines: 'L3, L5' },
  { name: 'Gran Vía', lines: 'L1, L5' },
] as const;

/** Card on /whats-on/ and /es/partidos/ (LinkHub). Hidden at 2027-01-01 00:00 Europe/Madrid. */
export const NYE_LINK = {
  href: NYE_GUIDE_EN,
  hrefEs: NYE_GUIDE_ES,
  labelEn: 'New Year’s Eve near Sol',
  labelEs: 'Nochevieja junto a Sol',
  noteEn: '31 Dec 2026 → 1 Jan 2027 · practical guide',
  noteEs: '31 dic 2026 → 1 ene 2027 · guía práctica',
  until: NYE_SHOW_UNTIL,
  endsAt: NYE_ENDS_AT,
} as const;

export type NyeFaq = { q: string; a: string };

export type NyeCopy = {
  title: string;
  description: string;
  breadcrumb: string;
  h1: string;
  lead: string;
  kicker: string;
  finishedNote: string;
  finishedCta: string;
  directionsCta: string;
  infoCta: string;
  infoHref: string;
  openHeading: string;
  openBody: string;
  beforeAfterHeading: string;
  beforeAfterIntro: string;
  beforeTitle: string;
  beforeBody: string;
  afterTitle: string;
  afterBody: string;
  walkHeading: string;
  walkIntro: string;
  walkSolTitle: string;
  walkSolSteps: readonly string[];
  walkPlazaTitle: string;
  walkPlazaSteps: readonly string[];
  walkAlcalaTitle: string;
  walkAlcalaSteps: readonly string[];
  metroHeading: string;
  metroIntro: string;
  metroSolNote: string;
  metroAltIntro: string;
  warningHeading: string;
  warningBeforeMadrid: string;
  warningMadridAnchor: string;
  warningBetween: string;
  warningMetroAnchor: string;
  warningAfter: string;
  mapHeading: string;
  mapTitle: string;
  faqHeading: string;
  faqs: readonly NyeFaq[];
  langSwitchPrefix: string;
  langSwitchLabel: string;
  whatsOnHref: string;
  whatsOnLabel: string;
  imgAlt: string;
};

export const NYE_COPY: { en: NyeCopy; es: NyeCopy } = {
  en: {
    title: 'New Year’s Eve 2026 near Puerta del Sol, Madrid | Dubliners',
    description:
      'Practical guide for New Year’s Eve 2026 by Puerta del Sol: Dubliners is open that night at Calle de Espoz y Mina 7. Walking from Sol, Plaza Mayor and Alcalá/Sevilla, nearby Metro, and traffic notes.',
    breadcrumb: 'New Year’s Eve near Sol',
    h1: 'New Year’s Eve 2026 near Puerta del Sol',
    lead:
      'Dubliners Irish Pub, Calle de Espoz y Mina 7, next to Puerta del Sol, was open on New Year’s Eve — 31 December 2026 into 1 January 2027. This is a practical guide for before and after the campanadas in the square.',
    kicker: '31 Dec 2026 → 1 Jan 2027 · Puerta del Sol · Espoz y Mina 7',
    finishedNote: 'New Year’s Eve 2026 has finished —',
    finishedCta: 'see what’s on next at Dubliners',
    directionsCta: 'Get directions',
    infoCta: 'Request information',
    infoHref: '/contact/#request-information',
    openHeading: 'Dubliners was open on New Year’s Eve',
    openBody:
      'Dubliners was open on New Year’s Eve. The door is at Calle de Espoz y Mina 7, 28012 Madrid, just off Puerta del Sol.',
    beforeAfterHeading: 'Before and after the campanadas',
    beforeAfterIntro:
      'The campanadas at Puerta del Sol were the public New Year moment in the square. Dubliners sits on the next street, so it worked as a meeting point before you went into the square and a place to regroup afterwards.',
    beforeTitle: 'Before',
    beforeBody:
      'Give yourself time to reach the centre: the streets around Sol get busy. Agree a meeting point near Sol with your group — the green Dubliners neon at Espoz y Mina 7 is easy to spot from the square side.',
    afterTitle: 'After',
    afterBody:
      'The square and the streets around it stayed busy after the campanadas. Dubliners is just off the plaza, on Calle de Espoz y Mina, if you want a fixed door to come back to.',
    walkHeading: 'How to get to Espoz y Mina 7 on foot',
    walkIntro:
      'No journey times here — follow the streets. Look for the green Dubliners neon at number 7.',
    walkSolTitle: 'From Puerta del Sol',
    walkSolSteps: [
      'Leave the square toward Carrera de San Jerónimo / Sevilla.',
      'Turn into Calle de Espoz y Mina.',
      'Dubliners is at number 7.',
    ],
    walkPlazaTitle: 'From Plaza Mayor',
    walkPlazaSteps: [
      'Leave Plaza Mayor toward Calle Mayor and walk to Puerta del Sol.',
      'From Sol, take Calle de Espoz y Mina toward Carrera de San Jerónimo / Sevilla.',
      'Look for the green Dubliners neon at number 7.',
    ],
    walkAlcalaTitle: 'From Calle de Alcalá / Sevilla',
    walkAlcalaSteps: [
      'From Calle de Alcalá and Metro Sevilla, follow the signs and police directions during the celebrations on 30 and 31 December.',
      'Use Get directions to reach Dubliners at Calle de Espoz y Mina 7. Walking access may change.',
    ],
    metroHeading: 'Metro during the New Year celebrations',
    metroIntro:
      'Sol Metro station closed during the celebrations on 30 and 31 December. Consider Sevilla (L2) and follow the signs and police directions; walking access may change. These stations are nearby alternatives (names and lines only):',
    metroSolNote: 'Sol (L1, L2, L3) — closed during the celebrations on 30 and 31 December 2026.',
    metroAltIntro: 'Nearby alternatives:',
    warningHeading: 'Traffic and access around Sol',
    warningBeforeMadrid:
      'Traffic cuts and access restrictions around Sol were in place on New Year’s Eve, and Sol Metro station closed during the celebrations on 30 and 31 December. Check the arrangements on ',
    warningMadridAnchor: 'madrid.es',
    warningBetween: ' (Madrid City Council) and on ',
    warningMetroAnchor: 'metromadrid.es',
    warningAfter: '.',
    mapHeading: 'Map',
    mapTitle: 'Google Map — Dubliners Madrid, Espoz y Mina 7',
    faqHeading: 'FAQ',
    faqs: [
      {
        q: 'Was Dubliners open on New Year’s Eve 2026?',
        a: 'Yes. Dubliners was open on New Year’s Eve (31 December 2026 into 1 January 2027), at Calle de Espoz y Mina 7, next to Puerta del Sol.',
      },
      {
        q: 'Where should we meet near Sol?',
        a: 'Agree a meeting point near the square. Dubliners is at Calle de Espoz y Mina 7 — green neon at number 7, just off Puerta del Sol.',
      },
      {
        q: 'How do I get to Espoz y Mina 7?',
        a: 'On foot from Puerta del Sol, Plaza Mayor or Calle de Alcalá / Sevilla, following the streets above. Use Get directions for a Google Maps walking route.',
      },
      {
        q: 'Which Metro stations can I use if Sol has restrictions?',
        a: 'Sevilla (L2), Ópera (L2, L5, R), Tirso de Molina (L1), Antón Martín (L1), Callao (L3, L5) and Gran Vía (L1, L5). Check metromadrid.es before you travel.',
      },
    ],
    langSwitchPrefix: 'En español:',
    langSwitchLabel: 'Nochevieja 2026 junto a Sol',
    whatsOnHref: '/whats-on/',
    whatsOnLabel: 'What’s On',
    imgAlt: 'Dubliners at night on Calle de Espoz y Mina 7, next to Puerta del Sol',
  },
  es: {
    title: 'Nochevieja 2026 junto a la Puerta del Sol, Madrid | Dubliners',
    description:
      'Guía práctica para la Nochevieja 2026 junto a la Puerta del Sol: Dubliners abre esa noche en Calle de Espoz y Mina 7. A pie desde Sol, Plaza Mayor y Alcalá/Sevilla, metro cercano y notas de tráfico.',
    breadcrumb: 'Nochevieja junto a Sol',
    h1: 'Nochevieja 2026 junto a la Puerta del Sol',
    lead:
      'Dubliners Irish Pub, Calle de Espoz y Mina 7, junto a la Puerta del Sol, abrió en Nochevieja — del 31 de diciembre de 2026 al 1 de enero de 2027. Esta es una guía práctica para antes y después de las campanadas en la plaza.',
    kicker: '31 dic 2026 → 1 ene 2027 · Puerta del Sol · Espoz y Mina 7',
    finishedNote: 'La Nochevieja 2026 ha terminado —',
    finishedCta: 'consulta lo próximo en Dubliners',
    directionsCta: 'Cómo llegar',
    infoCta: 'Pedir información',
    infoHref: '/es/contacto/#request-information',
    openHeading: 'Dubliners abrió en Nochevieja',
    openBody:
      'Dubliners abrió en Nochevieja. La puerta está en Calle de Espoz y Mina 7, 28012 Madrid, junto a la Puerta del Sol.',
    beforeAfterHeading: 'Antes y después de las campanadas',
    beforeAfterIntro:
      'Las campanadas de la Puerta del Sol fueron el momento público de año nuevo en la plaza. Dubliners está en la calle de al lado, así que sirvió de punto de encuentro antes de entrar en la plaza y de sitio al que volver después.',
    beforeTitle: 'Antes',
    beforeBody:
      'Llega con tiempo al centro: las calles alrededor de Sol se llenan. Quedad en un punto de encuentro cerca de Sol — el neón verde de Dubliners en Espoz y Mina 7 se ve bien desde el lado de la plaza.',
    afterTitle: 'Después',
    afterBody:
      'La plaza y las calles de alrededor siguieron animadas después de las campanadas. Dubliners está junto a la plaza, en la Calle de Espoz y Mina, si quieres una puerta fija a la que volver.',
    walkHeading: 'Cómo llegar a Espoz y Mina 7 a pie',
    walkIntro:
      'Sin tiempos de trayecto: sigue las calles. Busca el neón verde de Dubliners en el número 7.',
    walkSolTitle: 'Desde la Puerta del Sol',
    walkSolSteps: [
      'Sal de la plaza hacia la Carrera de San Jerónimo / Sevilla.',
      'Entra en la Calle de Espoz y Mina.',
      'Dubliners está en el número 7.',
    ],
    walkPlazaTitle: 'Desde Plaza Mayor',
    walkPlazaSteps: [
      'Sal de Plaza Mayor hacia Calle Mayor y camina hasta la Puerta del Sol.',
      'Desde Sol, toma la Calle de Espoz y Mina hacia la Carrera de San Jerónimo / Sevilla.',
      'Busca el neón verde de Dubliners en el número 7.',
    ],
    walkAlcalaTitle: 'Desde Calle de Alcalá / Sevilla',
    walkAlcalaSteps: [
      'Desde Calle de Alcalá y Metro Sevilla, sigue la señalización y las indicaciones de Policía durante las celebraciones del 30 y 31 de diciembre.',
      'Usa Cómo llegar para ir a Dubliners, en Calle de Espoz y Mina 7. Los accesos a pie pueden cambiar.',
    ],
    metroHeading: 'Metro durante las celebraciones de Nochevieja',
    metroIntro:
      'La estación de Sol cerró durante las celebraciones del 30 y 31. Valora Sevilla (L2) y sigue la señalización y las indicaciones de Policía; los accesos a pie pueden cambiar. Estas estaciones son alternativas cercanas (solo nombres y líneas):',
    metroSolNote: 'Sol (L1, L2, L3) — cerrada durante las celebraciones del 30 y 31 de diciembre de 2026.',
    metroAltIntro: 'Alternativas cercanas:',
    warningHeading: 'Tráfico y acceso en la zona de Sol',
    warningBeforeMadrid:
      'Hubo cortes de tráfico y restricciones de acceso en la zona de Sol en Nochevieja, y la estación de Metro de Sol cerró durante las celebraciones del 30 y 31 de diciembre. Consulta el dispositivo en ',
    warningMadridAnchor: 'madrid.es',
    warningBetween: ' (Ayuntamiento) y en ',
    warningMetroAnchor: 'metromadrid.es',
    warningAfter: '.',
    mapHeading: 'Mapa',
    mapTitle: 'Mapa de Google — Dubliners Madrid, Espoz y Mina 7',
    faqHeading: 'Preguntas frecuentes',
    faqs: [
      {
        q: '¿Dubliners abrió en Nochevieja 2026?',
        a: 'Sí. Dubliners abrió en Nochevieja (del 31 de diciembre de 2026 al 1 de enero de 2027), en Calle de Espoz y Mina 7, junto a la Puerta del Sol.',
      },
      {
        q: '¿Dónde quedamos cerca de Sol?',
        a: 'Quedad en un punto de encuentro cerca de la plaza. Dubliners está en Calle de Espoz y Mina 7 — neón verde en el número 7, junto a la Puerta del Sol.',
      },
      {
        q: '¿Cómo llego a Espoz y Mina 7?',
        a: 'A pie desde la Puerta del Sol, Plaza Mayor o Calle de Alcalá / Sevilla, siguiendo las calles de arriba. Usa Cómo llegar para la ruta a pie en Google Maps.',
      },
      {
        q: '¿Qué estaciones de Metro uso si Sol tiene restricciones?',
        a: 'Sevilla (L2), Ópera (L2, L5, R), Tirso de Molina (L1), Antón Martín (L1), Callao (L3, L5) y Gran Vía (L1, L5). Consulta metromadrid.es antes de salir.',
      },
    ],
    langSwitchPrefix: 'In English:',
    langSwitchLabel: 'New Year’s Eve 2026 near Sol',
    whatsOnHref: '/es/partidos/',
    whatsOnLabel: 'Partidos',
    imgAlt: 'Dubliners de noche en la Calle de Espoz y Mina 7, junto a la Puerta del Sol',
  },
};

export function nyeArticleLd(
  lang: 'en' | 'es',
  pageUrl: string,
): Record<string, unknown> {
  const c = NYE_COPY[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.h1,
    description: c.description,
    inLanguage: lang,
    datePublished: '2026-12-02',
    dateModified: '2027-01-01',
    author: { '@type': 'Organization', name: 'Dubliners Irish Pub', url: 'https://dublinersmadrid.es/' },
    publisher: { '@type': 'Organization', name: 'Dubliners Irish Pub', url: 'https://dublinersmadrid.es/' },
    mainEntityOfPage: pageUrl,
    about:
      lang === 'en'
        ? 'New Year’s Eve 2026 near Puerta del Sol, Madrid'
        : 'Nochevieja 2026 junto a la Puerta del Sol, Madrid',
  };
}

export function nyeFaqLd(lang: 'en' | 'es'): Record<string, unknown> {
  const c = NYE_COPY[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
