// Generates src/data.js — run: node scripts/generate-data.mjs

export const FILTERS = [
  { id: 'france', label: 'France', order: 1 },
  { id: 'spain', label: 'Spain', order: 2 },
  { id: 'italy', label: 'Italy', order: 3 },
  { id: 'luxembourg', label: 'Luxembourg', order: 4 },
  { id: 'britain', label: 'Britain', order: 5 },
  { id: 'europe', label: 'Europe', order: 6 },
  { id: 'americas', label: 'Americas', order: 7 },
  { id: 'asia', label: 'Asia & Africa', order: 8 },
  { id: 'orders', label: 'Orders', order: 9 },
];

export const FILTER_LABELS = ['All', ...FILTERS.map((f) => f.label)];

const ERAS = [
  // France
  { id: 'cadet', label: 'Cadet lords, 1272–1589', order: 1 },
  { id: 'france', label: 'Kings of France, 1589–1830', order: 2 },
  { id: 'cadet-princes', label: 'Cadet princes, 1560–1830', order: 3 },
  { id: 'orleans', label: 'Orléans & July Monarchy, 1830', order: 4 },
  // Spain
  { id: 'spain-1700', label: 'Philip V & early Bourbons, 1700–1761', order: 1 },
  { id: 'spain-1761', label: 'Grand royal arms, 1761–1931', order: 2 },
  { id: 'spain-restoration', label: 'Bourbon restoration, 1975–2014', order: 3 },
  // Italy
  { id: 'italy-historic', label: 'Historic Italian arms', order: 1 },
  { id: 'italy-naples', label: 'Naples & Two Sicilies, 1734–1861', order: 2 },
  { id: 'italy-parma', label: 'Bourbon-Parma, 1748–1802', order: 3 },
  { id: 'italy-etruria-lucca', label: 'Etruria & Lucca, 1801–1861', order: 4 },
  // Luxembourg
  { id: 'luxembourg-national', label: 'National arms', order: 1 },
  { id: 'luxembourg-ducal', label: 'Grand Ducal arms', order: 2 },
  // Britain
  { id: 'britain-kingdoms', label: 'Constituent kingdoms', order: 1 },
  { id: 'britain-uk', label: 'United Kingdom, 1837–', order: 2 },
  // Europe
  { id: 'europe-nordic', label: 'Nordic & Baltic', order: 1 },
  { id: 'europe-west', label: 'Western Europe', order: 2 },
  { id: 'europe-central', label: 'Central Europe', order: 3 },
  { id: 'europe-east', label: 'Eastern Europe', order: 4 },
  // Americas
  { id: 'americas-founding', label: 'Founding republics', order: 1 },
  { id: 'americas-imperial', label: 'Empire of Brazil, 1822–1889', order: 2 },
  { id: 'americas-modern', label: 'Modern states', order: 3 },
  // Asia & Africa
  { id: 'asia-monarchies', label: 'Asian monarchies', order: 1 },
  { id: 'asia-republics', label: 'Republican emblems', order: 2 },
  { id: 'africa', label: 'Africa', order: 3 },
  { id: 'pacific', label: 'Australasia', order: 4 },
  { id: 'asia-bourbon', label: 'Bourbon-Bhopal', order: 5 },
  // Orders
  { id: 'orders-crusader', label: 'Crusading orders, 1113–1198', order: 1 },
  { id: 'orders-sovereign', label: 'Sovereign Order of Malta, 1530–', order: 2 },
  // Shared
  { id: 'today', label: 'Today', order: 99 },
];

