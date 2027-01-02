import { withBase } from './site';

export type Lang = 'en' | 'es';

/** EN path → ES path (both with trailing slash). */
export const PATH_PAIRS: Record<string, string> = {
  '/': '/es/',
  '/whats-on/': '/es/partidos/',
  '/wednesday-1-euro-shots-madrid/': '/es/miercoles-chupitos-1-euro/',
  '/sports-bar-madrid/': '/es/bar-deportivo-madrid/',
  '/visit/': '/es/visitar/',
  '/gallery/': '/es/galeria/',
  '/contact/': '/es/contacto/',
  '/privacy/': '/es/privacidad/',
  '/premier-league-pub-madrid/': '/es/premier-league-pub-madrid/',
  '/champions-league-bar-madrid/': '/es/champions-league-bar-madrid/',
  '/international-students-pub-madrid/': '/es/estudiantes-internacionales/',
  '/erasmus-welcome-madrid-january-2027/': '/es/bienvenida-erasmus-madrid-enero-2027/',
  '/about/': '/es/sobre-dubliners/',
  '/irish-pub-near-plaza-mayor/': '/es/pub-irlandes-plaza-mayor/',
  '/nfl-madrid/': '/es/nfl-madrid/',
  '/el-clasico-madrid/': '/es/ver-el-clasico-madrid/',
  '/menu/': '/es/carta/',
  '/nfl-sunday-madrid-guide/': '/es/guia-domingo-nfl-madrid/',
  '/brighton-fans-madrid/': '/es/aficionados-brighton-madrid/',
  '/night-out-near-sol-madrid/': '/es/noche-cerca-de-sol/',
  '/oktoberfest-madrid-2026/': '/es/oktoberfest-madrid-2026/',
  '/ireland-rugby-madrid/': '/es/rugby-irlanda-madrid/',
  '/six-nations-madrid/': '/es/seis-naciones-madrid/',
  '/st-patricks-day-wednesday-17-march-2027-sol/': '/es/san-patricio-miercoles-17-marzo-2027-sol/',
  '/new-years-eve-sol-madrid/': '/es/nochevieja-sol-madrid/',
  '/halloween-madrid-2026/': '/es/halloween-madrid-2026/',
  '/thanksgiving-madrid/': '/es/thanksgiving-madrid/',
  '/4-bars-one-fan-weekend/': '/es/cuatro-bares-fin-de-semana/',
  '/where-to-watch-nfl-madrid/': '/es/donde-ver-nfl-madrid/',
  '/sunday-sports-sol/': '/es/deportes-domingo-sol/',
  '/nfl-madrid-four-sister-bars/': '/es/nfl-madrid-cuatro-bares-hermanos/',
  '/saturday-sunday-sol-four-bars/': '/es/sabado-domingo-sol-cuatro-bares/',
  '/saturday-in-sol-today/': '/es/sabado-en-sol-hoy/',
  '/nfl-fans-madrid-this-saturday/': '/es/fin-de-semana-nfl-ya-se-vive/',
  '/saturday-night-sol-valencia-real-madrid/': '/es/sabado-noche-sol-valencia-real-madrid/',
  '/before-after-bengals-falcons-sol/': '/es/antes-despues-bengals-falcons-sol/',
  '/sunday-nfl-near-sol-8-nov/': '/es/nfl-domingo-cerca-sol-8-nov/',
  '/four-corner-opens-sunday-1400/': '/es/four-corner-abre-domingo-1400/',
  '/atletico-barcelona-sol-8-nov/': '/es/atletico-barcelona-sol-8-nov/',
  '/afternoon-evening-nfl-sol-8-nov/': '/es/nfl-tarde-noche-sol-8-nov/',
  '/nfl-visitors-sol-atletico-barcelona/': '/es/visitantes-nfl-sol-atletico-barcelona/',
  '/gather-sol-atletico-barcelona-sunday/': '/es/quedada-sol-atletico-barcelona-domingo/',
  '/meetup-1800-pasaje-matheu-espoz-mina/': '/es/quedada-1800-pasaje-matheu-espoz-mina/',
  '/walk-sol-four-sister-bars/': '/es/andar-sol-cuatro-bares-hermanos/',
  '/nfl-weekend-madrid-screens-only/': '/es/fin-semana-nfl-madrid-en-pantalla/',
  '/international-nfl-fans-near-sol/': '/es/aficionados-nfl-internacionales-sol/',
  '/which-sister-bar-sunday-sol/': '/es/que-bar-hermano-domingo-sol/',
  '/tonight-valencia-then-sunday-sol/': '/es/esta-noche-valencia-luego-domingo-sol/',
  '/sunday-nfl-slate-stay-in-sol/': '/es/parrilla-nfl-domingo-quedarse-sol/',
  '/pick-sunday-nfl-clock-sol/': '/es/elige-reloj-nfl-domingo-sol/',
  '/after-valencia-late-sol/': '/es/despues-valencia-madrugada-sol/',
  '/sunday-lunch-then-screens-sol/': '/es/comida-domingo-luego-pantallas-sol/',
  '/redzone-sunday-sol-dubliners/': '/es/redzone-domingo-sol-dubliners/',
  '/premier-league-sunday-sol-8-nov/': '/es/premier-league-domingo-sol-8-nov/',
  '/english-football-1500-sol-8-nov/': '/es/futbol-ingles-1500-sol-8-nov/',
  '/man-utd-villa-sol-8-nov/': '/es/man-utd-villa-sol-8-nov/',
  '/meetup-over-hold-espoz-mina-2100/': '/es/quedada-cerrada-espoz-mina-2100/',
  '/after-tonight-sunday-starts-victoria-6/': '/es/despues-esta-noche-domingo-victoria-6/',
  '/sol-metro-2100-which-saturday-door/': '/es/metro-sol-2100-que-puerta-sabado/',
  '/english-tourists-saturday-hours-until-premier/': '/es/turistas-ingleses-horas-sabado-hasta-premier/',
  '/hop-two-streets-last-pint-after-derby/': '/es/saltar-dos-calles-ultima-pinta-despues-derbi/',
  '/fifteen-hours-sol-until-four-corner-1400/': '/es/quince-horas-sol-hasta-four-corner-1400/',
  '/from-sol-hotel-first-sunday-street-victoria-6/': '/es/del-hotel-sol-primera-calle-domingo-victoria-6/',
  '/wake-sol-sunday-premier-block-which-door/': '/es/despierta-sol-bloque-premier-que-puerta/',
  '/barajas-small-hours-into-sol-until-1400/': '/es/barajas-madrugada-a-sol-hasta-1400/',
  '/two-streets-all-day-premier-nfl-atleti/': '/es/dos-calles-todo-el-dia-premier-nfl-atleti/',
  '/first-metro-into-sol-sunday-station-to-door/': '/es/primer-metro-a-sol-domingo-estacion-a-puerta/',
  '/brighton-ipswich-1500-sol-skip-liverpool-chelsea-united/': '/es/brighton-ipswich-1500-sol-sin-liverpool-chelsea-united/',
  '/plaza-mayor-arcade-downhill-sol-doors-before-1400/': '/es/plaza-mayor-soportales-cuesta-abajo-puertas-sol-antes-1400/',
  '/espoz-mina-7-two-doors-split-premier-then-nfl/': '/es/espoz-mina-7-dos-puertas-reparte-premier-luego-nfl/',
  '/atocha-cercanias-one-stop-into-sol-doors-before-1400/': '/es/atocha-cercanias-una-parada-a-sol-puertas-antes-1400/',
  '/glass-arcade-matheu-4-first-pint-before-sunday-kickoff/': '/es/galeria-acristalada-matheu-4-primera-pinta-antes-saque-domingo/',
  '/callao-preciados-shop-south-sol-doors-before-1400/': '/es/callao-preciados-compras-sur-puertas-sol-antes-1400/',
  '/oreillys-table-three-hours-until-victoria-6-1400/': '/es/mesa-oreillys-tres-horas-hasta-victoria-6-1400/',
  '/last-hour-before-four-corner-1400/': '/es/ultima-hora-antes-four-corner-1400/',
  '/tirso-anton-martin-north-sol-doors-before-1400/': '/es/tirso-anton-martin-norte-puertas-sol-antes-1400/',
  '/from-bernabeu-exit-to-four-sol-doors/': '/es/salida-bernabeu-a-las-cuatro-puertas-sol/',
  '/after-madrid-game-continue-four-open-doors/': '/es/despues-madrid-game-seguir-cuatro-puertas-abiertas/',
  '/already-in-sol-during-madrid-game-four-open-doors/': '/es/ya-en-sol-durante-madrid-game-cuatro-puertas-abiertas/',
  '/bengals-falcons-split-two-doors-espoz-mina-7/': '/es/bengals-falcons-reparte-dos-puertas-espoz-mina-7/',
  '/stay-after-united-villa-1730-four-open-doors/': '/es/quedarse-despues-united-villa-1730-cuatro-puertas-abiertas/',
  '/evening-metro-gran-via-sevilla-to-open-sol-doors/': '/es/metro-tarde-gran-via-sevilla-a-puertas-sol-abiertas/',
  '/nfl-on-now-1900-then-hop-atleti-2100/': '/es/nfl-en-pantalla-ahora-1900-luego-saltar-atleti-2100/',
  '/standing-in-sol-square-last-metres-to-1900-doors/': '/es/en-plaza-sol-ultimos-metros-a-puertas-1900/',
  '/atleti-barca-kickoff-now-four-open-sol-doors/': '/es/atleti-barca-saque-ahora-cuatro-puertas-sol-abiertas/',
  '/stay-after-atleti-2100-late-nfl-2205-2225/': '/es/quedarse-despues-atleti-2100-nfl-tarde-2205-2225/',
  '/late-nfl-on-now-2205-2225-four-open-sol-doors/': '/es/nfl-tarde-en-pantalla-ahora-2205-2225-cuatro-puertas-sol/',
  '/last-metro-cercanias-out-of-sol-after-2300/': '/es/ultimo-metro-cercanias-salida-sol-despues-2300/',
  '/indoor-pint-when-plaza-mayor-is-wet/': '/es/pinta-interior-cuando-plaza-mayor-esta-mojada/',
  '/from-the-prado-steps-to-espoz-mina-7/': '/es/desde-las-escaleras-del-prado-a-espoz-mina-7/',
  '/english-at-the-bar-after-you-land/': '/es/ingles-en-barra-despues-de-aterrizar/',
  '/gran-via-curtain-down-then-espoz-mina-7/': '/es/bajada-del-telon-gran-via-luego-espoz-mina-7/',
  '/if-you-asked-for-soccer-near-sol/': '/es/si-pediste-soccer-futbol-cerca-de-sol/',
  '/tuesday-in-the-barragan-tailor-shop-near-sol/': '/es/martes-en-la-sastreria-barragan-junto-a-sol/',
  '/mixed-language-birthday-table-near-sol/': '/es/mesa-cumpleanos-idiomas-mezclados-junto-a-sol/',
  '/afternoon-pint-before-tomorrows-class-near-sol/': '/es/pinta-de-tarde-antes-de-clase-manana-junto-a-sol/',
  '/sunday-without-stadium-ticket-near-sol/': '/es/domingo-sin-entrada-estadio-junto-a-sol/',
  '/royal-palace-opera-walk-to-espoz-mina-7/': '/es/paseo-palacio-real-opera-hasta-espoz-mina-7/',
  '/zalgiris-fans-madrid/': '/es/aficionados-zalgiris-madrid/',
  '/viking-fans-madrid/': '/es/aficionados-viking-madrid/',
  '/psv-fans-madrid/': '/es/aficionados-psv-madrid/',
  '/sol-christmas-lights-evening-walk/': '/es/paseo-luces-navidad-sol-desde-21-nov/',
  '/czechia-spain-nations-league-thursday-sol/': '/es/republica-checa-espana-nations-league-jueves-sol/',
  '/thursday-12-november-2045-then-2100-basketball-sol/': '/es/jueves-12-noviembre-2045-luego-2100-baloncesto-sol/',
  '/friday-20-november-2015-2030-euroleague-travel-night-sol/': '/es/viernes-20-noviembre-2015-2030-euroleague-noche-viaje-sol/',
  '/plaza-mayor-december-christmas-market-pint-near-sol/': '/es/diciembre-mercadillo-navidad-plaza-mayor-pinta-junto-sol/',
  '/after-sol-christmas-lights-plans-december/': '/es/planes-despues-luces-navidad-sol-diciembre/',
  '/christmas-week-afternoon-drinks-sol/': '/es/tardeo-copas-navidad-junto-sol/',
  '/christmas-eve-oconnells-sol-24-december/': '/es/nochebuena-oconnells-sol-24-diciembre/',
  '/live-sport-weekend-18-21-december-sol/': '/es/deporte-vivo-fin-de-semana-18-21-diciembre-sol/',
  '/virtus-bologna-real-madrid-tuesday-night-sol-22-december/': '/es/virtus-bologna-real-madrid-martes-noche-sol-22-diciembre/',
  '/nfl-christmas-day-friday-25-december-sol/': '/es/nfl-navidad-viernes-25-diciembre-sol/',
  '/premier-league-boxing-day-saturday-26-december-sol/': '/es/premier-boxing-day-sabado-26-diciembre-sol/',
  '/premier-league-tuesday-wednesday-29-30-december-sol/': '/es/premier-martes-miercoles-29-30-diciembre-sol/',
  '/copa-del-rey-round-of-16-january-meeting-point-sol/': '/es/copa-rey-octavos-enero-punto-encuentro-sol/',
  '/champions-cup-round-3-leinster-munster-madrid/': '/es/champions-cup-ronda-3-leinster-munster-madrid/',
  '/champions-cup-round-3-leinster-munster-madrid/leinster-pau-saturday-meeting-point/':
    '/es/champions-cup-ronda-3-leinster-munster-madrid/leinster-pau-sabado-punto-de-encuentro/',
  '/champions-cup-round-3-leinster-munster-madrid/bordeaux-munster-sunday-meeting-point/':
    '/es/champions-cup-ronda-3-leinster-munster-madrid/burdeos-munster-domingo-punto-de-encuentro/',
  '/champions-cup-round-3-leinster-munster-madrid/rugby-weekend-9-10-january-sol/':
    '/es/champions-cup-ronda-3-leinster-munster-madrid/fin-de-semana-rugby-9-10-enero-sol/',
  '/champions-cup-round-4-leinster-munster-madrid/': '/es/champions-cup-ronda-4-leinster-munster-madrid/',
  '/college-football-saturday-19-december-meeting-point-sol/': '/es/futbol-americano-universitario-sabado-19-diciembre-punto-encuentro-sol/',
  '/irish-rugby-fans-madrid-saturday-21-nov/': '/es/rugby-irlanda-21-noviembre-puerta-del-sol/',
  '/rm-fem-inter-wednesday-madrid/': '/es/rm-fem-inter-miercoles-madrid/',
  '/tottenham-arsenal-sunday-6-december-sol/': '/es/tottenham-arsenal-domingo-6-diciembre-sol/',
  '/chelsea-liverpool-saturday-lunchtime-sol-5-december/': '/es/chelsea-liverpool-sabado-mediodia-sol-5-diciembre/',
  '/sevilla-malaga-monday-night-laliga-sol-7-december/': '/es/sevilla-malaga-lunes-noche-laliga-sol-7-diciembre/',
  '/barcelona-manchester-city-champions-tuesday-8-december-sol/': '/es/barcelona-manchester-city-champions-martes-8-diciembre-sol/',
  '/arsenal-real-madrid-champions-wednesday-9-december-sol/': '/es/arsenal-real-madrid-champions-miercoles-9-diciembre-sol/',
  '/manchester-city-chelsea-saturday-evening-sol-12-december/': '/es/manchester-city-chelsea-sabado-tarde-sol-12-diciembre/',
  '/atletico-real-sociedad-meeting-point-sol-16-january/':
    '/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/',
};

