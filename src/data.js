export const FILTERS = [
  {
    "id": "france",
    "label": "France",
    "order": 1
  },
  {
    "id": "spain",
    "label": "Spain",
    "order": 2
  },
  {
    "id": "italy",
    "label": "Italy",
    "order": 3
  },
  {
    "id": "luxembourg",
    "label": "Luxembourg",
    "order": 4
  },
  {
    "id": "britain",
    "label": "Britain",
    "order": 5
  },
  {
    "id": "europe",
    "label": "Europe",
    "order": 6
  },
  {
    "id": "americas",
    "label": "Americas",
    "order": 7
  },
  {
    "id": "asia",
    "label": "Asia & Africa",
    "order": 8
  },
  {
    "id": "orders",
    "label": "Orders",
    "order": 9
  }
];

export const FILTER_LABELS = ["All","France","Spain","Italy","Luxembourg","Britain","Europe","Americas","Asia & Africa","Orders"];

export const ERAS = [
  {
    "id": "cadet",
    "label": "Cadet lords, 1272–1589",
    "order": 1
  },
  {
    "id": "france",
    "label": "Kings of France, 1589–1830",
    "order": 2
  },
  {
    "id": "cadet-princes",
    "label": "Cadet princes, 1560–1830",
    "order": 3
  },
  {
    "id": "orleans",
    "label": "Orléans & July Monarchy, 1830",
    "order": 4
  },
  {
    "id": "spain-1700",
    "label": "Philip V & early Bourbons, 1700–1761",
    "order": 1
  },
  {
    "id": "spain-1761",
    "label": "Grand royal arms, 1761–1931",
    "order": 2
  },
  {
    "id": "spain-restoration",
    "label": "Bourbon restoration, 1975–2014",
    "order": 3
  },
  {
    "id": "italy-historic",
    "label": "Historic Italian arms",
    "order": 1
  },
  {
    "id": "italy-naples",
    "label": "Naples & Two Sicilies, 1734–1861",
    "order": 2
  },
  {
    "id": "italy-parma",
    "label": "Bourbon-Parma, 1748–1802",
    "order": 3
  },
  {
    "id": "italy-etruria-lucca",
    "label": "Etruria & Lucca, 1801–1861",
    "order": 4
  },
  {
    "id": "luxembourg-national",
    "label": "National arms",
    "order": 1
  },
  {
    "id": "luxembourg-ducal",
    "label": "Grand Ducal arms",
    "order": 2
  },
  {
    "id": "britain-kingdoms",
    "label": "Constituent kingdoms",
    "order": 1
  },
  {
    "id": "britain-uk",
    "label": "United Kingdom, 1837–",
    "order": 2
  },
  {
    "id": "europe-nordic",
    "label": "Nordic & Baltic",
    "order": 1
  },
  {
    "id": "europe-west",
    "label": "Western Europe",
    "order": 2
  },
  {
    "id": "europe-central",
    "label": "Central Europe",
    "order": 3
  },
  {
    "id": "europe-east",
    "label": "Eastern Europe",
    "order": 4
  },
  {
    "id": "americas-founding",
    "label": "Founding republics",
    "order": 1
  },
  {
    "id": "americas-imperial",
    "label": "Empire of Brazil, 1822–1889",
    "order": 2
  },
  {
    "id": "americas-modern",
    "label": "Modern states",
    "order": 3
  },
  {
    "id": "asia-monarchies",
    "label": "Asian monarchies",
    "order": 1
  },
  {
    "id": "asia-republics",
    "label": "Republican emblems",
    "order": 2
  },
  {
    "id": "africa",
    "label": "Africa",
    "order": 3
  },
  {
    "id": "pacific",
    "label": "Australasia",
    "order": 4
  },
  {
    "id": "asia-bourbon",
    "label": "Bourbon-Bhopal",
    "order": 5
  },
  {
    "id": "orders-crusader",
    "label": "Crusading orders, 1113–1198",
    "order": 1
  },
  {
    "id": "orders-sovereign",
    "label": "Sovereign Order of Malta, 1530–",
    "order": 2
  },
  {
    "id": "today",
    "label": "Today",
    "order": 99
  }
];

