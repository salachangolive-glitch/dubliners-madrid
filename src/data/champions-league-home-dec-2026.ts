/**
 * Champions League league phase matchday 6 — home featured (7–13 Dec 2026 window).
 * Kick-offs from uefa.com fixtures list (25 Nov 2026): 18:45 or 21:00 CET (= Madrid in Dec).
 * Home list: Spanish-club focus + high-interest ties; all kick-offs within Dubliners hours (opens 12:00).
 */
export type HomeUclRow = {
  whenLabelEn: string;
  whenLabelEs: string;
  dateKey: string;
  madridTime: string;
  teamsEn: string;
  teamsEs: string;
};

export const UCL_HOME_MD6: HomeUclRow[] = [
  {
    dateKey: '2026-12-08',
    whenLabelEn: 'Tue 8 Dec',
    whenLabelEs: 'Mar 8 dic',
    madridTime: '21:00',
    teamsEn: 'Barcelona vs Manchester City',
    teamsEs: 'Barcelona vs Manchester City',
  },
  {
    dateKey: '2026-12-09',
    whenLabelEn: 'Wed 9 Dec',
    whenLabelEs: 'Mié 9 dic',
    madridTime: '21:00',
    teamsEn: 'Arsenal vs Real Madrid',
    teamsEs: 'Arsenal vs Real Madrid',
  },
  {
    dateKey: '2026-12-09',
    whenLabelEn: 'Wed 9 Dec',
    whenLabelEs: 'Mié 9 dic',
    madridTime: '21:00',
    teamsEn: 'PSV Eindhoven vs Atlético de Madrid',
    teamsEs: 'PSV Eindhoven vs Atlético de Madrid',
  },
  {
    dateKey: '2026-12-09',
    whenLabelEn: 'Wed 9 Dec',
    whenLabelEs: 'Mié 9 dic',
    madridTime: '21:00',
    teamsEn: 'Liverpool vs Porto',
    teamsEs: 'Liverpool vs Porto',
  },
  {
    dateKey: '2026-12-08',
    whenLabelEn: 'Tue 8 Dec',
    whenLabelEs: 'Mar 8 dic',
    madridTime: '21:00',
    teamsEn: 'Manchester United vs RB Leipzig',
    teamsEs: 'Manchester United vs RB Leipzig',
  },
  {
    dateKey: '2026-12-08',
    whenLabelEn: 'Tue 8 Dec',
    whenLabelEs: 'Mar 8 dic',
    madridTime: '21:00',
    teamsEn: 'Bayern München vs Slavia Praha',
    teamsEs: 'Bayern München vs Slavia Praha',
  },
];

export const UCL_HOME_SHOW_FROM = '2026-12-02T23:30:00+01:00';
export const UCL_HOME_SHOW_UNTIL = '2026-12-14T00:00:00+01:00';