const ES_TO_EN: Record<string, string> = Object.fromEntries(
  Object.entries(PATH_PAIRS).map(([en, es]) => [es, en]),
);

export function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  const p = path.startsWith('/') ? path : `/${path}`;
  return p.endsWith('/') ? p : `${p}/`;
}

export function detectLang(path: string): Lang {
  return normalizePath(path).startsWith('/es/') ? 'es' : 'en';
}

/** Paired path in the other language (falls back to that locale's home). */
export function alternatePath(path: string): string {
  const p = normalizePath(path);
  if (p.startsWith('/es/')) {
    return ES_TO_EN[p] || '/';
  }
  return PATH_PAIRS[p] || '/es/';
}

export function hreflangFor(path: string): { en: string; es: string } {
  const p = normalizePath(path);
  if (p.startsWith('/es/')) {
    const en = ES_TO_EN[p] || '/';
    return { en, es: p };
  }
  const es = PATH_PAIRS[p] || '/es/';
  return { en: p, es };
}

export { HOURS_ES } from './data/hours';

const WEEKDAY_ES = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] as const;
const MONTH_ES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] as const;

/** Format YYYY-MM-DD as Spanish short day label, e.g. "mié 16 sep". */
export function whenLabelEs(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const wd = WEEKDAY_ES[dt.getUTCDay()];
  const mon = MONTH_ES[m - 1];
  return `${wd} ${d} ${mon}`;
}