// [file, title, region, era, dateSort, blurb, subtitle?]
const RAW = [
  ['Arms of Robert de Clermont.svg', 'Robert of Clermont', 'france', 'cadet', 1268, 'Founder of the House of Bourbon in 1272, youngest son of Saint Louis IX of France.', 'France'],
  ['Blason comte fr Clermont (Bourbon).svg', 'Counts of Clermont', 'france', 'cadet', 1272, 'Arms of the Clermont-Bourbon line before the ducal elevation.', 'France'],
  ['Blason duche fr Bourbon (ancien).svg', 'Duchy of Bourbon (ancien)', 'france', 'cadet', 1327, 'The older arms of the duchy: France strewn with fleurs-de-lis, crossed by a red bend to mark a younger branch.', 'France'],
  ['Blason duche fr Bourbon (moderne).svg', 'Duchy of Bourbon (moderne)', 'france', 'cadet', 1450, 'The later arms of the duchy: three fleurs-de-lis, with the red bend of a younger branch.', 'France'],
  ['Blason ville fr Moulins (Allier).svg', 'Moulins', 'france', 'cadet', 1400, 'Arms of Moulins, capital of the Duchy of Bourbon in the Bourbonnais.', 'France'],
  ['Arms of Jacques Ier de Bourbon-La Marche.svg', 'Bourbon-La Marche', 'france', 'cadet', 1325, 'Arms of the Bourbon-La Marche cadet branch, extinct in 1438.', 'France'],
  ['Arms of Louis Ier de Bourbon-Vendôme.svg', 'Bourbon-Vendôme', 'france', 'cadet', 1410, 'Arms of Louis I, Count of Vendôme, a direct ancestor of Henry IV.', 'France'],
  ['Arms of Jean VIII de Bourbon-Vendôme.svg', 'Jean VIII de Vendôme', 'france', 'cadet', 1446, 'Arms of Jean VIII, Count of Vendôme, great-great-grandfather of Henry IV.', 'France'],
  ['Arms of Henry IV of France as King of Navarre (1572-1589).svg', 'Henry IV as King of Navarre', 'france', 'france', 1572, 'Arms borne by Henry IV before his 1589 accession as King of France and Navarre.', 'France'],
  ['Blason pays fr FranceAncien.svg', 'France Ancien', 'france', 'france', 1211, 'Fleurs-de-lis strewn across a blue field, used by French kings from the early 13th century until about 1376.', 'France'],
  ['Arms of France (France Moderne).svg', 'France Moderne', 'france', 'france', 1376, 'The field of fleurs-de-lis reduced to three, a change made around 1376 under Charles V and kept by the Bourbons.', 'France'],
  ['Grand Royal Coat of Arms of France.svg', 'Grand Royal Arms of France', 'france', 'france', 1643, 'The full achievement of the King of France with crown, mantle, and orders.', 'France'],
  ['Grand Royal Coat of Arms of France & Navarre (1).svg', 'France & Navarre', 'france', 'france', 1700, 'The grand arms pairing the kingdoms of France and Navarre under the Bourbons.', 'France'],
  ['Armas de Borbón y Navarra.svg', 'Bourbon & Navarre', 'france', 'france', 1700, 'Spanish-style rendering of the combined Bourbon and Navarre arms.', 'France'],
  ['Arms of the Dauphin of France.svg', 'Dauphin of France', 'france', 'france', 1650, 'Arms of the heir apparent to the French throne, bearing the dolphin of Dauphiné.', 'France'],
  ['Arms of Henri de Conde.svg', 'Prince of Condé', 'france', 'cadet-princes', 1560, 'Arms of the Princes of Condé, the most powerful cadet branch after the royal line.', 'Condé'],
  ['Coat of Arms of Henri II de Bourbon-Condé.svg', 'Henri II de Condé', 'france', 'cadet-princes', 1588, 'Personal arms of Henri II, Prince of Condé and father of the Grand Condé.', 'Condé'],
  ['Coat of Arms of Louis Joseph, Prince of Condé.svg', 'Louis Joseph de Condé', 'france', 'cadet-princes', 1756, 'Arms of Louis Joseph, who led an émigré army against the French Revolution.', 'Condé'],
  ['Coat of Arms of François de Bourbon, Prince of Conti.svg', 'Prince of Conti', 'france', 'cadet-princes', 1581, 'Arms of the Princes of Conti, a cadet line of the House of Condé.', 'Conti'],
  ['Coat of Arms of François-Louis de Bourbon-Conti.svg', 'François-Louis de Conti', 'france', 'cadet-princes', 1695, 'Arms of the Grand Conti, who was elected King of Poland in 1697 but never took the throne.', 'Conti'],
  ['Coats of Arms of Gaston of France.svg', "Gaston d'Orléans", 'france', 'cadet-princes', 1626, "Arms of Gaston, Duke of Orléans and brother of Louis XIII.", 'Orléans'],
  ['Coat of arms of Charles, fils de France, count of Artois.svg', 'Count of Artois', 'france', 'cadet-princes', 1757, 'Arms of Charles, Count of Artois, who reigned as Charles X from 1824 to 1830.', 'France'],
  ["Blason comtes fr d'Artois 1.svg", 'Counts of Artois', 'france', 'cadet-princes', 1400, 'Historic arms of the County of Artois, later held by Bourbon princes.', 'France'],
  ['Blason fr duc de Berry moderne.svg', 'Duke of Berry', 'france', 'cadet-princes', 1600, 'Arms of the Duchy of Berry, traditionally granted to younger sons of the king.', 'France'],
  ['Coat of Arms of the July Monarchy (1830-31).svg', 'July Monarchy', 'france', 'orleans', 1830, 'Adopted after the July Revolution of 1830 with the fleurs-de-lis and label of Orléans, then replaced in 1831 by the tablets of the Charter.', 'Orléans'],
  ['Arms of the House of Orléans.svg', 'House of Orléans', 'france', 'orleans', 1661, 'Arms of the Orléans branch, which gave France its last king, Louis-Philippe.', 'Orléans'],
  ['Coat of Arms of Philippe de France, duke of Orléans.svg', 'Philippe, Duke of Orléans', 'france', 'orleans', 1661, 'Arms of Philippe, brother of Louis XIV and founder of the House of Orléans.', 'Orléans'],
  ['Coat of Arms of Louis-Philippe I, King of French as Knight of Garter.svg', 'Louis-Philippe I (Garter)', 'france', 'orleans', 1830, 'Arms of the July Monarchy king, encircled by the Order of the Garter.', 'Orléans'],
  ['COA polish king Stanislas Leszczynski.svg', 'Stanislas Leszczyński', 'france', 'france', 1704, 'Arms of the exiled King of Poland whose daughter Marie became queen consort of Louis XV.', 'Poland'],
  ['COA french queen Marie Leszczynska.svg', 'Marie Leszczyńska', 'france', 'france', 1725, 'Arms of the Polish princess who married Louis XV and united the Leszczyński and Bourbon lines.', 'France'],
  ['Royal Coat of Arms of Spain (1700-1761)-Common Version.svg', 'Spain (1700–1761)', 'spain', 'spain-1700', 1700, 'Common arms of Philip V, the first Bourbon King of Spain.', 'Spain'],
  ['Full Ornamented Royal Coat of Arms of Spain (1700-1761).svg', 'Spain Ornamented (1700–1761)', 'spain', 'spain-1700', 1700, 'The fully ornamented Spanish royal achievement under the early Bourbon dynasty.', 'Spain'],
  ['Full Ornamented Royal Coat of Arms of Spain (1761-1868 and 1874-1931).svg', 'Spain Ornamented (1761–1931)', 'spain', 'spain-1761', 1761, 'The grand Spanish arms under Charles III and his successors through the Restoration.', 'Spain'],
  ['Coat of Arms of Spain (1874-1931) Golden Fleece Variant.svg', 'Spain Golden Fleece (1874–1931)', 'spain', 'spain-1761', 1874, 'Restoration-era Spanish arms displaying the collar of the Order of the Golden Fleece.', 'Spain'],
  ['Coat of Arms of Spanish Monarch.svg', 'Spanish Monarch', 'spain', 'spain-restoration', 1975, 'The personal arms of the reigning King of Spain since the Bourbon restoration.', 'Spain'],
  ['Coat of Arms of Spain.svg', 'Kingdom of Spain', 'spain', 'spain-restoration', 1981, 'The national coat of arms of Spain, quartering the historic Spanish kingdoms.', 'Spain'],
  ['Coat of Arms of Juan Carlos I of Spain.svg', 'Juan Carlos I', 'spain', 'spain-restoration', 1975, 'Personal arms of Juan Carlos I, who restored the Spanish monarchy in 1975.', 'Spain'],
  ['Coat of Arms of Felipe VI of Spain (Member of the Garter Variant).svg', 'Felipe VI', 'spain', 'today', 2014, 'Arms of Felipe VI, King of Spain, in the variant for his membership of the Order of the Garter.', 'Spain'],
  ['Coat of Arms of the Prince of Asturias.svg', 'Prince of Asturias', 'spain', 'today', 2014, 'Arms of the heir to the Spanish throne, traditionally borne by the Prince of Asturias.', 'Spain'],
  ['Arms of Infante Charles of Spain as King of Naples and Sicily.svg', 'King of Naples & Sicily', 'italy', 'italy-naples', 1734, 'Arms of Charles III as Bourbon King of Naples before he became King of Spain.', 'Naples'],
  ['Great Royal Coat of Arms of the Two Sicilies.svg', 'Two Sicilies (grand)', 'italy', 'italy-naples', 1816, 'Grand royal arms of the unified Kingdom of the Two Sicilies under the Bourbons.', 'Two Sicilies'],
  ['Coat of arms of the Kingdom of the Two Sicilies.svg', 'Kingdom of the Two Sicilies', 'italy', 'italy-naples', 1816, 'The kingdom formed by merging the crowns of Naples and Sicily under a Bourbon king.', 'Two Sicilies'],
  ['Lesser Royal Arms of the Two Sicilies.svg', 'Two Sicilies (lesser)', 'italy', 'italy-naples', 1816, 'The simplified royal arms of the Two Sicilies without full heraldic ornaments.', 'Two Sicilies'],
  ['Ducal Coat of Arms of Parma (1748-1802).svg', 'Duchy of Parma', 'italy', 'italy-parma', 1748, 'Arms of the Duchy of Parma, granted to a Bourbon cadet line after the War of Austrian Succession.', 'Parma'],
  ['Coat of arms of the House of Bourbon-Parma.svg', 'House of Bourbon-Parma', 'italy', 'italy-parma', 1748, 'Dynastic arms of the Bourbon-Parma line, which still reigns in Luxembourg today.', 'Parma'],
  ['Lesser Coat of Arms of House of Bourbon-Parma.svg', 'Bourbon-Parma (lesser)', 'italy', 'italy-parma', 1748, 'The simplified shield of the Bourbon-Parma dynasty without full heraldic ornaments.', 'Parma'],
  ['Lesser Arms of Bourbon-Parma.svg', 'Bourbon-Parma (small)', 'italy', 'italy-parma', 1748, 'A compact version of the Bourbon-Parma arms.', 'Parma'],
  ['Great Royal Coat of Arms of Etruria.svg', 'Kingdom of Etruria (grand)', 'italy', 'italy-etruria-lucca', 1801, 'Grand arms of the short-lived Kingdom of Etruria, a Bourbon state in Tuscany.', 'Etruria'],
  ['Middle Royal Coat of Arms of Etruria.svg', 'Kingdom of Etruria (middle)', 'italy', 'italy-etruria-lucca', 1801, 'Middle achievement of Etruria, created for a Bourbon prince under the Treaty of Lunéville.', 'Etruria'],
  ['Coat of Arms of the Duchy of Lucca.svg', 'Duchy of Lucca', 'italy', 'italy-etruria-lucca', 1815, 'Arms of the Duchy of Lucca, held by the Bourbons from 1815 until it passed to Tuscany in 1847.', 'Lucca'],
  ['Coats of Arms of Duchy of Lucca Mantle Variant.svg', 'Duchy of Lucca (mantle)', 'italy', 'italy-etruria-lucca', 1815, 'The Lucca arms displayed with full heraldic mantle and supporters.', 'Lucca'],
  ['Emblem of Italy.svg', 'Italy', 'italy', 'today', 1946, 'The starred cogwheel of the Italian Republic, flanked by olive and oak branches.', 'Italy'],
  ['Coat of arms of Genoa.svg', 'Genoa', 'italy', 'italy-historic', 1098, 'The red cross on white of the maritime republic that rivaled Venice for Mediterranean trade.', 'Genoa'],
  ['Coat of arms of Luxembourg.svg', 'Grand Duchy of Luxembourg', 'luxembourg', 'luxembourg-national', 2000, 'National arms of Luxembourg, whose grand ducal family descends from Bourbon-Parma.', 'Luxembourg'],
  ['Arms of Grand Duke of Luxembourg (House of Bourbon-Parma).svg', 'Grand Duke of Luxembourg', 'luxembourg', 'luxembourg-ducal', 2000, 'Personal arms of the Grand Duke bearing the Bourbon-Parma dynastic shield.', 'Luxembourg'],
  ['Greater coat of arms of the Grand Duke of Luxembourg (2000).svg', 'Grand Duke (grand)', 'luxembourg', 'luxembourg-ducal', 2000, 'The full heraldic achievement of the Grand Duke of Luxembourg since 2000.', 'Luxembourg'],
  ['Royal Coat of Arms of the United Kingdom.svg', 'United Kingdom', 'britain', 'britain-uk', 1837, 'The royal arms of the United Kingdom, quartering England, Scotland, and Ireland.', 'UK'],
  ['Coat of arms of the United Kingdom.svg', 'United Kingdom (variant)', 'britain', 'britain-uk', 1837, 'An alternate rendering of the UK royal achievement.', 'UK'],
  ['Royal Arms of England.svg', 'England', 'britain', 'britain-kingdoms', 1154, 'The three lions passant guardant — among the most recognizable arms in heraldry.', 'England'],
  ['Royal coat of arms of Scotland.svg', 'Scotland', 'britain', 'britain-kingdoms', 1603, 'The red lion rampant on a gold field, borne by Scottish monarchs since the 12th century.', 'Scotland'],
  ['Coat of arms of Ireland.svg', 'Ireland', 'britain', 'britain-kingdoms', 1541, 'The gold harp on a blue field, symbol of Ireland in the British royal achievement.', 'Ireland'],
  ['Coat of arms of Germany.svg', 'Germany', 'europe', 'europe-central', 1950, 'The federal eagle of modern Germany, rooted in centuries of Holy Roman and imperial tradition.', 'Germany'],
  ['Reichsadler.svg', 'German Empire', 'europe', 'europe-central', 1871, 'The imperial eagle, a symbol of German rulers since the Holy Roman Empire.', 'Germany'],
  ['Coat of arms of Prussia.svg', 'Prussia', 'europe', 'europe-central', 1701, 'The black eagle of Prussia — the military powerhouse that unified Germany.', 'Prussia'],
  ['Coat of arms of Austria.svg', 'Austria', 'europe', 'europe-central', 1918, 'The red-white-red triband shield of the Austrian Republic, derived from the Babenberg dukes.', 'Austria'],
  ['Coat of arms of Hungary.svg', 'Hungary', 'europe', 'europe-central', 1000, 'The patriarchal cross beside red and silver stripes, beneath the Holy Crown of Hungary.', 'Hungary'],
  ['Coat of arms of the Polish-Lithuanian Commonwealth.svg', 'Polish-Lithuanian Commonwealth', 'europe', 'europe-central', 1569, 'The quartered eagle and Vytis of one of the largest states in Renaissance Europe.', 'Poland'],
  ['Coat of arms of the Russian Empire.svg', 'Russian Empire', 'europe', 'europe-east', 1883, 'The double-headed eagle of the Romanovs, surrounded by the arms of the empire\'s lands.', 'Russia'],
  ['Middle Coat of Arms of the Russian Empire.svg', 'Russian Empire (middle)', 'europe', 'europe-east', 1883, 'The middle achievement of imperial Russia with full mantle and imperial crown.', 'Russia'],
  ['Lesser Coat of Arms of Russian Empire.svg', 'Russian Empire (lesser)', 'europe', 'europe-east', 1883, 'The simplified imperial eagle used on everyday documents and seals.', 'Russia'],
  ['Greater coat of arms of Sweden.svg', 'Sweden (grand)', 'europe', 'europe-nordic', 1908, 'The greater arms of Sweden quartering the three crowns and the lion of the House of Bjelbo.', 'Sweden'],
  ['Coat of arms of Sweden.svg', 'Sweden', 'europe', 'europe-nordic', 1908, 'The three crowns of Sweden on a blue field — one of the oldest national emblems in Europe.', 'Sweden'],
  ['Royal coat of arms of Denmark.svg', 'Denmark', 'europe', 'europe-nordic', 1194, 'Among the oldest royal arms in continuous use — three blue lions and nine hearts since the 12th century.', 'Denmark'],
  ['Coat of arms of Norway.svg', 'Norway', 'europe', 'europe-nordic', 1280, 'The crowned lion of Norway, holding the axe of Saint Olav since about 1280.', 'Norway'],
  ['Royal coat of arms of the Netherlands.svg', 'Netherlands', 'europe', 'europe-west', 1815, 'The royal arms of the Kingdom of the Netherlands with the lion of Nassau.', 'Netherlands'],
  ['Coat of arms of the Netherlands.svg', 'Netherlands (national)', 'europe', 'europe-west', 1815, 'The national coat of arms crowned with the royal crown and supported by lions.', 'Netherlands'],
  ['Coat of arms of Portugal.svg', 'Portugal', 'europe', 'europe-west', 1143, 'Five small shields ringed by seven castles, set on an armillary sphere from the age of navigation.', 'Portugal'],
  ['Coat of arms of Monaco.svg', 'Monaco', 'europe', 'europe-west', 1297, 'The red and silver lozenges of the Grimaldi dynasty, supported by two armed monks.', 'Monaco'],
  ['Coat of arms of the United States.svg', 'United States', 'americas', 'americas-founding', 1782, 'The bald eagle, olive branch, and arrows — adopted by the Continental Congress in 1782.', 'USA'],
  ['Coat of arms of the Empire of Brazil.svg', 'Empire of Brazil', 'americas', 'americas-imperial', 1822, 'Imperial arms of Pedro I and Pedro II of the House of Braganza, who ruled until 1889.', 'Brazil'],
  ['Coat of arms of Canada.svg', 'Canada', 'americas', 'americas-modern', 1921, 'The royal arms of Canada with maple leaves, lions, and fleurs-de-lis quartered.', 'Canada'],
  ['Coat of arms of Mexico.svg', 'Mexico', 'americas', 'americas-modern', 1968, 'The golden eagle devouring a serpent atop a prickly pear — the Aztec founding legend.', 'Mexico'],
  ['Imperial Seal of Japan.svg', 'Japan (Imperial)', 'asia', 'asia-monarchies', 1870, 'The chrysanthemum seal of the Japanese Emperor, among the oldest imperial emblems in the world.', 'Japan'],
  ['Coat of arms of Iran.svg', 'Iran', 'asia', 'asia-monarchies', 1925, 'The lion and sun of Persia beneath the Pahlavi crown — symbol of the Iranian monarchy.', 'Iran'],
  ['National Emblem of India.svg', 'India', 'asia', 'asia-republics', 1950, 'The Lion Capital of Ashoka adapted as the emblem of the Republic of India.', 'India'],
  ['Coat of arms of Ethiopia.svg', 'Ethiopia', 'asia', 'africa', 1941, 'The crowned lion of Judah holding a cross — arms of the Solomonic dynasty of Ethiopia.', 'Ethiopia'],
  ['Coat of arms of South Africa.svg', 'South Africa', 'asia', 'africa', 2000, 'The arms of post-apartheid South Africa, with a secretary bird, a protea, and a motto in the extinct ǀXam language.', 'South Africa'],
  ['Coat of arms of Australia.svg', 'Australia', 'asia', 'pacific', 1912, 'The Commonwealth arms with kangaroo and emu supporters, granted by George V.', 'Australia'],
  ['Coat of arms of the house of Bourbon-Bhopal.svg', 'Bourbon-Bhopal', 'asia', 'asia-bourbon', 1800, 'Arms of the disputed Indian branch claiming descent from the Dukes of Bourbon.', 'India'],
  ['Coat of arms of the Teutonic Order.svg', 'Teutonic Order', 'orders', 'orders-crusader', 1198, 'The black cross on white of the crusading knights who conquered Prussia and the Baltic.', 'Teutonic Order'],
  ['Coat of arms of the Knights Hospitaller.svg', 'Knights Hospitaller', 'orders', 'orders-crusader', 1113, 'The eight-pointed cross of the Order of Saint John, defenders of Rhodes and Malta.', 'Hospitallers'],
  ['Coat of arms of the Sovereign Military Order of Malta.svg', 'Order of Malta', 'orders', 'orders-sovereign', 1530, 'The sovereign arms of the Knights of Malta — a state without territory but with centuries of history.', 'Malta'],
];