function slugify(filename) {
  return filename
    .replace(/\.svg$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function entry(file, title, region, era, dateSort, blurb, subtitle = '') {
  const slug = slugify(file);
  return {
    file,
    src: `/assets/${slug}.png`,
    title,
    region,
    era,
    dateSort,
    blurb,
    subtitle,
    commonsUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(`File:${file}`)}`,
  };
}

export const ARMS = [
  entry('Arms of Robert de Clermont.svg', 'Robert of Clermont', 'france', 'cadet', 1268, 'Founder of the House of Bourbon in 1272, youngest son of Saint Louis IX of France.', 'France'),
  entry('Blason comte fr Clermont (Bourbon).svg', 'Counts of Clermont', 'france', 'cadet', 1272, 'Arms of the Clermont-Bourbon line before the ducal elevation.', 'France'),
  entry('Blason duche fr Bourbon (ancien).svg', 'Duchy of Bourbon (ancien)', 'france', 'cadet', 1327, 'The older arms of the duchy: France strewn with fleurs-de-lis, crossed by a red bend to mark a younger branch.', 'France'),
  entry('Blason duche fr Bourbon (moderne).svg', 'Duchy of Bourbon (moderne)', 'france', 'cadet', 1450, 'The later arms of the duchy: three fleurs-de-lis, with the red bend of a younger branch.', 'France'),
  entry('Blason ville fr Moulins (Allier).svg', 'Moulins', 'france', 'cadet', 1400, 'Arms of Moulins, capital of the Duchy of Bourbon in the Bourbonnais.', 'France'),
  entry('Arms of Jacques Ier de Bourbon-La Marche.svg', 'Bourbon-La Marche', 'france', 'cadet', 1325, 'Arms of the Bourbon-La Marche cadet branch, extinct in 1438.', 'France'),
  entry('Arms of Louis Ier de Bourbon-Vendôme.svg', 'Bourbon-Vendôme', 'france', 'cadet', 1410, 'Arms of Louis I, Count of Vendôme, a direct ancestor of Henry IV.', 'France'),
  entry('Arms of Jean VIII de Bourbon-Vendôme.svg', 'Jean VIII de Vendôme', 'france', 'cadet', 1446, 'Arms of Jean VIII, Count of Vendôme, great-great-grandfather of Henry IV.', 'France'),
  entry('Arms of Henry IV of France as King of Navarre (1572-1589).svg', 'Henry IV as King of Navarre', 'france', 'france', 1572, 'Arms borne by Henry IV before his 1589 accession as King of France and Navarre.', 'France'),
  entry('Blason pays fr FranceAncien.svg', 'France Ancien', 'france', 'france', 1211, 'Fleurs-de-lis strewn across a blue field, used by French kings from the early 13th century until about 1376.', 'France'),
  entry('Arms of France (France Moderne).svg', 'France Moderne', 'france', 'france', 1376, 'The field of fleurs-de-lis reduced to three, a change made around 1376 under Charles V and kept by the Bourbons.', 'France'),
  entry('Grand Royal Coat of Arms of France.svg', 'Grand Royal Arms of France', 'france', 'france', 1643, 'The full version of the King of France\'s arms, with the crown, the collars of his orders, and the mantle (the cloak draped behind the shield).', 'France'),
  entry('Grand Royal Coat of Arms of France & Navarre (1).svg', 'France & Navarre', 'france', 'france', 1700, 'The arms of France and Navarre side by side, from when the Bourbons ruled both.', 'France'),
  entry('Armas de Borbón y Navarra.svg', 'Bourbon & Navarre', 'france', 'france', 1700, 'The Bourbon and Navarre arms on one shield, drawn in the Spanish style.', 'France'),
  entry('Arms of the Dauphin of France.svg', 'Dauphin of France', 'france', 'france', 1650, 'Arms of the heir apparent to the French throne, bearing the dolphin of Dauphiné.', 'France'),
  entry('Arms of Henri de Conde.svg', 'Prince of Condé', 'france', 'cadet-princes', 1560, 'Arms of the Princes of Condé, a younger branch of the Bourbons.', 'Condé'),
  entry('Coat of Arms of Henri II de Bourbon-Condé.svg', 'Henri II de Condé', 'france', 'cadet-princes', 1588, 'Personal arms of Henri II, Prince of Condé and father of the Grand Condé.', 'Condé'),
  entry('Coat of Arms of Louis Joseph, Prince of Condé.svg', 'Louis Joseph de Condé', 'france', 'cadet-princes', 1756, 'Arms of Louis Joseph, who led an émigré army against the French Revolution.', 'Condé'),
  entry('Coat of Arms of François de Bourbon, Prince of Conti.svg', 'Prince of Conti', 'france', 'cadet-princes', 1581, 'Arms of the Princes of Conti, a cadet line of the House of Condé.', 'Conti'),
  entry('Coat of Arms of François-Louis de Bourbon-Conti.svg', 'François-Louis de Conti', 'france', 'cadet-princes', 1695, 'Arms of the Grand Conti, who was elected King of Poland in 1697 but never took the throne.', 'Conti'),
  entry('Coats of Arms of Gaston of France.svg', 'Gaston d\'Orléans', 'france', 'cadet-princes', 1626, 'Arms of Gaston, Duke of Orléans and brother of Louis XIII.', 'Orléans'),
  entry('Coat of arms of Charles, fils de France, count of Artois.svg', 'Count of Artois', 'france', 'cadet-princes', 1757, 'Arms of Charles, Count of Artois, who reigned as Charles X from 1824 to 1830.', 'France'),
  entry('Blason comtes fr d\'Artois 1.svg', 'Counts of Artois', 'france', 'cadet-princes', 1400, 'Historic arms of the County of Artois, later held by Bourbon princes.', 'France'),
  entry('Blason fr duc de Berry moderne.svg', 'Duke of Berry', 'france', 'cadet-princes', 1600, 'Arms of the Duchy of Berry, which usually went to one of the king\'s younger sons.', 'France'),
  entry('Coat of Arms of the July Monarchy (1830-31).svg', 'July Monarchy', 'france', 'orleans', 1830, 'Adopted after the July Revolution of 1830 with the fleurs-de-lis and label of Orléans, then replaced in 1831 by the tablets of the Charter.', 'Orléans'),
  entry('Arms of the House of Orléans.svg', 'House of Orléans', 'france', 'orleans', 1661, 'Arms of the Orléans branch, which gave France its last king, Louis-Philippe.', 'Orléans'),
  entry('Coat of Arms of Philippe de France, duke of Orléans.svg', 'Philippe, Duke of Orléans', 'france', 'orleans', 1661, 'Arms of Philippe, brother of Louis XIV and founder of the House of Orléans.', 'Orléans'),
  entry('Coat of Arms of Louis-Philippe I, King of French as Knight of Garter.svg', 'Louis-Philippe I (Garter)', 'france', 'orleans', 1830, 'Arms of the July Monarchy king, encircled by the Order of the Garter.', 'Orléans'),
  entry('COA polish king Stanislas Leszczynski.svg', 'Stanislas Leszczyński', 'france', 'france', 1704, 'Arms of the exiled King of Poland whose daughter Marie became queen consort of Louis XV.', 'Poland'),
  entry('COA french queen Marie Leszczynska.svg', 'Marie Leszczyńska', 'france', 'france', 1725, 'Arms of the Polish princess who married Louis XV. The French arms are on the left and her family\'s are on the right.', 'France'),
  entry('Royal Coat of Arms of Spain (1700-1761)-Common Version.svg', 'Spain (1700–1761)', 'spain', 'spain-1700', 1700, 'Common arms of Philip V, the first Bourbon King of Spain.', 'Spain'),
  entry('Full Ornamented Royal Coat of Arms of Spain (1700-1761).svg', 'Spain Ornamented (1700–1761)', 'spain', 'spain-1700', 1700, 'The Spanish royal arms with every ornament included, from the early Bourbon kings.', 'Spain'),
  entry('Full Ornamented Royal Coat of Arms of Spain (1761-1868 and 1874-1931).svg', 'Spain Ornamented (1761–1931)', 'spain', 'spain-1761', 1761, 'The full Spanish royal arms, used by Charles III and his successors through the Restoration.', 'Spain'),
  entry('Coat of Arms of Spain (1874-1931) Golden Fleece Variant.svg', 'Spain Golden Fleece (1874–1931)', 'spain', 'spain-1761', 1874, 'Spanish arms from the Restoration, with the collar of the Order of the Golden Fleece around the shield.', 'Spain'),
  entry('Coat of Arms of Spanish Monarch.svg', 'Spanish Monarch', 'spain', 'spain-restoration', 1975, 'The personal arms of the reigning King of Spain since the Bourbon restoration.', 'Spain'),
  entry('Coat of Arms of Spain.svg', 'Kingdom of Spain', 'spain', 'spain-restoration', 1981, 'The national arms of Spain. Each of the historic Spanish kingdoms gets its own section of the shield.', 'Spain'),
  entry('Coat of Arms of Juan Carlos I of Spain.svg', 'Juan Carlos I', 'spain', 'spain-restoration', 1975, 'Personal arms of Juan Carlos I, who restored the Spanish monarchy in 1975.', 'Spain'),
  entry('Coat of Arms of Felipe VI of Spain (Member of the Garter Variant).svg', 'Felipe VI', 'spain', 'today', 2014, 'Arms of Felipe VI, King of Spain, in the variant for his membership of the Order of the Garter.', 'Spain'),
  entry('Coat of Arms of the Prince of Asturias.svg', 'Prince of Asturias', 'spain', 'today', 2014, 'Arms of the heir to the Spanish throne, who holds the title Prince of Asturias.', 'Spain'),
  entry('Arms of Infante Charles of Spain as King of Naples and Sicily.svg', 'King of Naples & Sicily', 'italy', 'italy-naples', 1734, 'Arms of Charles III as Bourbon King of Naples before he became King of Spain.', 'Naples'),
  entry('Great Royal Coat of Arms of the Two Sicilies.svg', 'Two Sicilies (grand)', 'italy', 'italy-naples', 1816, 'Grand royal arms of the unified Kingdom of the Two Sicilies under the Bourbons.', 'Two Sicilies'),
  entry('Coat of arms of the Kingdom of the Two Sicilies.svg', 'Kingdom of the Two Sicilies', 'italy', 'italy-naples', 1816, 'The kingdom formed by merging the crowns of Naples and Sicily under a Bourbon king.', 'Two Sicilies'),
  entry('Lesser Royal Arms of the Two Sicilies.svg', 'Two Sicilies (lesser)', 'italy', 'italy-naples', 1816, 'A simpler version of the Two Sicilies royal arms, with just the shield.', 'Two Sicilies'),
  entry('Ducal Coat of Arms of Parma (1748-1802).svg', 'Duchy of Parma', 'italy', 'italy-parma', 1748, 'Arms of the Duchy of Parma, granted to a Bourbon cadet line after the War of Austrian Succession.', 'Parma'),
  entry('Coat of arms of the House of Bourbon-Parma.svg', 'House of Bourbon-Parma', 'italy', 'italy-parma', 1748, 'Family arms of the Bourbon-Parma line, which still reigns in Luxembourg.', 'Parma'),
  entry('Lesser Coat of Arms of House of Bourbon-Parma.svg', 'Bourbon-Parma (lesser)', 'italy', 'italy-parma', 1748, 'A simpler version of the Bourbon-Parma arms.', 'Parma'),
  entry('Lesser Arms of Bourbon-Parma.svg', 'Bourbon-Parma (small)', 'italy', 'italy-parma', 1748, 'A compact version of the Bourbon-Parma arms.', 'Parma'),
  entry('Great Royal Coat of Arms of Etruria.svg', 'Kingdom of Etruria (grand)', 'italy', 'italy-etruria-lucca', 1801, 'The full arms of Etruria, a Bourbon kingdom in Tuscany that didn\'t last long.', 'Etruria'),
  entry('Middle Royal Coat of Arms of Etruria.svg', 'Kingdom of Etruria (middle)', 'italy', 'italy-etruria-lucca', 1801, 'The middle version of Etruria\'s arms. The kingdom was created for a Bourbon prince under the Treaty of Lunéville.', 'Etruria'),
  entry('Coat of Arms of the Duchy of Lucca.svg', 'Duchy of Lucca', 'italy', 'italy-etruria-lucca', 1815, 'Arms of the Duchy of Lucca, held by the Bourbons from 1815 until it passed to Tuscany in 1847.', 'Lucca'),
  entry('Coats of Arms of Duchy of Lucca Mantle Variant.svg', 'Duchy of Lucca (mantle)', 'italy', 'italy-etruria-lucca', 1815, 'The Lucca arms with a mantle, the cloak draped behind the shield.', 'Lucca'),
  entry('Emblem of Italy.svg', 'Italy', 'italy', 'today', 1946, 'The starred cogwheel of the Italian Republic, flanked by olive and oak branches.', 'Italy'),
  entry('Coat of arms of Genoa.svg', 'Genoa', 'italy', 'italy-historic', 1098, 'A red cross on white, from the maritime republic that competed with Venice for Mediterranean trade.', 'Genoa'),
  entry('Coat of arms of Luxembourg.svg', 'Grand Duchy of Luxembourg', 'luxembourg', 'luxembourg-national', 2000, 'National arms of Luxembourg, whose grand ducal family descends from Bourbon-Parma.', 'Luxembourg'),
  entry('Arms of Grand Duke of Luxembourg (House of Bourbon-Parma).svg', 'Grand Duke of Luxembourg', 'luxembourg', 'luxembourg-ducal', 2000, 'Personal arms of the Grand Duke, with the Bourbon-Parma shield in the middle.', 'Luxembourg'),
  entry('Greater coat of arms of the Grand Duke of Luxembourg (2000).svg', 'Grand Duke (grand)', 'luxembourg', 'luxembourg-ducal', 2000, 'The full version of the Grand Duke of Luxembourg\'s arms, used since 2000.', 'Luxembourg'),
  entry('Royal Coat of Arms of the United Kingdom.svg', 'United Kingdom', 'britain', 'britain-uk', 1837, 'The royal arms of the United Kingdom. England, Scotland, and Ireland share the shield.', 'UK'),
  entry('Coat of arms of the United Kingdom.svg', 'United Kingdom (variant)', 'britain', 'britain-uk', 1837, 'Another drawing of the UK royal arms.', 'UK'),
  entry('Royal Arms of England.svg', 'England', 'britain', 'britain-kingdoms', 1154, 'Three gold lions, walking with their heads turned to face you. The heraldic term for that pose is passant guardant.', 'England'),
  entry('Royal coat of arms of Scotland.svg', 'Scotland', 'britain', 'britain-kingdoms', 1603, 'A red lion up on its hind legs (the term is rampant) on gold. Scottish monarchs have used it since the 12th century.', 'Scotland'),
  entry('Coat of arms of Ireland.svg', 'Ireland', 'britain', 'britain-kingdoms', 1541, 'A gold harp on blue. It also stands for Ireland in the British royal arms.', 'Ireland'),
  entry('Coat of arms of Germany.svg', 'Germany', 'europe', 'europe-central', 1950, 'The federal eagle of modern Germany. German rulers used an eagle as far back as the Holy Roman Empire.', 'Germany'),
  entry('Coat of arms of Prussia.svg', 'Prussia', 'europe', 'europe-central', 1701, 'The black eagle of Prussia, the kingdom that led the unification of Germany.', 'Prussia'),
  entry('Coat of arms of Austria.svg', 'Austria', 'europe', 'europe-central', 1918, 'The eagle of the Austrian Republic. The red-white-red shield on its chest goes back to the Babenberg dukes.', 'Austria'),
  entry('Coat of arms of Hungary.svg', 'Hungary', 'europe', 'europe-central', 1000, 'A double-barred cross next to red and silver stripes, with the Holy Crown of Hungary on top.', 'Hungary'),
  entry('Coat of arms of the Polish-Lithuanian Commonwealth.svg', 'Polish-Lithuanian Commonwealth', 'europe', 'europe-central', 1569, 'The Polish eagle and the Lithuanian knight (called the Vytis), from when the two were one state.', 'Poland'),
  entry('Coat of arms of the Russian Empire.svg', 'Russian Empire', 'europe', 'europe-east', 1883, 'The double-headed eagle of the Romanovs on a gold shield.', 'Russia'),
  entry('Middle Coat of Arms of the Russian Empire.svg', 'Russian Empire (middle)', 'europe', 'europe-east', 1883, 'The middle version of the imperial arms, ringed by the arms of the empire\'s lands.', 'Russia'),
  entry('Lesser Coat of Arms of Russian Empire.svg', 'Russian Empire (lesser)', 'europe', 'europe-east', 1883, 'A simpler version of the imperial eagle, used on everyday documents and seals.', 'Russia'),
  entry('Greater coat of arms of Sweden.svg', 'Sweden (grand)', 'europe', 'europe-nordic', 1908, 'The full Swedish arms, with the three crowns and the lion of the House of Bjelbo.', 'Sweden'),
  entry('Coat of arms of Sweden.svg', 'Sweden', 'europe', 'europe-nordic', 1908, 'Sweden\'s three gold crowns on blue, without the extras.', 'Sweden'),
  entry('Royal coat of arms of Denmark.svg', 'Denmark', 'europe', 'europe-nordic', 1194, 'Three blue lions and nine hearts, in use since the 12th century. They\'re in the top left of the shield.', 'Denmark'),
  entry('Coat of arms of Norway.svg', 'Norway', 'europe', 'europe-nordic', 1280, 'A crowned lion holding the axe of Saint Olav, in use since about 1280.', 'Norway'),
  entry('Royal coat of arms of the Netherlands.svg', 'Netherlands', 'europe', 'europe-west', 1815, 'The royal arms of the Netherlands, with the lion of Nassau.', 'Netherlands'),
  entry('Coat of arms of the Netherlands.svg', 'Netherlands (national)', 'europe', 'europe-west', 1815, 'The national arms, with the royal crown on top and a lion on each side.', 'Netherlands'),
  entry('Coat of arms of Portugal.svg', 'Portugal', 'europe', 'europe-west', 1143, 'Five small shields ringed by seven castles. The gold rings behind them are an armillary sphere, a model of the heavens tied to the Portuguese voyages of discovery.', 'Portugal'),
  entry('Coat of arms of Monaco.svg', 'Monaco', 'europe', 'europe-west', 1297, 'The red and silver diamonds of the Grimaldi family, held up by two monks with swords.', 'Monaco'),
  entry('Coat of arms of the United States.svg', 'United States', 'americas', 'americas-founding', 1782, 'Thirteen stripes under a blue band, adopted by Congress in 1782. On the Great Seal, the bald eagle wears this shield on its chest.', 'USA'),
  entry('Coat of arms of the Empire of Brazil.svg', 'Empire of Brazil', 'americas', 'americas-imperial', 1822, 'Imperial arms of Pedro I and Pedro II of the House of Braganza, who ruled until 1889.', 'Brazil'),
  entry('Coat of arms of Canada.svg', 'Canada', 'americas', 'americas-modern', 1921, 'The royal arms of Canada, with lions, fleurs-de-lis, and maple leaves.', 'Canada'),
  entry('Coat of arms of Mexico.svg', 'Mexico', 'americas', 'americas-modern', 1968, 'A golden eagle eating a snake on top of a prickly pear, from the Aztec founding legend.', 'Mexico'),
  entry('Imperial Seal of Japan.svg', 'Japan (Imperial)', 'asia', 'asia-monarchies', 1870, 'The chrysanthemum seal of the Japanese Emperor.', 'Japan'),
  entry('Coat of arms of Iran.svg', 'Iran', 'asia', 'asia-republics', 1980, 'The emblem of the Islamic Republic, adopted in 1980. The four crescents and the sword are a stylized way of writing "Allah", and the whole shape looks like a tulip.', 'Iran'),
  entry('National Emblem of India.svg', 'India', 'asia', 'asia-republics', 1950, 'The Lion Capital of Ashoka, used as the emblem of the Republic of India.', 'India'),
  entry('Coat of arms of Ethiopia.svg', 'Ethiopia', 'asia', 'africa', 1996, 'A gold star on blue, used since 1996. The star stands for the unity of Ethiopia\'s people.', 'Ethiopia'),
  entry('Coat of arms of South Africa.svg', 'South Africa', 'asia', 'africa', 2000, 'South Africa\'s arms since the end of apartheid, with a secretary bird, a protea, and a motto in ǀXam, an extinct language.', 'South Africa'),
  entry('Coat of arms of Australia.svg', 'Australia', 'asia', 'pacific', 1912, 'A kangaroo and an emu hold up the shield. George V granted these arms.', 'Australia'),
  entry('Coat of arms of the house of Bourbon-Bhopal.svg', 'Bourbon-Bhopal', 'asia', 'asia-bourbon', 1800, 'Arms of an Indian family that claims descent from the Dukes of Bourbon. The claim is disputed.', 'India'),
  entry('Coat of arms of the Teutonic Order.svg', 'Teutonic Order', 'orders', 'orders-crusader', 1198, 'A black cross on white, from the crusading knights who conquered Prussia and the Baltic.', 'Teutonic Order'),
  entry('Coat of arms of the Knights Hospitaller.svg', 'Knights Hospitaller', 'orders', 'orders-crusader', 1113, 'A white cross on red, from the Order of Saint John, who defended Rhodes and Malta.', 'Hospitallers'),
  entry('Coat of arms of the Sovereign Military Order of Malta.svg', 'Order of Malta', 'orders', 'orders-sovereign', 1530, 'Arms of the Knights of Malta, a sovereign order that doesn\'t have any territory.', 'Malta'),
  entry('Coat of arms of Finland 2.svg', 'Finland', 'europe', 'europe-nordic', 1580, 'A crowned lion with an armored human arm, swinging one sword while it stands on another. The design goes back to around 1580.', 'Finland'),
  entry('Coat of arms of Iceland.svg', 'Iceland', 'europe', 'europe-nordic', 1944, 'The four protectors of Iceland hold up the shield: a bull, an eagle (or griffin), a dragon, and a giant. Each one looks after its own part of the island.', 'Iceland'),
  entry('Coat of arms of Lithuania.svg', 'Lithuania', 'europe', 'europe-nordic', 1991, 'The knight is called the Vytis. Riders like this first showed up on the seals of Lithuanian rulers in the late 1300s.', 'Lithuania'),
  entry('Coat of arms of Albania.svg', 'Albania', 'europe', 'europe-east', 1998, 'A black double-headed eagle under the helmet of Skanderbeg. The goat on top of the helmet is part of it.', 'Albania'),
  entry('Coat of arms of Vatican City (2023–present).svg', 'Vatican City', 'europe', 'europe-west', 1929, 'Two crossed keys, one gold and one silver, under the papal tiara. Vatican City first adopted its arms in 1929.', 'Vatican City'),
  entry('Coat of arms of Barbados (3).svg', 'Barbados', 'americas', 'americas-modern', 1966, 'A dolphin fish and a pelican hold up the shield. Barbados became a republic in 2021 and kept the arms as they were.', 'Barbados'),
  entry('Coat of arms of Jamaica.svg', 'Jamaica', 'americas', 'americas-modern', 1661, 'Five gold pineapples on a red cross, with a crocodile on top. The first version was granted in 1661, and the current one came after independence in 1962.', 'Jamaica'),
  entry('Coat of arms of Belize.svg', 'Belize', 'americas', 'americas-modern', 1981, 'Two woodcutters stand in front of a mahogany tree. The wreath has 50 leaves for 1950, when the push for independence began.', 'Belize'),
  entry('Escudo de Bolivia.svg', 'Bolivia', 'americas', 'americas-modern', 2004, 'An Andean condor sits on top, with flags, cannons, and laurel branches around the oval.', 'Bolivia'),
  entry('Coat of arms of Chile.svg', 'Chile', 'americas', 'americas-modern', 1834, 'A huemul (an Andean deer) and a condor, both wearing gold naval crowns. The English artist Charles Wood Taylor designed it.', 'Chile'),
  entry('Coat of arms of Colombia.svg', 'Colombia', 'americas', 'americas-modern', 1834, 'An Andean condor holds an olive crown over the shield. The motto is "Libertad y Orden", liberty and order.', 'Colombia'),
  entry('Coat of arms of Haiti.svg', 'Haiti', 'americas', 'americas-modern', 1807, 'A palm tree with a liberty cap on top, surrounded by flags, rifles, and cannons. It was introduced in 1807, and this version dates from 1986.', 'Haiti'),
  entry('Coat of arms of Botswana.svg', 'Botswana', 'asia', 'africa', 1966, 'Two zebras, one holding a tusk and the other a stalk of sorghum. The three waves are a nod to the motto, Pula, which means rain.', 'Botswana'),
  entry('Coat of arms of Uganda.svg', 'Uganda', 'asia', 'africa', 1962, 'A Ugandan kob (an antelope) and a crested crane. The waves on the shield are Lake Victoria and Lake Albert, and the drum calls people together.', 'Uganda'),
  entry('Coat of arms of Zambia.svg', 'Zambia', 'asia', 'africa', 1964, 'The wavy black and white lines are Victoria Falls, white water running over black rock.', 'Zambia'),
  entry('Coat of arms of Nigeria.svg', 'Nigeria', 'asia', 'africa', 1960, 'The white Y on the shield is the Niger and Benue rivers meeting at Lokoja. The black stands for fertile soil.', 'Nigeria'),
  entry('Coat of arms of Lesotho.svg', 'Lesotho', 'asia', 'africa', 2006, 'A crocodile on a Basotho shield, held up by two Basotho horses. The motto means peace, rain, prosperity.', 'Lesotho'),
  entry('Coat of arms of Kenya (Official).svg', 'Kenya', 'asia', 'africa', 1963, 'Two lions with spears hold an East African shield, with a rooster carrying an axe in the middle. Harambee means "let\'s pull together" in Swahili.', 'Kenya'),
  entry('Coat of arms of Eswatini.svg', 'Eswatini', 'asia', 'africa', 1968, 'The lion is the king and the elephant is the queen mother. The motto, Siyinqaba, means "we are the fortress".', 'Eswatini'),
  entry('Coat of arms of Seychelles.svg', 'Seychelles', 'asia', 'africa', 1976, 'A giant tortoise under a coco de mer palm, with a sailfish on each side and a tropicbird on top.', 'Seychelles'),
  entry('Coat of arms of New Zealand.svg', 'New Zealand', 'asia', 'pacific', 1911, 'A European woman and a Māori chief stand on either side of the shield. George V granted the arms in 1911, and they were updated in 1956.', 'New Zealand'),
  entry('Coat of arms of Fiji.svg', 'Fiji', 'asia', 'pacific', 1908, 'Two Fijian warriors hold up the shield, with a canoe on top. Fiji kept these arms after independence in 1970.', 'Fiji'),
  entry('National emblem of Papua New Guinea.svg', 'Papua New Guinea', 'asia', 'pacific', 1971, 'A bird-of-paradise sitting on a spear and a kundu drum.', 'Papua New Guinea'),
  entry('Coat of arms of Malaysia.svg', 'Malaysia', 'asia', 'asia-monarchies', 1963, 'Two tigers hold up the shield, under a crescent and a star with 14 points. The row of daggers at the top are krises.', 'Malaysia'),
  entry('Emblem of Sri Lanka.svg', 'Sri Lanka', 'asia', 'asia-republics', 1972, 'The gold lion holding a sword is the same one that\'s on the Sri Lankan flag.', 'Sri Lanka'),
];

export function getEraLabel(eraId) {
  return ERAS.find((e) => e.id === eraId)?.label ?? eraId;
}

export function getEraOrder(eraId) {
  return ERAS.find((e) => e.id === eraId)?.order ?? 99;
}

export function getRegionLabel(regionId) {
  return FILTERS.find((f) => f.id === regionId)?.label ?? regionId;
}

export function getRegionOrder(regionId) {
  return FILTERS.find((f) => f.id === regionId)?.order ?? 99;
}

export function labelToRegionId(label) {
  if (label === 'All') return 'all';
  return FILTERS.find((f) => f.label === label)?.id ?? label.toLowerCase();
}