export type NavLink = { href: string; label: string };

export function navLinks(lang: Lang): NavLink[] {
  if (lang === 'es') {
    return [
      { href: '/es/', label: 'Inicio' },
      { href: '/es/sobre-dubliners/', label: 'Historia' },
      { href: '/es/partidos/', label: 'Partidos' },
      { href: '/es/carta/', label: 'Carta' },
      { href: '/es/miercoles-chupitos-1-euro/', label: 'Miércoles' },
      { href: '/es/visitar/', label: 'Visitar' },
      { href: '/es/galeria/', label: 'Galería' },
      { href: '/es/contacto/', label: 'Contacto' },
    ];
  }
  return [
    { href: '/', label: 'Home' },
    { href: '/about/', label: 'About' },
    { href: '/whats-on/', label: "What's on" },
    { href: '/menu/', label: 'Menu' },
    { href: '/wednesday-1-euro-shots-madrid/', label: 'Wednesday' },
    { href: '/visit/', label: 'Visit' },
    { href: '/gallery/', label: 'Gallery' },
    { href: '/contact/', label: 'Contact' },
  ];
}

export function t(lang: Lang) {
  if (lang === 'es') {
    return {
      contact: 'Contacto',
      directions: 'Cómo llegar',
      menu: 'Menú',
      explore: 'Explorar',
      hours: 'Horario',
      openingHours: 'Horarios',
      skip: 'Saltar al contenido principal',
      fineprint: 'Dubliners Madrid · Calle de Espoz y Mina 7 · Madrid',
      tagline: 'Dubliners Madrid',
      home: 'Inicio',
      whatsOn: 'Partidos',
      wednesday: 'Miércoles chupitos a 1 €',
      privacy: 'Privacidad',
      about: 'Sobre Dubliners',
      visitHours: 'Visitar / horario',
      sportsBar: 'Bar deportivo Madrid',
      watchFootball: 'Ver fútbol en Madrid',
      premierLeague: 'Pub Premier League',
      champions: 'Bar Champions League',
      nearSol: 'Bar de fútbol cerca de Sol',
      students: 'Estudiantes internacionales',
      jsonLdDescription:
        'Pub irlandés de Madrid en la antigua sastrería Barragán (1885), junto a la Puerta del Sol, que conserva su techo pintado original. NFL y deporte americano, rugby y fútbol en nuestras pantallas, abierto cada día desde las 12:00 y con público internacional y personal que habla inglés. Calle de Espoz y Mina 7, Madrid.',
      jsonLdSlogan: 'Donde antes se cosían trajes, hoy se tejen historias.',
    };
  }
  return {
    contact: 'Contact',
    directions: 'GET DIRECTIONS',
    menu: 'Menu',
    explore: 'Explore',
    hours: 'Hours',
    openingHours: 'Opening hours',
    skip: 'Skip to main content',
    fineprint: 'Dubliners Madrid · Calle de Espoz y Mina 7 · Madrid',
    tagline: 'Dubliners Madrid',
    home: 'Home',
    whatsOn: "What's on",
    wednesday: 'Wednesday €1 shots',
    privacy: 'Privacy',
    about: 'About',
    visitHours: 'Visit / hours',
    sportsBar: 'Sports bar Madrid',
    watchFootball: 'Watch football Madrid',
    premierLeague: 'Premier League pub',
    champions: 'Champions League bar',
    nearSol: 'Football bar near Sol',
    students: 'International students',
    jsonLdDescription:
      'Irish pub in Madrid in the former Barragán tailor shop (1885), just off Puerta del Sol, keeping its original painted ceiling. NFL and American sports, rugby and football on our screens, open daily from 12:00, with an international crowd and English-speaking staff. Calle de Espoz y Mina 7, Madrid.',
    jsonLdSlogan: 'Where suits were once made, stories are now shared.',
  };
}

export function homeHref(lang: Lang): string {
  return withBase(lang === 'es' ? '/es/' : '/');
}
