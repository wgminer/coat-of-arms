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
    "label": "Asia, Africa, and the Pacific",
    "order": 8
  },
  {
    "id": "orders",
    "label": "Orders",
    "order": 9
  }
];

export const FILTER_LABELS = ["All","France","Spain","Italy","Luxembourg","Britain","Europe","Americas","Asia, Africa, and the Pacific","Orders"];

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
  entry('Great coat of arms of Belgium.svg', 'Belgium', 'europe', 'europe-west', 1837, 'The Belgian lion, known as Leo Belgicus, gold on black. The motto says unity makes strength.', 'Belgium'),
  entry('Coat of arms of Bulgaria.svg', 'Bulgaria', 'europe', 'europe-east', 1997, 'Three crowned gold lions: one on the shield and two holding it up. They\'re standing on oak branches.', 'Bulgaria'),
  entry('Coat of arms of Serbia.svg', 'Serbia', 'europe', 'europe-east', 1882, 'A silver double-headed eagle that goes back to the medieval Nemanjić dynasty. It still has a royal crown, which is unusual for a republic.', 'Serbia'),
  entry('Coat of arms of Romania.svg', 'Romania', 'europe', 'europe-east', 2016, 'A gold eagle with a cross in its beak and a sword and mace in its claws. It\'s based on the arms of the old Kingdom of Romania.', 'Romania'),
  entry('Greater coat of arms of Georgia.svg', 'Georgia', 'europe', 'europe-east', 2004, 'Saint George on horseback, killing the dragon. It\'s partly based on the arms of Georgia\'s medieval royal family.', 'Georgia'),
  entry('Coat of arms of the Czech Republic.svg', 'Czech Republic', 'europe', 'europe-central', 1992, 'The quarters stand for the three historic Czech lands. The double-tailed lion appears twice.', 'Czech Republic'),
  entry('Coat of arms of Croatia.svg', 'Croatia', 'europe', 'europe-central', 1990, 'The red and white checkerboard is called the šahovnica, from the word for chess. The five small shields on top stand for historic regions of Croatia.', 'Croatia'),
  entry('Coat of arms of Slovenia (Pantone).svg', 'Slovenia', 'europe', 'europe-central', 1991, 'Mount Triglav in white, with two wavy lines for the sea and the rivers. The three gold stars come from the Counts of Celje.', 'Slovenia'),
  entry('Coat of arms of Slovakia.svg', 'Slovakia', 'europe', 'europe-central', 1990, 'A white double cross on three blue hills, which stand for three mountain ranges.', 'Slovakia'),
  entry('Coat of arms of Moldova.svg', 'Moldova', 'europe', 'europe-east', 1990, 'The head of an aurochs (a wild ox that\'s now extinct) with a star between its horns, carried by an eagle. The aurochs comes from the old Principality of Moldavia.', 'Moldova'),
  entry('Herb Polski.svg', 'Poland', 'europe', 'europe-central', 1990, 'A white eagle on red. The crown was restored at the end of 1989, as communist rule ended.', 'Poland'),
  entry('Coat of arms of Estonia.svg', 'Estonia', 'europe', 'europe-nordic', 1925, 'Three blue lions, taken from the Danish royal arms. Northern Estonia was part of Denmark in the 1200s and 1300s.', 'Estonia'),
  entry('Coat of arms of Andorra.svg', 'Andorra', 'europe', 'europe-west', 1993, 'Andorra has had two co-princes since the Middle Ages, so the Bishop of Urgell and the Count of Foix each get a quarter. The others are for Catalonia and Béarn.', 'Andorra'),
  entry('Coat of arms of Malta.svg', 'Malta', 'europe', 'europe-west', 1988, 'The flag of Malta on a shield, with the George Cross in the corner. The gold crown is a city wall, for the country\'s fortifications.', 'Malta'),
  entry('Coat of arms of Greece.svg', 'Greece', 'europe', 'europe-east', 1975, 'A white cross on blue inside two laurel branches.', 'Greece'),
  entry('Coat of arms of Bosnia and Herzegovina.svg', 'Bosnia and Herzegovina', 'europe', 'europe-east', 1998, 'The shield has three points for the country\'s three main ethnic groups. It\'s also a nod to the shape of the country.', 'Bosnia and Herzegovina'),
  entry('Armoiries de la ville de Paris (1949).svg', 'Paris', 'europe', 'europe-west', 1358, 'A silver ship on the waves, under the royal fleurs-de-lis. The city motto means "tossed by the waves, but doesn\'t sink".', 'Paris'),
  entry('Coat of Arms of The City of London.svg', 'City of London', 'europe', 'europe-west', 1381, 'A red cross on white with a small red sword in the corner. The earliest record of it is from 1381.', 'City of London'),
  entry('Wapen van Amsterdam.svg', 'Amsterdam', 'europe', 'europe-west', 1489, 'Three silver Saint Andrew\'s crosses on a black stripe. The crown on top is the Imperial Crown of Austria.', 'Amsterdam'),
  entry('DEU Berlin COA.svg', 'Berlin', 'europe', 'europe-central', 1954, 'A black bear. The crown mixes a city wall with the people\'s crown, which Germany uses for a republic.', 'Berlin'),
  entry('Coat of arms of the Faroe Islands.svg', 'Faroe Islands', 'europe', 'europe-nordic', 2004, 'A silver ram with gold horns and hooves. The earliest one is carved on a medieval church chair in Kirkjubøur.', 'Faroe Islands'),
  entry('Coat of arms of the Isle of Man.svg', 'Isle of Man', 'europe', 'europe-west', 1996, 'Three armored legs joined at the thigh, a design from the late 1200s. A falcon and a raven hold up the shield.', 'Isle of Man'),
  entry('Coat of Arms of Gibraltar.svg', 'Gibraltar', 'europe', 'europe-west', 1502, 'A red castle with a gold key hanging from it. Isabella I of Castile granted it in 1502, when Gibraltar was Spanish.', 'Gibraltar'),
  entry('Royal arms of Aragon.svg', 'Crown of Aragon', 'europe', 'europe-west', 1150, 'Four red stripes on gold, from the Counts of Barcelona and Kings of Aragon. It\'s one of the oldest coats of arms in Europe.', 'Crown of Aragon'),
  entry('Coat of arms of Greenland.svg', 'Greenland', 'europe', 'europe-nordic', 1989, 'A polar bear standing up. A bear first showed up for Greenland in the Danish royal arms in 1666.', 'Greenland'),
  entry('Coat of arms of Antigua and Barbuda.svg', 'Antigua and Barbuda', 'americas', 'americas-modern', 1967, 'A pineapple on top, a sugar mill in the middle, and a deer on each side. The sun coming up stands for a new beginning.', 'Antigua and Barbuda'),
  entry('Coat of arms of the Bahamas.svg', 'The Bahamas', 'americas', 'americas-modern', 1971, 'A marlin and a flamingo hold up the shield. The ship is Columbus\'s Santa María, and there\'s a conch shell on top.', 'The Bahamas'),
  entry('Coat of arms of Grenada.svg', 'Grenada', 'americas', 'americas-modern', 1974, 'An armadillo holding corn and a pigeon with a banana tree. The small ship in the middle is the Santa María.', 'Grenada'),
  entry('Coat of Arms of the Commonwealth of Dominica.svg', 'Dominica', 'americas', 'americas-modern', 1961, 'Two sisserou parrots hold up the shield. The frog in one of the quarters is a local species called the mountain chicken.', 'Dominica'),
  entry('Coat of arms of Trinidad and Tobago (2025).svg', 'Trinidad and Tobago', 'americas', 'americas-modern', 2025, 'A scarlet ibis and a cocrico hold up the shield. A steelpan replaced Columbus\'s three ships in 2025.', 'Trinidad and Tobago'),
  entry('Coat of arms of Guatemala with background.svg', 'Guatemala', 'americas', 'americas-modern', 1871, 'Crossed rifles and swords behind a scroll, with a quetzal on top. It was adopted after the revolution of 1871.', 'Guatemala'),
  entry('Coat of arms of Brazil.svg', 'Brazil', 'americas', 'americas-modern', 1889, 'The Southern Cross sits in the middle, with coffee on the left and tobacco on the right. The 27 stars in the ring are the states and the Federal District.', 'Brazil'),
  entry('Coat of arms of Costa Rica.svg', 'Costa Rica', 'americas', 'americas-modern', 1848, 'Three volcanoes between two oceans. The smoke was added in 1998.', 'Costa Rica'),
  entry('Coat of arms of Cuba.svg', 'Cuba', 'americas', 'americas-modern', 1906, 'A shield with a Phrygian cap (the liberty cap) on top, between an oak branch and a laurel branch. Miguel Teurbe Tolón designed it in 1849.', 'Cuba'),
  entry('Coat of arms of Venezuela.svg', 'Venezuela', 'americas', 'americas-modern', 2006, 'The white horse stands for Simón Bolívar\'s. It used to run one way while looking back the other, until Hugo Chávez\'s government turned it around.', 'Venezuela'),
  entry('Coat of arms of Panama.svg', 'Panama', 'americas', 'americas-modern', 1904, 'The bird on top is a harpy eagle, Panama\'s national bird.', 'Panama'),
  entry('Coat of arms of the Dominican Republic.svg', 'Dominican Republic', 'americas', 'americas-modern', 1844, 'There\'s an open Bible in the middle of the shield, with a small gold cross above it. The motto means God, homeland, liberty.', 'Dominican Republic'),
  entry('Coat of arms of Saint Lucia.svg', 'Saint Lucia', 'americas', 'americas-modern', 1979, 'Two Saint Lucia parrots hold up the shield. The gold piece in the middle is an African stool, and the crossed sticks are bamboo.', 'Saint Lucia'),
  entry('Coat of Arms of Guyana (relief).svg', 'Guyana', 'americas', 'americas-modern', 1966, 'Two jaguars, one with a pickaxe and one with sugar cane and rice. The bird on the shield is the Canje pheasant, the national bird.', 'Guyana'),
  entry('Coat of arms of Suriname.svg', 'Suriname', 'americas', 'americas-modern', 1975, 'Two Indigenous men hold an oval shield with a ship on one side and a royal palm on the other.', 'Suriname'),
  entry('Coat of Arms of Saint Kitts and Nevis.svg', 'Saint Kitts and Nevis', 'americas', 'americas-modern', 1983, 'Two pelicans hold up the shield. The head at the top is for the Caribs, between a fleur-de-lis for the French and a rose for the British.', 'Saint Kitts and Nevis'),
  entry('Coat of arms of Saint Vincent and the Grenadines.svg', 'Saint Vincent and the Grenadines', 'americas', 'americas-modern', 1979, 'Two women in Roman dress, one holding an olive branch and the other kneeling with scales. The motto is peace and justice.', 'Saint Vincent and the Grenadines'),
  entry('Coat of arms of Argentina.svg', 'Argentina', 'americas', 'americas-modern', 1944, 'Two hands shake while holding up a pike with a liberty cap on it, under the Sun of May. The design goes back to a seal from 1813.', 'Argentina'),
  entry('Escudo nacional del Perú (Ley 32251).svg', 'Peru', 'americas', 'americas-modern', 1825, 'A vicuña, a cinchona tree, and a horn of plenty spilling out coins.', 'Peru'),
  entry('Coat of arms of Bermuda.svg', 'Bermuda', 'americas', 'americas-modern', 1910, 'A red lion holds a shield with a shipwreck on it. The ship is the Sea Venture.', 'Bermuda'),
  entry('Cayman Islands Coat of Arms.svg', 'Cayman Islands', 'americas', 'americas-modern', 1958, 'Three green stars for the three inhabited islands, with a turtle and a pineapple on top.', 'Cayman Islands'),
  entry('Coat of Arms of the Falkland Islands (relief).svg', 'Falkland Islands', 'americas', 'americas-modern', 1948, 'The ram is for sheep farming. The ship is the Desire, which reportedly first sighted the islands in the late 1500s.', 'Falkland Islands'),
  entry('Coat of Arms of Newfoundland and Labrador.svg', 'Newfoundland and Labrador', 'americas', 'americas-modern', 1638, 'Lions and unicorns on the shield, two Beothuk warriors on the sides, and an elk on top. It was granted under Charles I, then forgotten until the 1920s.', 'Newfoundland and Labrador'),
  entry('Coat of arms of Nunavut.svg', 'Nunavut', 'americas', 'americas-modern', 1999, 'A caribou and a narwhal hold up the shield, with an iglu on top. The shield has a qulliq (a stone lamp) and an inuksuk (a stone marker). It was granted the day before Nunavut was created.', 'Nunavut'),
  entry('Coat of arms of Quebec (without crown).svg', 'Quebec', 'americas', 'americas-modern', 1939, 'Three fleurs-de-lis, a lion, and three maple leaves. Quebec took the crown off the top in 2026.', 'Quebec'),
  entry('Coat of arms of British Columbia.svg', 'British Columbia', 'americas', 'americas-modern', 1906, 'The sun setting into the Pacific, under the Union Jack. An elk and a bighorn sheep hold up the shield.', 'British Columbia'),
  entry('Coat of arms of Anguilla.svg', 'Anguilla', 'americas', 'americas-modern', 1990, 'Three orange dolphins jumping over the sea.', 'Anguilla'),
  entry('Coat of arms of the Turks and Caicos Islands.svg', 'Turks and Caicos Islands', 'americas', 'americas-modern', 1965, 'A conch shell, a lobster, and a cactus. Two flamingos hold up the shield, with a pelican on top.', 'Turks and Caicos Islands'),
  entry('Coat of arms of South Georgia and the South Sandwich Islands.svg', 'South Georgia and the South Sandwich Islands', 'americas', 'americas-modern', 1992, 'A fur seal and a macaroni penguin hold up the shield, with a reindeer on top.', 'South Georgia and the South Sandwich Islands'),
  entry('Coat of arms of Zimbabwe.svg', 'Zimbabwe', 'asia', 'africa', 1981, 'Two kudu (a kind of antelope) hold up the shield. It shows the ruins of Great Zimbabwe, and the bird on top was found there.', 'Zimbabwe'),
  entry('Coat of arms of Namibia.svg', 'Namibia', 'asia', 'africa', 1990, 'An African fish eagle on top and an oryx on each side. It was introduced at independence in 1990.', 'Namibia'),
  entry('Coat of arms of Ghana.svg', 'Ghana', 'asia', 'africa', 1957, 'Two gold eagles, each with a black star around its neck. The Ghanaian artist Nii Amon Kotei designed it.', 'Ghana'),
  entry('Coat of arms of Mauritius (Original version).svg', 'Mauritius', 'asia', 'africa', 1906, 'A dodo and a deer, each holding sugar cane.', 'Mauritius'),
  entry('Coat of arms of The Gambia.svg', 'The Gambia', 'asia', 'africa', 1964, 'Two lions hold an axe and a hoe, and there\'s another pair crossed on the shield. The motto is progress, peace, prosperity.', 'The Gambia'),
  entry('Coat of arms of Tanzania.svg', 'Tanzania', 'asia', 'africa', 1971, 'A warrior\'s shield standing on Mount Kilimanjaro. A man and a woman hold up elephant tusks on either side.', 'Tanzania'),
  entry('Coat of arms of Malawi.svg', 'Malawi', 'asia', 'africa', 1964, 'A lion and a leopard hold up the shield, with the sun rising at the bottom of it. The motto is unity and freedom.', 'Malawi'),
  entry('Coat of arms of Cameroon.svg', 'Cameroon', 'asia', 'africa', 1986, 'The scales of justice over a map of the country, in the colors of the flag.', 'Cameroon'),
  entry('Coat of Arms of the Ivory Coast.svg', 'Ivory Coast', 'asia', 'africa', 1964, 'The head of a forest elephant, the source of the ivory the country is named for. The rising sun stands for a new beginning.', 'Ivory Coast'),
  entry('Coat of arms of Egypt (Official).svg', 'Egypt', 'asia', 'africa', 1984, 'The Eagle of Saladin, named for the first Sultan of Egypt. The modern version came in with the revolution of 1952.', 'Egypt'),
  entry('Armoiries du Togo.svg', 'Togo', 'asia', 'africa', 1962, 'Two red lions with bows and arrows, ready to defend the country. The letters RT stand for République Togolaise.', 'Togo'),
  entry('Emblem of Mozambique.svg', 'Mozambique', 'asia', 'africa', 1990, 'An AK-47 crossed with a hoe, over an open book. The style is a lot like the old Soviet emblems.', 'Mozambique'),
  entry('Coat of arms of Liberia.svg', 'Liberia', 'asia', 'africa', 1847, 'A ship arriving in Liberia, for the free and formerly enslaved Black Americans who settled there. The motto is "The love of liberty brought us here".', 'Liberia'),
  entry('Seal of Madagascar.svg', 'Madagascar', 'asia', 'africa', 1998, 'A map of the island with rays coming off it, above the head of a zebu.', 'Madagascar'),
  entry('Coat of arms of Tunisia.svg', 'Tunisia', 'asia', 'africa', 1963, 'A Carthaginian ship for freedom, scales for justice, and a lion with a sword for order. The motto is those same three words.', 'Tunisia'),
  entry('Coat of arms of Senegal (official version).svg', 'Senegal', 'asia', 'africa', 1965, 'A lion on one side and a baobab tree on the other, with a green star on top.', 'Senegal'),
  entry('Coat of arms of Rwanda.svg', 'Rwanda', 'asia', 'africa', 2001, 'A traditional basket with sorghum and coffee, over a cogwheel. It was redone in 2001 to match the colors of the new flag.', 'Rwanda'),
  entry('Coat of Arms of Saint Helena.svg', 'Saint Helena', 'asia', 'africa', 1984, 'The bird at the top is the wirebird, a plover that\'s the island\'s national bird. Below it, a ship sails past the cliffs.', 'Saint Helena'),
  entry('Coat of arms of the Philippines.svg', 'Philippines', 'asia', 'asia-republics', 1946, 'The eight rays of the sun are the eight provinces put under martial law during the Philippine Revolution.', 'Philippines'),
  entry('Emblem of Brunei.svg', 'Brunei', 'asia', 'asia-monarchies', 1959, 'A royal parasol, a pair of wings, two hands, and a crescent. The same emblem is on Brunei\'s flag.', 'Brunei'),
  entry('Coat of arms of Armenia.svg', 'Armenia', 'asia', 'asia-republics', 1992, 'An eagle and a lion, both symbols of Armenian kingdoms from before the time of Christ, hold up the shield.', 'Armenia'),
  entry('National emblem of Bangladesh.svg', 'Bangladesh', 'asia', 'asia-republics', 1972, 'A water lily with rice on either side, and jute leaves and four stars above it.', 'Bangladesh'),
  entry('National emblem of Indonesia Garuda Pancasila.svg', 'Indonesia', 'asia', 'asia-republics', 1950, 'The Garuda, with a shield on its chest for the five principles of Pancasila. The scroll says "unity in diversity".', 'Indonesia'),
  entry('Emblem of Thailand.svg', 'Thailand', 'asia', 'asia-monarchies', 1911, 'The Garuda, the creature that carries Vishnu. It was a royal symbol in Thailand for centuries before it became the national emblem in 1911.', 'Thailand'),
  entry('Emblem of the State of Kuwait.svg', 'Kuwait', 'asia', 'asia-monarchies', 1962, 'A gold falcon with the flag on its chest. It holds up a disk with a dhow (a traditional sailing ship) on it.', 'Kuwait'),
  entry('Coat of arms of Tuvalu.svg', 'Tuvalu', 'asia', 'pacific', 1976, 'A meeting house called a maneapa, above gold and blue waves. The border has eight mitre shells and eight banana leaves.', 'Tuvalu'),
  entry('Coat of arms of Vanuatu.svg', 'Vanuatu', 'asia', 'pacific', 1980, 'A Melanesian warrior standing in front of a mountain and a curled boar\'s tusk. The motto means "with God we stand".', 'Vanuatu'),
  entry('Coat of arms of the Solomon Islands.svg', 'Solomon Islands', 'asia', 'pacific', 1978, 'A crocodile and a shark hold up the shield. The motto is "to lead is to serve".', 'Solomon Islands'),
  entry('Coat of arms of Kiribati.svg', 'Kiribati', 'asia', 'pacific', 1979, 'A frigatebird flying over the sun as it rises from the Pacific. The 17 rays are the 16 Gilbert Islands and Banaba.', 'Kiribati'),
  entry('Public Seal of Samoa.svg', 'Samoa', 'asia', 'pacific', 1962, 'The grid comes from the United Nations emblem. Samoa was a UN trust territory until independence in 1962.', 'Samoa'),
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
