# Control · Chiefs vs Chargers, dom 3 ene 2027 02:00, fuera de horario de agenda

- **Qué falló:** la fila «Chiefs vs Chargers», domingo 3 ene 2027 a las 02:00 (hora de Madrid), estaba visible en la agenda de /, /es/, /whats-on/ y /es/partidos/. Ese inicio es la madrugada del sábado 2 al domingo 3. El sábado Dubliners cierra a las 02:30, y la regla de agenda exige que el partido empiece al menos 1 h antes del cierre (último inicio 01:30). A las 02:00 solo quedan 30 min. El filtro del sitio solo oculta inicios posteriores al cierre, por eso la fila pasaba.
- **Quién:** bloque de mañana de Dubliners, viernes 25 dic 2026.
- **Cuándo:** 25 dic 2026, mañana (Europe/Madrid).
- **Evidencia:** curl de las cuatro URL antes del cambio: «Chiefs vs Chargers» presente, data-madrid-time 02:00, data-date-key 2027-01-03. Radar, /workspace/radar/eventos-madrid-2026-12-24.md: «Chiefs–Chargers dom 3 ene 02:00», verificado en nfl.com semana 17. El bloque de mañana del 24 dic ya trató como correctamente ausente el mismo hueco «Commanders–Vikings dom 27 02:00».
- **Causa:** al añadir la NFL J17 el 24 dic (#269) se incluyó el partido de las 02:00. fixtureKickoffBeforeClose compara con el cierre (02:30 el sábado), no con el corte de 1 h antes.
- **Mecanismo:** hideFromAgenda: true en esa fila. No se borra el dato ni se desindexa ninguna URL. Broncos vs Patriots, lun 4 ene 02:20, ya no sale en público porque empieza después del cierre del domingo (02:00).
