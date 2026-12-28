/* Aufräumspiel für „Capybara Buchstaben“. index.html ruft Aufraeumen(...) mit seinen Helfern auf. */
window.Aufraeumen = ({$, TXT, PACK, done, put, inner, capy, say, show, later, home, keep, tone, pling, fanfare, squeak}) => {
/* ---------- Aufräumen ----------
   Jeder Raum hat Aufgaben (Müll, Wäsche, sortieren), geputzt wird zuletzt. Ein Tipp auf den Platz
   (Geschirrspüler, Eimer ...) oder das Bild oben wählt die Aufgabe; wechseln geht jederzeit.
   Antippen: das Ding fliegt an seinen Platz. Ziehen geht auch, dann muss der Platz stimmen.
   Neuer Raum: Eintrag in RAUM (art, orte, plan, lage, fleck), neue Dinge in KRAM. */
const PLAN = {
  muell: 'Jetzt der Müll! Such alles, was in den Müll kommt.', waesche: 'Jetzt die Wäsche. Alles in den Korb!',
  spuel: 'Jetzt das Geschirr. Ab in die Spülmaschine!', regal: 'Jetzt die Vorräte. Ab ins Regal!',
  buch: 'Jetzt die Bücher. Ab ins Regal!', kuschel: 'Jetzt die Kuscheltiere. Ab ins Bett!', tasche: 'Jetzt die Taschen. Ab an den Haken!',
  kissen: 'Jetzt die Kissen. Ab aufs Sofa!', kiste: 'Jetzt das Spielzeug. Ab in die Kiste!', auto: 'Jetzt die Autos. Ab in die Kiste!', stift: 'Jetzt die Stifte. Ab in den Becher!',
  wisch: 'Alles hat seinen Platz! Jetzt wisch die Flecken weg.', saug: 'Alles hat seinen Platz! Jetzt saug den Boden.'
};
for (const k in PLAN) TXT['p' + k] = PLAN[k];
Object.assign(TXT, {
  awahl: 'Welchen Raum räumen wir auf?', awomit: 'Womit fängst du an? Tippe auf den Mülleimer, den Wäschekorb oder etwas anderes!', aspaet: 'Das gehört hierhin! Tippe darauf, dann räumst du das weg.', aerst: 'Geputzt wird zum Schluss. Räum erst alles weg!', anein: 'Das gehört woanders hin.',
  agut: 'Alles blitzeblank! Eins nach dem anderen, und zum Schluss putzen. So geht Aufräumen!'
});
PACK.auf = ['Aufräumen', [...Object.keys(PLAN).map(k => 'p' + k), 'awahl', 'awomit', 'aspaet', 'aerst', 'anein', 'agut']];
const KORB = {box: [16, 432, 100, 92], at: () => [66, 462], s: .4, weg: 1}, EIMER = {box: [262, 432, 84, 92], at: () => [304, 456], s: .3, weg: 1};
const plue = (a, b, ohr) => `${ohr}<ellipse cy="10" rx="15" ry="12" fill="${a}"/><ellipse cx="-9" cy="20" rx="6" ry="4.500" fill="${b}"/><ellipse cx="9" cy="20" rx="6" ry="4.500" fill="${b}"/><circle cy="-6" r="13" fill="${a}"/>`;
const face = `<circle cx="-5" cy="-7" r="2" fill="#3a2010"/><circle cx="5" cy="-7" r="2" fill="#3a2010"/><path d="M-3-1Q0 2 3-1" stroke="#3a2010" stroke-width="1.800" fill="none" stroke-linecap="round"/>`;
const buch = (a, b, t) => `<path d="M-19-13L12-18L20 12L-11 18Z" fill="${b}"/><path d="M-17-11L13-16L20 10L-10 15Z" fill="#fff"/><path d="M-20-15L11-20L19 9L-12 14Z" fill="${a}"/>${t}`;
const kissen = (a, b) => `<path d="M-27-12Q0-20 27-13Q23 2 28 15Q0 21-28 15Q-23 0-27-12Z" fill="${a}"/><path d="M28 15Q0 21-28 15Q-25 8-25 4Q0 14 26 3Q26 9 28 15Z" fill="${b}"/>`;
const wagen = (a, b, x) => `<path d="M-24 8V-3Q-24-7-19-7H-13L-7-17H9L15-7H20Q25-7 25-2V8Z" fill="${a}"/><path d="M-24 8V3H25V8Z" fill="${b}"/><path d="M-9-7L-5-14H0V-7ZM3-7V-14H7L11-7Z" fill="#cdeaf2"/>${x}<circle cx="-13" cy="10" r="8" fill="#26262b"/><circle cx="14" cy="10" r="8" fill="#26262b"/><circle cx="-13" cy="10" r="3.500" fill="#dbe3e6"/><circle cx="14" cy="10" r="3.500" fill="#dbe3e6"/>`;
const stift = (a, b) => `<g transform="rotate(50)"><path d="M-5-20H5V14L0 25L-5 14Z" fill="${a}"/><path d="M1-20H5V14L0 25Z" fill="${b}"/><path d="M-5 14H5L0 25Z" fill="#f7dcaa"/><path d="M-2 20.500H2L0 25Z" fill="${b}"/><rect x="-5" y="-24" width="10" height="6" rx="2" fill="#ff9db0"/></g>`;
const cloth = (a, b) => `<path d="M-19-18Q-2-24 18-18L21 16Q14 24 7 17Q0 25-8 18Q-15 24-21 15Z" fill="${a}"/><path d="M-10-20L-12 18M2-21L3 18M12-19L15 17" stroke="${b}" stroke-width="3" fill="none"/>`;
const bowl = (a, b, c) => `<ellipse cy="-6" rx="22" ry="7" fill="${b}"/>${c}<path d="M-22-6Q0 6 22-6Q20 15 7 17H-7Q-20 15-22-6Z" fill="${a}"/>`;
const KRAM = {
  pfanne: ['Die Pfanne', 'spuel', '<path d="M18 2L42-7" stroke="#3a3a3f" stroke-width="7" stroke-linecap="round"/><ellipse cy="4" rx="26" ry="13" fill="#8b98a0"/><ellipse cy="1" rx="26" ry="12" fill="#c4ccd0"/><ellipse cy="1" rx="21" ry="9" fill="#26262b"/><path d="M-13-1Q-6-6 3-5" stroke="#5a5a64" stroke-width="2.500" fill="none" stroke-linecap="round"/>'],
  topf: ['Der Topf', 'spuel', '<path d="M-25-6H-31M25-6H31" stroke="#8b98a0" stroke-width="6" stroke-linecap="round"/><path d="M-25-10V8Q-25 16-15 16H15Q25 16 25 8V-10Z" fill="#b9c4c9"/><path d="M12-8V16H15Q25 16 25 8V-10Z" fill="#8b98a0"/><ellipse cy="-10" rx="25" ry="8" fill="#e3eaed"/><ellipse cy="-9" rx="20" ry="5.500" fill="#7f8b91"/>'],
  blech: ['Das Muffinblech', 'spuel', '<path d="M-29-13H29L34 13Q34 17 30 17H-30Q-34 17-34 13Z" fill="#8f8674"/><path d="M-29-15H29L33 11H-33Z" fill="#b9af9a"/>' + [-20, 0, 20].map(x => `<ellipse cx="${x * .92}" cy="-8" rx="8" ry="4.500" fill="#6d6555"/><ellipse cx="${x}" cy="4" rx="8.500" ry="5" fill="#6d6555"/>`).join('')],
  blau: ['Die blaue Schüssel', 'spuel', bowl('#26346b', '#1a2450', '<path d="M4-8L18-24" stroke="#b9c4c9" stroke-width="4" stroke-linecap="round"/><ellipse cy="-5" rx="17" ry="4.500" fill="#a3476a"/>')],
  tuerkis: ['Die türkise Schüssel', 'spuel', bowl('#2fb5b8', '#1f858c', '<path d="M-5-8L-18-24" stroke="#e3eaed" stroke-width="4" stroke-linecap="round"/>')],
  teller: ['Die Teller', 'spuel', [10, 5, 0].map(y => `<ellipse cy="${y + 3}" rx="27" ry="9" fill="#c9bda6"/><ellipse cy="${y}" rx="27" ry="9" fill="#fffaf0"/>`).join('') + '<ellipse rx="18" ry="5.500" fill="#efe4d0"/><circle cx="4" cy="0" r="2" fill="#b9732f"/><circle cx="-6" cy="1" r="1.600" fill="#b9732f"/>'],
  muesli: ['Die Müslischale', 'spuel', bowl('#fff3dc', '#d9c7a6', '<ellipse cy="-5" rx="17" ry="4.500" fill="#fff"/><circle cx="-6" cy="-6" r="3" fill="#b9732f"/><circle cx="5" cy="-5" r="3" fill="#8a4f1f"/><path d="M8-8L21-22" stroke="#b9c4c9" stroke-width="4" stroke-linecap="round"/>')],
  tasse: ['Die Tasse', 'spuel', '<path d="M13-6Q26-8 24 4Q22 12 12 9" fill="none" stroke="#e2563f" stroke-width="5"/><path d="M-15-14H15V9Q15 17 7 17H-7Q-15 17-15 9Z" fill="#ef6a50"/><path d="M7-14H15V9Q15 17 7 17H3Q9 6 7-14Z" fill="#c9442f"/><ellipse cy="-14" rx="15" ry="4.500" fill="#fff0e0"/><ellipse cy="-13" rx="11" ry="3" fill="#7a4a26"/>'],
  glas: ['Das Glas', 'spuel', '<path d="M-12-20H12L9 18H-9Z" fill="#dff3f7" fill-opacity=".85" stroke="#86b9c6" stroke-width="2.500" stroke-linejoin="round"/><path d="M-10 2H10L9 17H-8.500Z" fill="#fff"/><path d="M-6-14L-5-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'],
  loeffel: ['Der Löffel', 'spuel', '<g transform="rotate(35)"><path d="M0 0V24" stroke="#8b98a0" stroke-width="5" stroke-linecap="round"/><ellipse cy="-9" rx="8.500" ry="12" fill="#aab6bc"/><ellipse cx="-1.500" cy="-10" rx="5" ry="8" fill="#dbe3e6"/></g>'],
  flasche: ['Die Trinkflasche', 'spuel', '<rect x="-7" y="-31" width="14" height="9" rx="4" fill="#7d6a92"/><path d="M-11-21H11V14Q11 19 6 19H-6Q-11 19-11 14Z" fill="#d9b6e0"/><path d="M4-21H11V14Q11 19 6 19H1Q5 6 4-21Z" fill="#b88cc4"/><path d="M-7-10h5M-7-2h5M-7 6h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'],
  oel: ['Das Öl', 'regal', '<rect x="-4.500" y="-34" width="9" height="8" rx="2" fill="#c0392b"/><path d="M-4-27H4V-17Q11-12 11-4V15Q11 19 7 19H-7Q-11 19-11 15V-4Q-11-12-4-17Z" fill="#55702c"/><rect x="-11" y="-3" width="22" height="14" fill="#fff0cf"/><path d="M0 0Q6 5 0 9Q-6 5 0 0Z" fill="#e5a91d"/>'],
  marmelade: ['Die Marmelade', 'regal', '<rect x="-14" y="-10" width="28" height="28" rx="6" fill="#c4243a"/><rect x="-15" y="-19" width="30" height="10" rx="3" fill="#fff"/><path d="M-15-19h7.500v5h7.500v-5h7.500v5h7.500v5h-7.500v-5h-7.500v5h-7.500v-5h-7.500Z" fill="#ee3b4d"/><rect x="-9" y="-4" width="18" height="13" rx="3" fill="#fff8e6"/><circle cy="2.500" r="4" fill="#ee3b4d"/>'],
  gewuerz: ['Das Gewürz', 'regal', '<rect x="-9" y="-20" width="18" height="8" rx="3" fill="#3a2010"/><rect x="-10" y="-12" width="20" height="30" rx="4" fill="#e8b04a"/><rect x="-10" y="-4" width="20" height="13" fill="#fff8e6"/><path d="M-5 6Q0-6 5-1Q4 6-5 6Z" fill="#4f9a3a"/>'],
  tuch: ['Das Handtuch', 'waesche', cloth('#fdfdfd', '#cfe0e6')],
  lappen: ['Der Lappen', 'waesche', `<g transform="scale(.8)">${cloth('#f6c9a8', '#e09b6a')}</g>`],
  socke: ['Die Socke', 'waesche', '<path d="M-9-20H7V2Q18 6 19 13Q19 18 12 18H-4Q-11 17-10 6Z" fill="#7b3f9e"/><path d="M-9-20H7V-13H-9ZM-9.500-6H7V0H-9.800Z" fill="#ffc42e"/>'],
  papier: ['Das Papier', 'muell', '<path d="M-17-4L-9-16L4-13L14-17L18-2L13 12L1 15L-12 13Z" fill="#fff"/><path d="M-9-16L-3-3L-17-4M4-13L-3-3L1 15M-3-3L18-2M-3-3L-12 13" fill="none" stroke="#c9d2d6" stroke-width="2" stroke-linejoin="round"/>'],
  schale: ['Die Bananenschale', 'muell', '<path d="M-2-18Q4-20 5-13Q18-8 23 9Q12 8 5-2Q8 11 1 18Q-6 10-3-3Q-11 8-23 8Q-18-8-4-12Z" fill="#ffd23c"/><path d="M5-13Q18-8 23 9Q14 0 3-7ZM-3-3Q-11 8-23 8Q-13 2-5-8Z" fill="#e5a91d"/><path d="M-2-18Q4-20 5-14L-3-13Z" fill="#6b431f"/>'],
  tuete: ['Die leere Tüte', 'muell', '<path d="M-15-16L-9-12L-3-17L3-12L9-17L15-13L17 14Q0 20-17 15Z" fill="#ef6a9a"/><path d="M-10-2Q0-9 10-2Q0 8-10-2Z" fill="#fff"/><path d="M9-17L15-13L17 14Q12 16 7 17Z" fill="#c9437a"/>'],
  karton: ['Der alte Karton', 'muell', '<path d="M-20-8L0-16L20-8V12L0 20L-20 12Z" fill="#cf9148"/><path d="M0 0L20-8V12L0 20Z" fill="#a0662c"/><path d="M-20-8L0-16L20-8L0 0Z" fill="#7d4d1f"/><path d="M-20-8L-27-14L-7-21L0-16ZM20-8L27-14L8-21L0-16Z" fill="#e3b878"/>'],
  socke2: ['Die Ringelsocke', 'waesche', '<g transform="scale(-1 1)"><path d="M-9-20H7V2Q18 6 19 13Q19 18 12 18H-4Q-11 17-10 6Z" fill="#fff"/><path d="M-9-20H7V-14H-9ZM-9.300-8H7V-2H-9.700ZM-10 4H9Q15 6 17 9H-10Z" fill="#4a4a55"/></g>'],
  pulli: ['Der grüne Pulli', 'waesche', '<path d="M-10-17Q0-11 10-17L25-5L18 6L12 2V19H-12V2L-18 6L-25-5Z" fill="#2f7a5e"/><path d="M-12 14H12V19H-12ZM-10-17Q0-11 10-17L8-12Q0-7-8-12Z" fill="#1f5743"/>'],
  shirt: ['Das T-Shirt', 'waesche', '<path d="M-10-17Q0-11 10-17L25-7L19 4L12 1V19H-12V1L-19 4L-25-7Z" fill="#f2956c"/><path d="M0-4l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z" fill="#fff0cf"/>'],
  hai: ['Der Hai', 'kuschel', '<path d="M-14 4L-29-8L-25 6L-30 17Z" fill="#1f7fb0"/><path d="M-18 4Q-4-16 18-8Q28-3 27 5Q14 18-4 15Q-14 12-18 4Z" fill="#2f9fd6"/><path d="M27 5Q14 18-4 15Q-14 12-18 4Q4 10 27 5Z" fill="#fff"/><path d="M-2-10L6-22L11-9Z" fill="#1f7fb0"/><path d="M2 12L-3 23L12 13Z" fill="#1f7fb0"/><circle cx="17" cy="-1" r="2.500" fill="#3a2010"/>'],
  hase: ['Der Hase', 'kuschel', plue('#d9b48c', '#b98d62', '<ellipse cx="-6" cy="-24" rx="4.500" ry="12" fill="#d9b48c"/><ellipse cx="6" cy="-24" rx="4.500" ry="12" fill="#d9b48c"/><ellipse cx="-6" cy="-23" rx="2" ry="8" fill="#f5b8b0"/><ellipse cx="6" cy="-23" rx="2" ry="8" fill="#f5b8b0"/>') + face],
  panda: ['Der Panda', 'kuschel', plue('#fff', '#26262b', '<circle cx="-10" cy="-16" r="5.500" fill="#26262b"/><circle cx="10" cy="-16" r="5.500" fill="#26262b"/>') + '<ellipse cx="-5.500" cy="-7" rx="4.500" ry="5.500" fill="#26262b"/><ellipse cx="5.500" cy="-7" rx="4.500" ry="5.500" fill="#26262b"/><circle cx="-5" cy="-7" r="1.600" fill="#fff"/><circle cx="5" cy="-7" r="1.600" fill="#fff"/><path d="M-3-0Q0 3 3 0" stroke="#26262b" stroke-width="1.800" fill="none"/>'],
  buch1: ['Das Tierbuch', 'buch', buch('#4f9a3a', '#3a7a2a', '<circle cy="-3" r="6" fill="#ffd23f"/>')],
  buch2: ['Das Märchenbuch', 'buch', buch('#e2563f', '#b03826', '<path d="M0-10l2.500 5 5.500 1-4 4 1 5.500-5-3-5 3 1-5.500-4-4 5.500-1Z" fill="#ffe08a"/>')],
  buch3: ['Das Bilderbuch', 'buch', buch('#3f7fc4', '#2c5f98', '<path d="M0 3C-10-4-7-11-3-10Q0-10 0-7Q1-11 4-11C8-10 9-4 0 3Z" fill="#ff9db0"/>')],
  rucksack: ['Der Rucksack', 'tasche', '<path d="M-7-16Q-7-25 0-25T7-16" fill="none" stroke="#a83a72" stroke-width="4"/><path d="M-17-8Q-17-18-7-18H7Q17-18 17-8V14Q17 19 12 19H-12Q-17 19-17 14Z" fill="#e2609a"/><path d="M-12 1H12V14Q12 16 10 16H-10Q-12 16-12 14Z" fill="#c3d34e"/><path d="M-12 6H12" stroke="#8fa030" stroke-width="2.500"/><circle cx="-9" cy="-9" r="2.500" fill="#fff"/><circle cx="1" cy="-11" r="2.500" fill="#fff"/><circle cx="10" cy="-7" r="2.500" fill="#fff"/>'],
  korbtasche: ['Die Korbtasche', 'tasche', '<path d="M-11-8Q-11-25 0-25T11-8" fill="none" stroke="#e79ab0" stroke-width="4"/><path d="M-20-10H20L16 18H-16Z" fill="#dcb368"/><path d="M-19-3H19M-18 4H18M-17 11H17M-10-10L-8 18M0-10V18M10-10L8 18" stroke="#b58a4c" stroke-width="2"/>'],
  beutel: ['Der Turnbeutel', 'tasche', '<path d="M-8-15Q0-29 8-15" fill="none" stroke="#c97a80" stroke-width="3.500"/><path d="M-9-15H9Q8-10 15 2Q21 18 10 19H-10Q-21 18-15 2Q-8-10-9-15Z" fill="#f0a8a8"/><path d="M9-15Q8-10 15 2Q21 18 10 19H4Q12 6 4-15Z" fill="#d98488"/><path d="M-10-12H10" stroke="#c97a80" stroke-width="3"/>'],
  kissen1: ['Das helle Kissen', 'kissen', kissen('#f3e6cf', '#d9c4a0')], kissen2: ['Das rosa Kissen', 'kissen', kissen('#f5b8b8', '#d98e90')], kissen3: ['Das blaue Kissen', 'kissen', kissen('#9cc4e4', '#6f9dc4')],
  puppe: ['Die Puppe', 'kiste', '<path d="M-10 4H10L16 20H-16Z" fill="#58c7c2"/><path d="M-10 6L-18 12M10 6L18 12M-6 20V25M6 20V25" stroke="#f3c6a0" stroke-width="5" stroke-linecap="round"/><circle cy="-7" r="13" fill="#f3c6a0"/><path d="M-14-6Q-14-22 0-22T14-6Q8-14 0-14T-14-6Z" fill="#7a4a26"/><circle cx="-14" cy="-3" r="4.500" fill="#7a4a26"/><circle cx="14" cy="-3" r="4.500" fill="#7a4a26"/>' + face],
  ente: ['Die Badeente', 'kiste', '<g transform="scale(.52) translate(-52 -48)">' + '<path d="M14 54q10 4 18 0 30-4 34 0 20 2 18 16-4 18-36 18-32 0-34-34Z" fill="#ffd23f"/><path d="M34 62q18-8 26 4-6 14-22 8Z" fill="#eeb01d"/><circle cx="66" cy="36" r="20" fill="#ffd23f"/><path d="M82 34q14 0 14 6-4 6-15 4Z" fill="#f2701d"/><circle cx="71" cy="31" r="4" fill="#3a2010"/>' + '</g>'],
  buerste: ['Die Puppenbürste', 'kiste', '<g transform="rotate(-20)"><rect x="-24" y="-3" width="26" height="7" rx="3.500" fill="#d9437f"/><rect x="0" y="-8" width="25" height="13" rx="6" fill="#ee5f96"/><path d="M4 5v7M9 5v7M14 5v7M19 5v7" stroke="#fff3dc" stroke-width="2.500" stroke-linecap="round"/></g>'],
  krone: ['Die Krone', 'kiste', '<path d="M-20 14L-23-10L-11 0L0-17L11 0L23-10L20 14Z" fill="#ffd23f"/><path d="M-20 14L-20.800 7H20.800L20 14Z" fill="#e5a91d"/><circle cy="-18" r="3.500" fill="#ee3b4d"/><circle cx="-23" cy="-11" r="3" fill="#58c7c2"/><circle cx="23" cy="-11" r="3" fill="#58c7c2"/>'],
  polizei: ['Das Polizeiauto', 'auto', wagen('#3f7fc4', '#fff', '<rect x="-3" y="-22" width="8" height="5" rx="2" fill="#ee3b4d"/>')],
  laster: ['Der Laster', 'auto', '<path d="M-26 6V-16H4V6Z" fill="#b9c4c9"/><path d="M6 6V-10H16Q23-8 24 6Z" fill="#ff8a1f"/><path d="M12-1V-6H16Q19-5 20-1Z" fill="#cdeaf2"/><path d="M-26 4H25V9H-26Z" fill="#4a4a55"/><circle cx="-16" cy="11" r="7" fill="#26262b"/><circle cx="14" cy="11" r="7" fill="#26262b"/><circle cx="-16" cy="11" r="3" fill="#dbe3e6"/><circle cx="14" cy="11" r="3" fill="#dbe3e6"/>'],
  traktor: ['Der Traktor', 'auto', '<path d="M-14-20H4V-4H20Q24-4 24 0V8H-16Z" fill="#4f9a3a"/><path d="M-10-16H0V-5H-10Z" fill="#cdeaf2"/><path d="M15-4V-15" stroke="#4a4a55" stroke-width="4"/><circle cx="-10" cy="7" r="12" fill="#26262b"/><circle cx="-10" cy="7" r="6" fill="#ffd23f"/><circle cx="17" cy="11" r="7" fill="#26262b"/><circle cx="17" cy="11" r="3" fill="#ffd23f"/>'],
  renner: ['Der Rennwagen', 'auto', wagen('#e2432f', '#ffd23f', '')],
  stift1: ['Der blaue Stift', 'stift', stift('#3f7fc4', '#2c5f98')], stift2: ['Der grüne Stift', 'stift', stift('#5aa63c', '#3d7f27')], stift3: ['Der rote Stift', 'stift', stift('#ee3b4d', '#c4243a')]
};
const LAGE_K = [['oel', 26, 192], ['gewuerz', 53, 196], ['blau', 97, 201], ['lappen', 163, 192], ['tasse', 209, 200], ['glas', 240, 198], ['flasche', 270, 198], ['marmelade', 303, 200], ['tuerkis', 337, 208],
  ['pfanne', 38, 239], ['blech', 104, 243], ['topf', 163, 238], ['teller', 220, 243], ['muesli', 268, 240], ['loeffel', 303, 243], ['papier', 336, 247],
  ['tuch', 60, 318], ['socke', 142, 440], ['schale', 226, 446]];
const FLECK_K = [[70, 224, '#a3476a'], [132, 222, '#ffc42e'], [196, 252, '#7a4a26'], [246, 226, '#58c7c2'], [286, 254, '#fff'], [322, 230, '#ee3b4d']];
PACK.ding = ['Dinge zum Aufräumen', Object.keys(KRAM).map(k => 'x:' + k)]; for (const k in KRAM) TXT['x:' + k] = KRAM[k][0] + '!';
const windowArt = (x, w) => `<rect x="${x}" y="22" width="${w}" height="126" fill="#a9dcef"/><path d="M${x} 104q${w * .3}-26 ${w * .55}-10t${w * .45}-8V148H${x}Z" fill="#7fbe4e"/><path d="M${x} 126q${w * .4}-16 ${w}-4V148H${x}Z" fill="#5f9f3a"/><path d="M${x + w / 2} 22V148M${x} 64H${x + w}M${x} 106H${x + w}" stroke="#4a4038" stroke-width="3"/>`;
const flame = x => `<g transform="translate(${x} 131)"><circle r="11" fill="#ffe08a" opacity=".5"/><path d="M0-9Q6-1 0 4Q-6-1 0-9Z" fill="#ff8a1f"/><path d="M0-4Q3 0 0 3Q-3 0 0-4Z" fill="#fff0a8"/></g>`;
const KUECHE = () => `<rect x="-700" y="-300" width="1800" height="600" fill="#f3e9d9"/>
  <g>${windowArt(152, 74)}${windowArt(250, 104)}<path d="M152 22h17q3 70-6 126h-11ZM354 22h-17q-3 70 6 126h11Z" fill="#fffaf0"/></g>
  <path d="M136 0h16v182h-16ZM228 0h20v182h-20ZM354 0h16v182h-16ZM136 8h234v14H136Z" fill="#6b4226"/><path d="M147 0h5v182h-5ZM242 0h6v182h-6ZM365 0h5v182h-5Z" fill="#4e2e18"/><path d="M150 148h206v9H150Z" fill="#a0662c"/><path d="M150 155h206v4H150Z" fill="#7d4d1f"/>
  <g stroke="#7f8b91" stroke-width="3" stroke-linecap="round"><path d="M166 22v30M181 22v24M196 22v30M211 22v26"/></g><g fill="#9aa6ac"><circle cx="166" cy="57" r="7"/><rect x="176" y="46" width="10" height="16" rx="3"/><path d="M188 52h16q-1 11-8 11t-8-11Z"/><ellipse cx="211" cy="54" rx="5" ry="8"/></g>
  <g><path d="M272 122Q264 100 278 84M276 112Q292 104 292 86" stroke="#7d4d1f" stroke-width="5" fill="none"/><g fill="#4f9a3a"><circle cx="277" cy="80" r="12"/><circle cx="294" cy="84" r="11"/><circle cx="263" cy="93" r="9"/><circle cx="301" cy="98" r="7"/></g><path d="M260 121h28l-4 27h-20Z" fill="#cf9148"/><path d="M261 128h26M263 136h23" stroke="#a0662c" stroke-width="2.500"/></g>
  <g><path d="M309 148q0-9 21-9t21 9Z" fill="#3f7f2e"/><g fill="#fff"><rect x="312" y="134" width="7" height="11" rx="1.500"/><rect x="321.500" y="134" width="7" height="11" rx="1.500"/><rect x="331" y="134" width="7" height="11" rx="1.500"/><rect x="340.500" y="134" width="7" height="11" rx="1.500"/></g><g fill="#c0392b"><circle cx="315" cy="146" r="2.500"/><circle cx="330" cy="146" r="2.500"/><circle cx="345" cy="146" r="2.500"/></g></g><g id="kerzen" opacity="0" style="transition:opacity .8s">${[315.5, 325, 334.5, 344].map(flame).join('')}</g>
  <path d="M46-10h36v48l36 32v12H8V70l38-32Z" fill="#6e6862"/><path d="M82-10v48l36 32v12H96V70L70 38V-10Z" fill="#544f4a"/><rect x="4" y="78" width="118" height="10" rx="3" fill="#c4ccd0"/><circle cx="104" cy="83" r="2" fill="#544f4a"/>
  <rect x="8" y="112" width="112" height="70" rx="4" fill="#e4d8c4"/><g fill="#fff"><circle cx="34" cy="150" r="7"/><circle cx="48" cy="143" r="8"/><circle cx="60" cy="155" r="7"/><circle cx="90" cy="140" r="7"/><circle cx="101" cy="150" r="8"/></g><g fill="#f0a8a0"><circle cx="34" cy="150" r="2.500"/><circle cx="48" cy="143" r="2.500"/><circle cx="60" cy="155" r="2.500"/><circle cx="90" cy="140" r="2.500"/><circle cx="101" cy="150" r="2.500"/></g>
  <path d="M-700 182H1100V262H-700Z" fill="#dda663"/><path d="M-700 204H1100M-700 232H1100" stroke="#c98f4c" stroke-width="2"/><path d="M-700 262H1100V274H-700Z" fill="#a96f35"/>
  <path d="M12 212H76L82 256H4Z" fill="#26262b"/><ellipse cx="40" cy="238" rx="28" ry="11" fill="none" stroke="#5a5a64" stroke-width="2"/>
  <path d="M133 216H193L198 256H128Z" fill="#c4ccd0"/><path d="M140 221H186L190 251H136Z" fill="#8b98a0"/><path d="M163 217V190Q163 180 173 182T182 194" fill="none" stroke="#aab6bc" stroke-width="7" stroke-linecap="round"/>
  <rect x="-700" y="274" width="1800" height="152" fill="#fbf7ee"/><path d="M-700 420H1100V430H-700Z" fill="#c9bda6"/>
  <rect x="6" y="276" width="110" height="144" rx="5" fill="#9aa6ac"/><rect x="12" y="304" width="98" height="110" rx="6" fill="#26262b"/><rect x="20" y="318" width="82" height="84" rx="5" fill="#3a3a42"/><path d="M28 392L62 326" stroke="#5a5a64" stroke-width="6" stroke-linecap="round"/><rect x="18" y="308" width="86" height="6" rx="3" fill="#dbe3e6"/><rect x="46" y="282" width="30" height="14" rx="3" fill="#26262b"/><text x="61" y="293" font-size="10" text-anchor="middle" fill="#ff5a4a">6:40</text><g fill="#dbe3e6"><circle cx="22" cy="289" r="5"/><circle cx="36" cy="289" r="5"/><circle cx="88" cy="289" r="5"/><circle cx="102" cy="289" r="5"/></g>
  <rect x="122" y="280" width="56" height="136" rx="4" fill="#fff" stroke="#ddd2bf" stroke-width="2"/><rect x="138" y="292" width="24" height="5" rx="2.500" fill="#8b98a0"/>
  <g id="z-spuel"><rect x="184" y="278" width="104" height="144" rx="6" fill="#8b98a0"/><rect x="189" y="290" width="94" height="128" rx="4" fill="#dbe7ec"/><g stroke="#8fb0bd" stroke-width="2.500" fill="none"><path d="M191 324h90M191 364h90M191 404h90"/><path d="M196 324v-10M208 324v-10M220 324v-10M232 324v-10M244 324v-10M256 324v-10M268 324v-10M278 324v-10M196 364v-10M208 364v-10M220 364v-10M232 364v-10M244 364v-10M256 364v-10M268 364v-10M278 364v-10" opacity=".6"/></g><circle cx="196" cy="284" r="2" fill="#7be07b"/><path d="M226 284h22" stroke="#dbe3e6" stroke-width="3" stroke-linecap="round"/></g>
  <g id="z-regal"><rect x="292" y="278" width="62" height="144" rx="4" fill="#a0662c"/><rect x="297" y="283" width="52" height="134" fill="#7d4d1f"/><path d="M297 322h52M297 368h52" stroke="#cf9148" stroke-width="5"/></g>
  <rect x="-700" y="430" width="1800" height="500" fill="#a0522f"/><path d="M-700 460H1100M-700 496H1100M-700 532H1100M-700 568H1100M40 430v30M210 430v30M320 460v36M110 460v36M240 496v36M20 496v36" stroke="#84401f" stroke-width="2.500"/>
  <g id="z-waesche"><ellipse cx="66" cy="522" rx="48" ry="6" opacity=".2"/><ellipse cx="66" cy="462" rx="46" ry="12" fill="#7d4d1f"/><g id="berg" opacity="0"><path d="M30 464Q36 440 56 446Q70 432 82 446Q100 444 102 464Z" fill="#fdfdfd"/><path d="M70 464Q74 442 90 448Q102 450 102 464Z" fill="#f6c9a8"/></g><path d="M20 462Q66 484 112 462L104 516Q103 522 97 522H35Q29 522 28 516Z" fill="#e3b878"/><path d="M23 484Q66 502 109 484M26 503Q66 518 106 503M46 474l4 48M66 476v46M86 474l-4 48" stroke="#b9824a" stroke-width="3" fill="none"/><path d="M20 462Q66 484 112 462" fill="none" stroke="#f6d8a4" stroke-width="6" stroke-linecap="round"/></g>
  <g id="z-muell"><ellipse cx="304" cy="522" rx="38" ry="6" opacity=".2"/><path d="M270 456H338L331 516Q330 522 324 522H284Q278 522 277 516Z" fill="#4f9a3a"/><path d="M318 456H338L331 516Q330 522 324 522H310Q318 490 318 456Z" fill="#3a7a2a"/><ellipse cx="304" cy="456" rx="36" ry="9" fill="#2b5c1f"/><path d="M270 452Q272 428 304 428T338 452" fill="none" stroke="#6bbb52" stroke-width="7" stroke-linecap="round"/><path d="M304 474v0" /><path d="M292 484h24l-3 26h-18ZM289 480h30M299 480v-5h10v5" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"/></g>`;
/* Wäschekorb und Eimer stehen in jedem Raum gleich */
const VORN = s => s.slice(s.indexOf('<g id="z-waesche">'));
const dach = (x, w, f = 1) => `<path d="M${x - 10} 14H${x + w + 10}L${x + w + 16} 112H${x - 16}Z" fill="#fff"/><path d="M${x - 5} 20H${x + w + 5}L${x + w + 9} 100H${x - 9}Z" fill="#d99a4e"/><path d="M${x} 26H${x + w}L${x + w + 3} 94H${x - 3}Z" fill="#bfe6f2"/><path d="M${x - 2} 94Q${x + w * .3} 58 ${x + w * .6} 72T${x + w + 2} 62L${x + w + 3} 94Z" fill="#8fc763"/><path d="M${x + w * .2} 90Q${x + w * .3} 60 ${x + w * .2} 34M${x + w * .24} 62L${x + w * .5} 42" stroke="#7d5a38" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const haus = (wand, boden, fuge) => `<rect x="-700" y="-300" width="1800" height="540" fill="${wand}"/><rect x="-700" y="226" width="1800" height="9" fill="#fff"/><rect x="-700" y="235" width="1800" height="700" fill="${boden}"/><path d="M-700 275H1100M-700 320H1100M-700 370H1100M-700 425H1100M-700 485H1100M-700 545H1100M60 235v40M250 235v40M150 275v45M330 275v45M40 320v50M230 320v50M130 425v60M200 485v60" stroke="${fuge}" stroke-width="2.500"/>`;
const teppich = (a, b, x) => `<path d="M34 262H326L352 424H8Z" fill="${b}"/><path d="M42 268H318L342 418H18Z" fill="${a}"/>${x}`;
const kreuze = c => [280, 316, 352, 390].flatMap((y, j) => [0, 1, 2, 3, 4].map(i => `<path d="M${64 + i * 58 + (j % 2) * 14 - 10} ${y}h10M${64 + i * 58 + (j % 2) * 14 - 5} ${y - 5}v10" stroke="${c}" stroke-width="4"/>`)).join('');
const turm = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff3ee"/><path d="M${x + w * .6} ${y}h${w * .4}v${h}h-${w * .4}Z" fill="#f3d8d2"/><path d="M${x - 4} ${y}L${x + w / 2} ${y - w * 1.300}L${x + w + 4} ${y}Z" fill="#c9559a"/><path d="M${x + w / 2} ${y - w * 1.300}v-9l9 4-9 4" fill="#ee7fb5" stroke="#a83a72" stroke-width="1.500"/><path d="M${x + w / 2 - 4} ${y + 18}v-7a4 4 0 0 1 8 0v7Z" fill="#ee9cc4"/>`;
const SCHLOSS = () => `${haus('#f1ecf2', '#c98a55', '#ab6f3e')}${dach(118, 58)}<path d="M100 0h13l-4 118h-12Z" fill="#5a3a26"/>
  ${turm(20, 72, 26, 50)}${turm(68, 82, 24, 40)}${turm(45, 52, 20, 70)}<path d="M50 122v-14a7 7 0 0 1 14 0v14Z" fill="#a83a72"/>
  <g id="z-buch"><path d="M10 122H166V234H10Z" fill="#fff"/><path d="M16 130H58V176H16ZM66 130H109V176H66ZM117 130H160V176H117ZM16 184H58V228H16ZM66 184H109V228H66ZM117 184H160V228H117Z" fill="#dcd2de"/><rect x="18" y="190" width="38" height="38" rx="3" fill="#c22f6e"/><path d="M37 200l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffd9ea"/><path d="M121 228v-24h7v24ZM130 228v-30h7v30ZM139 228v-26h6v26Z" fill="#58c7c2"/><path d="M130 228v-30h7v30Z" fill="#ff8a1f"/><path d="M20 176v-28h7v28ZM29 176v-33h7v33Z" fill="#7b3f9e"/><path d="M29 176v-33h7v33Z" fill="#4f9a3a"/></g>
  <g id="z-tasche"><path d="M200 48H350V60H200Z" fill="#cf9148"/><path d="M200 57H350V60H200Z" fill="#a0662c"/><path d="M225 56v10q0 6 7 5M275 56v10q0 6 7 5M325 56v10q0 6 7 5" stroke="#8b98a0" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <g id="z-kuschel"><path d="M184 128Q184 122 190 122H200V252H184Z" fill="#fff"/><path d="M198 176H700V222H198Z" fill="#f5b8c4"/><path d="M200 172Q208 148 236 154Q250 160 246 178H200Z" fill="#fff"/><path d="M198 200H700V244H198Z" fill="#fff"/><path d="M198 200H700V206H198ZM198 238H700V244H198Z" fill="#e2dae4"/></g>
  ${teppich('#e9e3da', '#cfc5b6', kreuze('#c3b8a8'))}${VORN(KUECHE())}`;
const SPIEL = () => `${haus('#f2ead9', '#cdbba0', '#b7a386')}${dach(152, 60)}<path d="M96-10h9v244h-9ZM-20 118H118V132H-20Z" fill="#7d4d1f"/>
  <g transform="translate(20 26)"><rect width="54" height="70" fill="#fff" stroke="#d8cdb8" stroke-width="3"/><path d="M20 52Q14 36 26 32Q30 26 34 30Q40 32 36 38Q42 50 34 54ZM27 32Q18 18 22 12Q30 18 30 30M32 30Q32 16 38 12Q40 22 35 31" fill="#a08366"/><circle cx="33" cy="34" r="1.600" fill="#3a2010"/></g>
  <g id="z-kissen"><path d="M126 152Q126 138 140 138H330Q344 138 344 152V210H126Z" fill="#e8dcc4"/><path d="M144 186H326V214H144Z" fill="#f6eedd"/><path d="M235 186v28" stroke="#d3c4a6" stroke-width="3"/><path d="M112 172Q112 158 128 158T146 172V240H112ZM324 172Q324 158 340 158T358 172V240H324Z" fill="#dccdae"/><path d="M146 212H324V242H146Z" fill="#dccdae"/><path d="M146 212H324" stroke="#c7b590" stroke-width="3"/></g>
  <g id="z-kiste"><path d="M8 182H104V192H8Z" fill="#c22f6e"/><path d="M12 190H100L94 246H18Z" fill="#ee7fb5"/><path d="M78 190H100L94 246H76Z" fill="#c9559a"/><path d="M56 204l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1Z" fill="#ffe08a"/></g>
  ${teppich('#dfe9ee', '#b9ccd6', '<ellipse cx="180" cy="343" rx="118" ry="58" fill="none" stroke="#b9ccd6" stroke-width="5"/>')}${VORN(KUECHE())}`;
const stern = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-7l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff3b8"/>`;
const WELTALL = () => `${haus('#e6e9ec', '#b8693a', '#96502a')}${dach(196, 52)}${dach(280, 48)}<path d="M258-10h13l5 128h-14Z" fill="#5a3a26"/>
  <rect x="26" y="22" width="80" height="100" fill="#bfe6f2"/><path d="M26 122Q50 80 74 96T106 88V122Z" fill="#8fc763"/><path d="M-6 8H38Q42 70 30 142H-6ZM138 8H92Q90 70 102 142H138Z" fill="#26346b"/>${stern(12, 34)}${stern(26, 74, .8)}${stern(10, 112, .9)}${stern(108, 30, .8)}${stern(126, 62)}${stern(110, 104, .9)}<g fill="none" stroke="#cfd8ff" stroke-width="2"><circle cx="24" cy="50" r="5" fill="#ff8a1f"/><ellipse cx="24" cy="50" rx="9" ry="3"/><circle cx="118" cy="84" r="5" fill="#58c7c2"/><ellipse cx="118" cy="84" rx="9" ry="3"/></g><path d="M-8 6H142" stroke="#8b98a0" stroke-width="5" stroke-linecap="round"/>
  <path d="M14 172H168V212H14Z" fill="#fff"/><path d="M106 176Q104 158 122 158T150 162Q164 166 160 178Z" fill="#fff" stroke="#d5dce0" stroke-width="2"/><path d="M56 176Q70 158 100 170Q116 176 112 194Q90 202 70 194Z" fill="#5b3f9e"/>${stern(82, 178, .8)}${stern(98, 186, .6)}<path d="M160 144Q174 144 174 158V240H164V158ZM14 200H168V228H14Z" fill="#f4f6f7"/><path d="M4 158Q4 146 18 146H50Q62 148 62 162V244H4Z" fill="#fff" stroke="#d5dce0" stroke-width="2"/><g transform="translate(33 192) scale(.9)">${wagen('#3f7fc4', '#fff', '<rect x="-3" y="-22" width="8" height="5" rx="2" fill="#ee3b4d"/>')}</g>
  <g id="z-auto"><path d="M184 196H266L260 250H190Z" fill="#8fd0ea"/><path d="M246 196H266L260 250H242Z" fill="#62aecd"/><path d="M180 188H270V199H180Z" fill="#3f7fc4"/><path d="M206 228v-9q0-3 4-3h4l4-6h12l5 6q8 0 8 5v7Z" fill="#fff"/><circle cx="216" cy="229" r="4.500" fill="#26262b"/><circle cx="234" cy="229" r="4.500" fill="#26262b"/></g>
  <g><path d="M290 196V252M346 196V252" stroke="#e3b878" stroke-width="7"/><path d="M280 184H700V197H280Z" fill="#fff"/><path d="M280 193H700V198H280Z" fill="#d5dce0"/><path d="M340 184v-22" stroke="#2f7fd0" stroke-width="4"/><path d="M329 162L333 146H347L351 162Z" fill="#ffd23f"/></g>
  <g id="z-stift"><path d="M290 158H322L318 186H294Z" fill="#ff8a1f"/><path d="M314 158H322L318 186H311Z" fill="#dd6a10"/><path d="M291 166H321" stroke="#ffc27d" stroke-width="4"/></g>
  ${teppich('#a9b0b0', '#8a9293', '<path d="M60 300Q120 280 180 300T300 296M40 350Q110 330 180 350T320 348M36 396Q110 380 180 396T330 392" stroke="#c4b98e" stroke-width="5" fill="none" opacity=".6"/>')}${VORN(KUECHE())}`;
const STAUB = [[70, 290, '#8b7f74'], [150, 400, '#8b7f74'], [212, 300, '#6f655c'], [300, 330, '#8b7f74'], [98, 350, '#6f655c'], [250, 392, '#8b7f74'], [186, 350, '#6f655c']];
const RAUM = [
  {id: 'kueche', name: 'Küche', art: KUECHE, plan: ['muell', 'waesche', 'spuel', 'regal', 'wisch'], lage: LAGE_K, fleck: FLECK_K, orte: {
    spuel: {box: [184, 280, 104, 142], at: i => [201 + i % 4 * 23, 312 + (i / 4 | 0) * 40], s: .5}, regal: {box: [292, 280, 62, 142], at: i => [308 + i % 2 * 30, 306 + (i / 2 | 0) * 46], s: .74}}},
  {id: 'schloss', name: 'Schlosszimmer', art: SCHLOSS, plan: ['muell', 'waesche', 'buch', 'kuschel', 'tasche', 'saug'], fleck: STAUB,
    lage: [['papier', 156, 292], ['tuete', 262, 398], ['papier', 40, 392], ['shirt', 72, 276], ['socke', 136, 350], ['socke2', 262, 352], ['tuch', 206, 262], ['buch1', 206, 312], ['buch2', 316, 286], ['buch3', 92, 408], ['hai', 60, 332], ['hase', 320, 350], ['panda', 196, 404], ['rucksack', 262, 296], ['korbtasche', 208, 358], ['beutel', 110, 306]], orte: {
    buch: {box: [66, 122, 100, 110], at: i => [88 + i % 2 * 50, 153 + (i / 2 | 0) * 53], s: .85}, kuschel: {box: [184, 122, 176, 124], at: i => [258 + i * 34, 172], s: .95}, tasche: {box: [196, 36, 164, 80], at: i => [228 + i * 50, 87], s: .95}}},
  {id: 'spiel', name: 'Spielzimmer', art: SPIEL, plan: ['muell', 'waesche', 'kissen', 'kiste', 'saug'], fleck: STAUB,
    lage: [['papier', 206, 290], ['tuete', 122, 330], ['karton', 306, 382], ['socke2', 48, 352], ['pulli', 256, 340], ['tuch', 124, 272], ['kissen1', 296, 290], ['kissen2', 72, 298], ['kissen3', 182, 402], ['puppe', 176, 344], ['ente', 252, 396], ['buerste', 236, 266], ['krone', 80, 394], ['puppe', 320, 338]], orte: {
    kissen: {box: [112, 138, 248, 106], at: i => [172 + i * 62, 180], s: 1}, kiste: {box: [6, 160, 100, 90], at: i => [30 + i % 4 * 17, 176 - (i > 3 ? 14 : 0)], s: .72}}},
  {id: 'weltall', name: 'Weltraumzimmer', art: WELTALL, plan: ['muell', 'waesche', 'auto', 'stift', 'saug'], fleck: STAUB,
    lage: [['papier', 128, 298], ['papier', 306, 376], ['tuete', 210, 398], ['pulli', 66, 284], ['socke', 214, 346], ['socke2', 90, 352], ['shirt', 312, 288], ['laster', 206, 288], ['traktor', 268, 326], ['polizei', 150, 352], ['renner', 118, 402], ['stift1', 48, 394], ['stift2', 262, 392], ['stift3', 326, 342]], orte: {
    auto: {box: [178, 170, 94, 84], at: i => [204 + i % 3 * 21, 183 - (i > 2 ? 15 : 0)], s: .66}, stift: {box: [276, 136, 84, 66], at: i => [297 + i * 9, 154], s: .75, r: 130}}}
];
let A = null, raum = 0;
const pur = s => s.replace(/ id="[^"]*"/g, '');
const ZEICHEN = {muell: '<path d="M-16-10H16L13 20H-13Z" fill="#4f9a3a"/><path d="M-19-17H19V-9H-19Z" fill="#3a7a2a"/><path d="M-6-17V-22H6V-17M-6-3V13M0-3V13M6-3V13" stroke="#fff" stroke-width="3" fill="none"/>', waesche: KRAM.pulli[2], spuel: KRAM.teller[2], regal: KRAM.marmelade[2], buch: KRAM.buch2[2], kuschel: KRAM.hase[2], tasche: KRAM.rucksack[2], kissen: KRAM.kissen3[2], kiste: KRAM.puppe[2], auto: KRAM.renner[2], stift: KRAM.stift1[2]};
const vorschau = R => `<svg viewBox="0 0 360 540" aria-hidden="true">${pur(R.art())}${R.lage.map(([k, x, y]) => `<g transform="translate(${x} ${y})">${KRAM[k][2]}</g>`).join('')}</svg>`;
function rooms() {
  show('rooms');
  $('raeume').innerHTML = RAUM.map((R, i) => `<button class="t dt ${done['a:' + R.id] ? 'ok' : ''}" data-i="${i}">${vorschau(R)}<em>${R.name}</em>${done['a:' + R.id] ? capy({top: 'o', fur: i % 3}) : ''}</button>`).join('');
  $('rooms').scrollTop = 0; say(TXT.awahl, ['awahl']);
}
function tidy(i = raum) {
  raum = i; const R = RAUM[i], putz = R.plan[R.plan.length - 1];
  show('tidy'); $('awin').classList.remove('on');
  $('tb').innerHTML = `<g id="raum">${R.art()}</g><g id="flecken"></g><g id="kapi" transform="translate(140 462) scale(.44)">${inner({top: 'o'})}</g><g id="dinge"></g><g id="pfeil" style="pointer-events:none"></g><g id="tt" style="pointer-events:none"></g>`;
  $('berg').setAttribute('opacity', 0);
  A = {R, putz, dran: null, sauber: false, on: null, busy: false, n: {}, orte: {...R.orte, waesche: KORB, muell: EIMER},
    items: R.lage.map(([k, x, y]) => { const el = put($('dinge'), `<g class="it"><g>${KRAM[k][2]}</g></g>`), it = {k, x, y, ort: KRAM[k][1], el}; put1(it, x, y); return it; }),
    dirt: R.fleck.map(([x, y, c], i) => ({x, y, life: 1, el: put($('flecken'), putz === 'wisch' ? `<g transform="translate(${x} ${y}) rotate(${i * 50})"><path d="M-15 1Q-17-9-5-9Q2-15 9-9Q19-7 14 2Q16 10 6 9Q-3 14-8 9Q-16 8-15 1Z" fill="${c}" stroke="#8a5a26" stroke-opacity=".4" stroke-width="1.500"/><circle cx="19" cy="-6" r="2.500" fill="${c}"/><circle cx="-19" cy="6" r="2" fill="${c}"/></g>`
      : `<g transform="translate(${x} ${y}) rotate(${i * 70})"><g fill="${c}"><path d="M-9-5l8-4 6 5-5 7-8-1Z"/><circle cx="-16" cy="4" r="3"/><circle cx="4" cy="13" r="2.500"/><circle cx="17" cy="8" r="3.500"/></g><g fill="#d9963c"><path d="M9-10l7-1 2 6-7 2Z"/><circle cx="-8" cy="11" r="3.500"/><circle cx="-12" cy="-12" r="2.500"/></g></g>`)}))};
  streifen(); zeigen(); say(TXT.awomit, ['awomit']); tip();
}
const jetzt = () => A.dran;
const rest = p => A.items.filter(i => !i.in && i.ort === p);
const offen = () => A.dran ? rest(A.dran) : A.items.filter(i => !i.in);
const fertig = p => p === A.putz ? A.sauber : !rest(p).length;
function streifen() {
  $('plan').innerHTML = A.R.plan.map(p => { const f = fertig(p), n = p === A.putz ? 0 : rest(p).length;
    return `<button data-p="${p}" class="${f ? 'fertig' : p === A.dran ? 'dran' : p === A.putz ? 'warte' : ''}" aria-label="${NAME[p]}${f ? ', fertig' : n ? `, noch ${n}` : ''}"><svg viewBox="-30 -30 60 60" aria-hidden="true">${ZEICHEN[p] || WERK[p]}</svg>${f ? '<b>✓</b>' : n ? `<b>${n}</b>` : ''}</button>`; }).join('');
}
const NAME = {muell: 'Müll', waesche: 'Wäsche', spuel: 'Geschirr', regal: 'Vorräte', buch: 'Bücher', kuschel: 'Kuscheltiere', tasche: 'Taschen', kissen: 'Kissen', kiste: 'Spielzeug', auto: 'Autos', stift: 'Stifte', wisch: 'Wischen', saug: 'Saugen'};
/* Pfeil über dem gewählten Platz; ist noch nichts gewählt, über allen */
function zeigen() {
  $('pfeil').innerHTML = (A.dran ? [A.dran] : A.R.plan).filter(p => A.orte[p]).map(p => { const [x, y, w] = A.orte[p].box;
    return `<g transform="translate(${Math.min(330, x + w / 2)} ${Math.max(16, y - 6)})"><path class="winkt" d="M-7-20H7V-6H16L0 10L-16-6H-7Z" fill="#ff8a1f" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/></g>`; }).join('');
}
const wackel = p => { const z = $('z-' + p); z.classList.remove('wackel'); void z.getBoundingClientRect(); z.classList.add('wackel'); };
/* Aufgabe wählen oder wechseln */
function waehle(p, still) {
  if (A.busy || fertig(p)) return;
  if (p === A.putz && A.items.some(i => !i.in)) { tone(260, 0, .12); return say(TXT.aerst, ['aerst']); }
  A.dran = p; A.t = performance.now(); streifen(); zeigen();
  if (!still) say(PLAN[p], ['p' + p]);
  if (p === A.putz) { $('tt').innerHTML = WERK[p]; $('tt').setAttribute('transform', p === 'wisch' ? 'translate(180 290)' : 'translate(180 440)'); }
  else if (!still) { wackel(p); tone(520, 0, .1, 'sine'); }
}
function weiter() { A.busy = false; waehle(A.R.plan.find(p => !fertig(p))); }
$('plan').setAttribute('role', 'group');
$('plan').onclick = e => { const b = e.target.closest('button'); if (b && A && !A.on) waehle(b.dataset.p); };
const put1 = (it, x, y, s = 1, r = 0) => { it.el.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`; };
/* wer eine Weile nichts tut, bekommt einen Wink */
function tip() {
  const a = A; later(() => {
    if (A !== a) return;
    if (performance.now() - (a.t || 0) > 5000) {
      const l = jetzt() === a.putz ? a.dirt.filter(d => d.life > 0) : offen(), it = l[Math.random() * l.length | 0], g = it?.el.firstElementChild;
      if (g) { g.classList.add('nudge'); setTimeout(() => g.classList.remove('nudge'), 2000); }
    }
    tip();
  }, 5000);
}
function stow(it) {
  const o = A.orte[it.ort], n = A.n[it.ort] = (A.n[it.ort] || 0) + 1;
  it.in = true; it.el.classList.remove('drag'); $('dinge').append(it.el); void it.el.getBoundingClientRect();
  put1(it, ...o.at(n - 1), o.s, o.r); if (o.weg) it.el.style.opacity = 0;
  tone(440 + n * 40, 0, .1, 'sine'); tone(660 + n * 40, .1, .14, 'sine');
  const a = A; streifen(); say(KRAM[it.k][0] + '!', ['x:' + it.k]);
  setTimeout(() => { if (A !== a) return; wackel(it.ort); if (it.ort === 'waesche') $('berg').setAttribute('opacity', 1); }, 480);
  if (!rest(it.ort).length) { A.busy = true; $('pfeil').innerHTML = ''; later(() => { pling(); weiter(); }, 1100); }
}
const SCHWAMM = '<g transform="rotate(-12)"><rect x="-21" y="-13" width="42" height="26" rx="7" fill="#ffd23c" stroke="#fff" stroke-width="3"/><path d="M-21 3H21V6a7 7 0 0 1-7 7H-14a7 7 0 0 1-7-7Z" fill="#3f9a3f"/><circle cx="-10" cy="-5" r="2.500" fill="#e5a91d"/><circle cx="3" cy="-6" r="2" fill="#e5a91d"/><circle cx="12" cy="-3" r="2.500" fill="#e5a91d"/></g>';
const WERK = {wisch: SCHWAMM, saug: '<path d="M4-4Q26-30 60-34T150 60" fill="none" stroke="#4a4a55" stroke-width="7" stroke-linecap="round" class="schlauch"/><path d="M0-2L20-26" stroke="#aab6bc" stroke-width="7" stroke-linecap="round"/><path d="M-22 12Q-20-6-4-6H6Q20-6 22 12Z" fill="#e2563f"/><path d="M-24 10H24V17H-24Z" fill="#3a3a42"/>'};
function rubt(p, d) {
  $('tt').setAttribute('transform', `translate(${p[0]} ${p[1]})`);
  for (const s of A.dirt) if (s.life > 0 && Math.hypot(s.x - p[0], s.y - p[1]) < (A.putz === 'saug' ? 38 : 34)) {
    s.life -= d; s.el.style.opacity = Math.max(0, s.life);
    if (s.life <= 0) { s.el.remove(); squeak(); }
  }
  if (!A.busy && A.dirt.every(s => s.life <= 0)) {
    A.busy = true; A.on = null; $('tt').innerHTML = ''; done['a:' + A.R.id] = 1; A.sauber = true; streifen(); keep('capy-done', JSON.stringify(done));
    $('kerzen')?.setAttribute('opacity', 1); $('kapi').innerHTML = `<g class="dance" style="transform-box:fill-box;transform-origin:50% 100%">${inner({top: 'o'})}</g>`;
    $('tt').removeAttribute('transform'); $('tt').innerHTML = [[60, 200], [120, 236], [210, 206], [262, 240], [330, 210], [236, 300], [60, 350], [180, 60]].map(([x, y], i) => `<path class="ziel" style="animation-delay:${i * .12}s;animation-fill-mode:both" d="M${x} ${y - 13}l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="#fff" stroke="#ffc42e" stroke-width="2"/>`).join('');
    fanfare();
    later(() => { $('ateam').innerHTML = [0, 1, 2].map(f => capy({fur: f, top: 'o', cls: 'dance'})).join(''); $('aplan').innerHTML = $('plan').innerHTML.replace(/<(\/?)button/g, '<$1span'); $('awin').classList.add('on'); say(TXT.agut, ['agut']); }, 2400);
  }
}
const spot = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($('tb').getScreenCTM().inverse()); return [p.x, p.y]; };
const ortBei = (p, r) => Object.keys(A.orte).find(k => { const [x, y, w, h] = A.orte[k].box; return p[0] > x - r && p[0] < x + w + r && p[1] > y - r && p[1] < y + h + r; });
$('tb').onpointerdown = e => {
  if (!A || A.busy || A.on) return;
  const p = spot(e); A.t = performance.now();
  try { $('tb').setPointerCapture(e.pointerId); } catch {}
  if (jetzt() === A.putz) { A.on = {id: e.pointerId, last: p}; rubt(p, .34); return; }
  /* im Gedränge gewinnt, was zur gewählten Aufgabe gehört */
  let it = null, m = 32, nah = 99;
  for (const i of A.items) if (!i.in) { const d = Math.hypot(i.x - p[0], i.y - p[1]), g = d * (i.ort === A.dran ? .6 : 1); if (d < 32 && g < m) { m = g; nah = d; it = i; } }
  const platz = nah > 16 && ortBei(p, 0);
  if (platz && platz !== A.dran && !fertig(platz)) return waehle(platz);
  if (it) { A.on = {id: e.pointerId, it, from: p, far: 0}; it.el.classList.add('drag'); $('dinge').append(it.el); put1(it, it.x, it.y, 1.2); }
};
$('tb').onpointermove = e => {
  const o = A?.on; if (!o || o.id !== e.pointerId) return;
  const p = spot(e); A.t = performance.now();
  if (jetzt() === A.putz) { const d = Math.hypot(p[0] - o.last[0], p[1] - o.last[1]); o.last = p; rubt(p, d / 90); return; }
  o.far = Math.max(o.far, Math.hypot(p[0] - o.from[0], p[1] - o.from[1]));
  put1(o.it, o.it.x + p[0] - o.from[0], o.it.y + p[1] - o.from[1], 1.2);
};
$('tb').onpointerup = $('tb').onpointercancel = e => {
  const o = A?.on; if (!o || o.id !== e.pointerId) return; A.on = null;
  if (!o.it) return;
  const p = spot(e), into = ortBei(p, 8);
  o.it.el.classList.remove('drag');
  if (e.type === 'pointerup' && !A.dran) waehle(o.it.ort, true); /* einfach losgelegt */
  /* gehört zu einer anderen Aufgabe: zeigen, wo man dafür tippt */
  if (e.type === 'pointerup' && o.it.ort !== jetzt()) { const g = o.it.el.firstElementChild; put1(o.it, o.it.x, o.it.y); g.classList.remove('shake'); void g.getBoundingClientRect(); g.classList.add('shake'); wackel(o.it.ort); tone(260, 0, .12); return say(TXT.aspaet, ['aspaet']); }
  if (e.type === 'pointerup' && (o.far < 14 || into === o.it.ort)) return stow(o.it);
  put1(o.it, o.it.x, o.it.y);
  if (into && o.far >= 14) { tone(196, 0, .16); tone(147, .14, .24); say(TXT.anein, ['anein']); }
};
$('auf').innerHTML = `<svg viewBox="-34 -36 210 74" aria-hidden="true"><g transform="translate(0 -2)">${KRAM.teller[2]}</g><g transform="translate(48 2)">${KRAM.tasse[2]}</g><g transform="translate(92 6)">${KRAM.socke[2]}</g><g transform="translate(144 2) scale(1.100)">${SCHWAMM}</g></svg><b>Aufräumen</b>`;
$('auf').onclick = () => { pling(); rooms(); };
$('raeume').onclick = e => { const b = e.target.closest('.t'); if (b) { squeak(); tidy(+b.dataset.i); } };
$('aagain').onclick = () => tidy();
$('anext').onclick = () => { pling(); if (raum + 1 < RAUM.length) tidy(raum + 1); else rooms(); };
return {rooms, tidy, jetzt, RAUM, get A() { return A; }};
};