function esc(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

const lines = [];
lines.push(`export const FILTERS = ${JSON.stringify(FILTERS, null, 2)};`);
lines.push('');
lines.push(`export const FILTER_LABELS = ${JSON.stringify(FILTER_LABELS)};`);
lines.push('');
lines.push(`export const ERAS = ${JSON.stringify(ERAS, null, 2)};`);
lines.push('');
lines.push(`function slugify(filename) {
  return filename
    .replace(/\\.svg$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}`);
lines.push('');
lines.push(`function entry(file, title, region, era, dateSort, blurb, subtitle = '') {
  const slug = slugify(file);
  return {
    file,
    src: \`/assets/\${slug}.png\`,
    title,
    region,
    era,
    dateSort,
    blurb,
    subtitle,
    commonsUrl: \`https://commons.wikimedia.org/wiki/\${encodeURIComponent(\`File:\${file}\`)}\`,
  };
}`);
lines.push('');
lines.push('export const ARMS = [');
for (const row of RAW) {
  const [file, title, region, era, dateSort, blurb, subtitle = ''] = row;
  lines.push(`  entry('${esc(file)}', '${esc(title)}', '${region}', '${era}', ${dateSort}, '${esc(blurb)}', '${esc(subtitle)}'),`);
}
lines.push('];');
lines.push('');
lines.push(`export function getEraLabel(eraId) {
  return ERAS.find((e) => e.id === eraId)?.label ?? eraId;
}

export function getEraOrder(eraId) {
  return ERAS.find((e) => e.id === eraId)?.order ?? 99;
}`);
lines.push('');
lines.push(`export function getRegionLabel(regionId) {
  return FILTERS.find((f) => f.id === regionId)?.label ?? regionId;
}`);
lines.push('');
lines.push(`export function getRegionOrder(regionId) {
  return FILTERS.find((f) => f.id === regionId)?.order ?? 99;
}`);
lines.push('');
lines.push(`export function labelToRegionId(label) {
  if (label === 'All') return 'all';
  return FILTERS.find((f) => f.label === label)?.id ?? label.toLowerCase();
}`);

import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data.js');
writeFileSync(out, lines.join('\n') + '\n');
console.log(`Wrote ${RAW.length} entries to src/data.js`);
