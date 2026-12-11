const POLYMERS = [
  {
    id: 'hdpe', name: 'High-density polyethylene', short: 'HDPE', aliases: ['hdpe', 'pe-hd', 'high density polyethylene', 'polyethylene', 'pe'], category: 'commodity', family: 'Polyolefin · Commodity', formula: 'C₂H₄', repeat: '–[CH₂–CH₂]ₙ–', repeatNote: 'Ethylene-derived repeat unit; chain length and branching vary by grade.', monomers: 'Ethylene (ethene)', route: 'Chain-growth addition', routeClass: 'addition', routeNote: 'Typically coordination polymerization with a Ziegler–Natta, Phillips, or metallocene catalyst; no small-molecule by-product.', price: '$1.10–2.10', priceNote: 'Indicative bulk resin range', wikiTitle: 'High-density polyethylene', about: 'A common thermoplastic polyolefin used in containers, pipes, films, and household products.'
  },
  {
    id: 'ldpe', name: 'Low-density polyethylene', short: 'LDPE', aliases: ['ldpe', 'pe-ld', 'low density polyethylene'], category: 'commodity', family: 'Polyolefin · Commodity', formula: 'C₂H₄', repeat: '–[CH₂–CH₂]ₙ–', repeatNote: 'Same constitutional repeat unit as HDPE; long- and short-chain branching distinguishes many LDPE grades.', monomers: 'Ethylene (ethene)', route: 'Chain-growth addition', routeClass: 'addition', routeNote: 'Usually high-pressure radical polymerization; no small-molecule by-product.', price: '$1.20–2.30', priceNote: 'Indicative bulk resin range', wikiTitle: 'Low-density polyethylene', about: 'A flexible polyethylene grade used for films, bags, coatings, and squeeze bottles.'
  },
  {
    id: 'pp', name: 'Polypropylene', short: 'PP', aliases: ['pp', 'polypropylene', 'poly(propylene)'], category: 'commodity', family: 'Polyolefin · Commodity', formula: 'C₃H₆', repeat: '–[CH₂–CH(CH₃)]ₙ–', repeatNote: 'The methyl side group can have different stereochemical arrangements (tacticity).', monomers: 'Propylene (propene)', route: 'Chain-growth addition', routeClass: 'addition', routeNote: 'Coordination polymerization controls molecular weight and tacticity; no small-molecule by-product.', price: '$1.10–2.10', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polypropylene', about: 'A versatile polyolefin used in packaging, fibers, automotive parts, and reusable containers.'
  },
  {
    id: 'pvc', name: 'Poly(vinyl chloride)', short: 'PVC', aliases: ['pvc', 'polyvinyl chloride', 'poly(vinyl chloride)', 'vinyl'], category: 'commodity', family: 'Vinyl polymer · Commodity', formula: 'C₂H₃Cl', repeat: '–[CH₂–CH(Cl)]ₙ–', repeatNote: 'Chlorine is attached to every second backbone carbon in the idealized repeat unit.', monomers: 'Vinyl chloride (chloroethene)', route: 'Chain-growth addition', routeClass: 'addition', routeNote: 'Commonly made by free-radical polymerization; no small-molecule by-product.', price: '$0.90–1.80', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polyvinyl chloride', about: 'A chlorine-containing thermoplastic made in rigid and plasticized forms for pipes, cable insulation, and products.'
  },
  {
    id: 'ps', name: 'Polystyrene', short: 'PS', aliases: ['ps', 'polystyrene', 'poly(styrene)', 'h ips', 'hips'], category: 'commodity', family: 'Vinyl polymer · Commodity', formula: 'C₈H₈', repeat: '–[CH₂–CH(C₆H₅)]ₙ–', repeatNote: 'A phenyl group (C₆H₅) is pendant from every other backbone carbon.', monomers: 'Styrene (phenylethene)', route: 'Chain-growth addition', routeClass: 'addition', routeNote: 'Usually free-radical chain polymerization; no small-molecule by-product.', price: '$1.20–2.30', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polystyrene', about: 'An aromatic thermoplastic available as solid, foamed, and impact-modified grades.'
  },
  {
    id: 'pet', name: 'Poly(ethylene terephthalate)', short: 'PET', aliases: ['pet', 'polyethylene terephthalate', 'poly(ethylene terephthalate)', 'polyester'], category: 'commodity', family: 'Polyester · Commodity', formula: 'C₁₀H₈O₄', repeat: '–[O–CH₂–CH₂–O–C(O)–C₆H₄–C(O)]ₙ–', repeatNote: 'An idealized repeat unit; aromatic ring substitution is para in the common PET structure.', monomers: 'Ethylene glycol + terephthalic acid (or dimethyl terephthalate)', route: 'Polycondensation', routeClass: 'condensation', routeNote: 'Step-growth ester formation; water or methanol is eliminated depending on the industrial monomer route.', price: '$1.00–2.10', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polyethylene terephthalate', about: 'A condensation polyester used in beverage bottles, textile fibers, and food packaging.'
  },
  {
    id: 'abs', name: 'Acrylonitrile butadiene styrene', short: 'ABS', aliases: ['abs', 'acrylonitrile butadiene styrene', 'acrylonitrile-butadiene-styrene'], category: 'engineering', family: 'Terpolymer · Engineering', formula: 'Composition-dependent', repeat: 'Styrene + acrylonitrile units; polybutadiene-rich graft phase', repeatNote: 'ABS is a multiphase terpolymer/blend: there is no single universal repeat-unit formula.', monomers: 'Acrylonitrile + 1,3-butadiene + styrene', route: 'Addition / graft polymerization', routeClass: 'addition', routeNote: 'Vinyl monomers are polymerized by chain-growth methods; grafting onto a rubber phase gives impact resistance.', price: '$1.50–3.20', priceNote: 'Indicative bulk resin range', wikiTitle: 'Acrylonitrile butadiene styrene', about: 'An impact-resistant thermoplastic used in appliance housings, consumer products, and engineering components.'
  },
  {
    id: 'pmma', name: 'Poly(methyl methacrylate)', short: 'PMMA', aliases: ['pmma', 'poly(methyl methacrylate)', 'polymethyl methacrylate', 'acrylic', 'plexiglas', 'plexiglass'], category: 'engineering', family: 'Acrylic · Engineering', formula: 'C₅H₈O₂', repeat: '–[CH₂–C(CH₃)(CO₂CH₃)]ₙ–', repeatNote: 'The methyl ester and methyl substituents sit on the substituted backbone carbon.', monomers: 'Methyl methacrylate (MMA)', route: 'Chain-growth addition', routeClass: 'addition', routeNote: 'Typically free-radical addition polymerization; the C=C bond opens without loss of a small molecule.', price: '$2.00–4.50', priceNote: 'Indicative bulk resin range', wikiTitle: 'Poly(methyl methacrylate)', about: 'A transparent acrylic thermoplastic often used as a lightweight glass substitute.'
  },
  {
    id: 'pc', name: 'Polycarbonate (BPA)', short: 'PC', aliases: ['pc', 'polycarbonate', 'bisphenol a polycarbonate', 'bpa polycarbonate'], category: 'engineering', family: 'Polycarbonate · Engineering', formula: 'C₁₆H₁₄O₃', repeat: '–[O–C₆H₄–C(CH₃)₂–C₆H₄–O–C(O)]ₙ–', repeatNote: 'Idealized bisphenol-A polycarbonate repeat unit; industrial grades vary in molecular weight and additives.', monomers: 'Bisphenol A + phosgene, or diphenyl carbonate', route: 'Polycondensation', routeClass: 'condensation', routeNote: 'Step-growth carbonate formation; common routes eliminate HCl-derived salts or phenol.', price: '$2.00–4.50', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polycarbonate', about: 'A tough, transparent engineering thermoplastic used in glazing, electronics, and safety equipment.'
  },
  {
    id: 'pa6', name: 'Polyamide 6 (Nylon 6)', short: 'PA6', aliases: ['pa6', 'nylon 6', 'nylon-6', 'polyamide 6', 'polyamide 6, nylon 6'], category: 'engineering', family: 'Polyamide · Engineering', formula: 'C₆H₁₁NO', repeat: '–[NH–(CH₂)₅–C(O)]ₙ–', repeatNote: 'One amide linkage appears in each idealized repeat unit.', monomers: 'ε-Caprolactam (industrial ring-opening route)', route: 'Ring-opening polymerization', routeClass: 'ring', routeNote: 'Caprolactam ring opening forms the chain; no stoichiometric small-molecule by-product. Direct condensation of 6-aminohexanoic acid is another route.', price: '$2.00–4.50', priceNote: 'Indicative bulk resin range', wikiTitle: 'Nylon 6', about: 'A semicrystalline polyamide used in textiles, films, and mechanical parts.'
  },
  {
    id: 'pa66', name: 'Polyamide 6,6 (Nylon 66)', short: 'PA66', aliases: ['pa66', 'nylon 66', 'nylon-66', 'nylon 6,6', 'polyamide 66', 'polyamide 6,6'], category: 'engineering', family: 'Polyamide · Engineering', formula: 'C₁₂H₂₂N₂O₂', repeat: '–[NH–(CH₂)₆–NH–C(O)–(CH₂)₄–C(O)]ₙ–', repeatNote: 'The balanced diamine–diacid repeat contains two amide groups.', monomers: 'Hexamethylenediamine + adipic acid', route: 'Polycondensation', routeClass: 'condensation', routeNote: 'Step-growth amide formation; water is eliminated as the diamine and diacid couple.', price: '$2.50–5.50', priceNote: 'Indicative bulk resin range', wikiTitle: 'Nylon 66', about: 'A strong engineering polyamide used in fibers, gears, connectors, and under-the-hood components.'
  },
  {
    id: 'ptfe', name: 'Polytetrafluoroethylene', short: 'PTFE', aliases: ['ptfe', 'polytetrafluoroethylene', 'poly(tetrafluoroethylene)', 'teflon'], category: 'specialty', family: 'Fluoropolymer · Specialty', formula: 'C₂F₄', repeat: '–[CF₂–CF₂]ₙ–', repeatNote: 'The fluorinated counterpart of a simple ethylene backbone.', monomers: 'Tetrafluoroethylene (TFE)', route: 'Chain-growth addition', routeClass: 'addition', routeNote: 'Radical chain polymerization of TFE; no small-molecule by-product.', price: '$5.00–15.00', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polytetrafluoroethylene', about: 'A chemically resistant fluoropolymer known for low friction and high-temperature stability.'
  },
  {
    id: 'pom', name: 'Polyoxymethylene (Acetal)', short: 'POM', aliases: ['pom', 'polyoxymethylene', 'acetal', 'polyacetal', 'delrin'], category: 'engineering', family: 'Polyacetal · Engineering', formula: 'CH₂O', repeat: '–[CH₂–O]ₙ–', repeatNote: 'The formaldehyde-derived acetal backbone repeat.', monomers: 'Formaldehyde or trioxane', route: 'Addition / ring-opening', routeClass: 'ring', routeNote: 'Made by formaldehyde polymerization or ring-opening polymerization of trioxane; routes do not release a small molecule per repeat.', price: '$2.50–5.00', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polyoxymethylene', about: 'A crystalline engineering thermoplastic valued for stiffness, low friction, and dimensional stability.'
  },
  {
    id: 'pbt', name: 'Poly(butylene terephthalate)', short: 'PBT', aliases: ['pbt', 'polybutylene terephthalate', 'poly(butylene terephthalate)'], category: 'engineering', family: 'Polyester · Engineering', formula: 'C₁₂H₁₂O₄', repeat: '–[O–(CH₂)₄–O–C(O)–C₆H₄–C(O)]ₙ–', repeatNote: 'A terephthalate polyester with a four-methylene glycol segment.', monomers: '1,4-Butanediol + terephthalic acid (or dimethyl terephthalate)', route: 'Polycondensation', routeClass: 'condensation', routeNote: 'Step-growth polyester formation; water or methanol is eliminated depending on monomer route.', price: '$2.00–4.00', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polybutylene terephthalate', about: 'A fast-crystallizing engineering polyester used in electrical, automotive, and appliance parts.'
  },
  {
    id: 'peek', name: 'Poly(ether ether ketone)', short: 'PEEK', aliases: ['peek', 'polyether ether ketone', 'poly(ether ether ketone)'], category: 'specialty', family: 'Aromatic ketone polymer · Specialty', formula: 'C₁₉H₁₂O₃', repeat: '–[O–C₆H₄–O–C₆H₄–C(O)–C₆H₄]ₙ–', repeatNote: 'Three aromatic rings joined by ether and ketone linkages in the idealized repeat.', monomers: 'Hydroquinone + 4,4′-difluorobenzophenone (common route)', route: 'Step-growth polycondensation', routeClass: 'condensation', routeNote: 'Nucleophilic aromatic substitution builds the chain; fluoride-containing salts are formed during synthesis.', price: '$45–100', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polyether ether ketone', about: 'A high-performance thermoplastic used where heat, chemical resistance, and mechanical strength are important.'
  },
  {
    id: 'pps', name: 'Polyphenylene sulfide', short: 'PPS', aliases: ['pps', 'polyphenylene sulfide', 'poly(phenylene sulfide)'], category: 'specialty', family: 'Aromatic sulfide · Specialty', formula: 'C₆H₄S', repeat: '–[p–C₆H₄–S]ₙ–', repeatNote: 'A para-phenylene group connected by sulfide linkages.', monomers: 'p-Dichlorobenzene + sodium sulfide (common route)', route: 'Step-growth condensation', routeClass: 'condensation', routeNote: 'Nucleophilic aromatic substitution forms aryl–sulfide bonds; inorganic salt by-products are produced.', price: '$8–22', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polyphenylene sulfide', about: 'A heat- and chemical-resistant aromatic thermoplastic used in demanding electrical and automotive parts.'
  },
  {
    id: 'tpu', name: 'Thermoplastic polyurethane', short: 'TPU', aliases: ['tpu', 'thermoplastic polyurethane', 'polyurethane', 'pu'], category: 'engineering', family: 'Segmented elastomer · Engineering', formula: 'Composition-dependent', repeat: '–[urethane-linked soft segment + hard segment]ₙ–', repeatNote: 'Segment chemistry and stoichiometry vary; there is no single universal repeat-unit formula.', monomers: 'Diisocyanate + macrodiol + chain extender', route: 'Polyaddition', routeClass: 'addition', routeNote: 'Step-growth urethane formation by isocyanate addition to hydroxyl groups; ideally no small molecule is eliminated.', price: '$3.00–8.00', priceNote: 'Indicative bulk resin range', wikiTitle: 'Thermoplastic polyurethane', about: 'A family of melt-processable elastomers with tunable softness, abrasion resistance, and flexibility.'
  },
  {
    id: 'pla', name: 'Poly(lactic acid)', short: 'PLA', aliases: ['pla', 'polylactic acid', 'poly(lactic acid)', 'polylactide'], category: 'commodity', family: 'Aliphatic polyester · Commodity', formula: 'C₃H₄O₂', repeat: '–[O–CH(CH₃)–C(O)]ₙ–', repeatNote: 'The stereochemistry of the methyl-bearing backbone carbon depends on the lactic-acid/lactide feedstock.', monomers: 'Lactide (industrial ring-opening route)', route: 'Ring-opening polymerization', routeClass: 'ring', routeNote: 'Industrial high-molecular-weight PLA is commonly made by lactide ring opening; direct lactic-acid polycondensation is also possible.', price: '$1.50–3.50', priceNote: 'Indicative bulk resin range', wikiTitle: 'Polylactic acid', about: 'A bio-based aliphatic polyester used in packaging, fibers, and some biomedical applications.'
  },
  {
    id: 'epoxy', name: 'Epoxy resin (DGEBA system)', short: 'EPOXY', aliases: ['epoxy', 'epoxy resin', 'dgebа', 'dgeba', 'epoxide resin'], category: 'specialty', family: 'Thermoset network · Specialty', formula: 'Network; no single repeat formula', repeat: 'Crosslinked network formed as epoxide rings open', repeatNote: 'The cured thermoset is a three-dimensional network, not a linear chain with one repeat unit.', monomers: 'Epoxy-functional resin (often DGEBA) + amine hardener', route: 'Polyaddition / ring-opening cure', routeClass: 'addition', routeNote: 'Amine addition opens epoxide rings and crosslinks the resin; curing typically releases no small-molecule by-product.', price: '$2.50–8.00', priceNote: 'Indicative bulk resin system range', wikiTitle: 'Epoxy', about: 'A reactive thermosetting resin family used in adhesives, coatings, composites, and electrical encapsulation.'
  },
  {
    id: 'pa12', name: 'Polyamide 12 (Nylon 12)', short: 'PA12', aliases: ['pa12', 'nylon 12', 'nylon-12', 'polyamide 12'], category: 'engineering', family: 'Polyamide · Engineering', formula: 'C₁₂H₂₃NO', repeat: '–[NH–(CH₂)₁₁–C(O)]ₙ–', repeatNote: 'An idealized long-methylene polyamide repeat unit.', monomers: 'Laurolactam (ring-opening route)', route: 'Ring-opening polymerization', routeClass: 'ring', routeNote: 'Laurolactam ring opening builds the polyamide chain; no small-molecule by-product per repeat in the idealized route.', price: '$5.00–11.00', priceNote: 'Indicative bulk resin range', wikiTitle: 'Nylon 12', about: 'A flexible engineering polyamide with low moisture uptake, used in tubing, coatings, and powder-bed printing.'
  }
];

const detailEl = document.querySelector('#detailPanel');
const resultPanel = document.querySelector('#resultPanel');
const searchInput = document.querySelector('#polymerSearch');
let lookupSequence = 0;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function normalized(value) {
  return value.toLowerCase().trim().replace(/[()]/g, '').replace(/\s+/g, ' ');
}

function findPolymer(query) {
  const term = normalized(query);
  if (!term) return null;
  const exact = POLYMERS.find(polymer => [polymer.name, polymer.short, ...polymer.aliases].some(label => normalized(label) === term));
  if (exact) return exact;
  return POLYMERS.find(polymer => [polymer.name, polymer.short, ...polymer.aliases].some(label => normalized(label).includes(term) || term.includes(normalized(label))));
}

function wikiLink(title) {
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(title).replace(/%20/g, '_')}`;
}

function sourceLinks(name, wikiTitle) {
  const encodedName = encodeURIComponent(name);
  const encodedPrice = encodeURIComponent(`${name} resin price USD per kg supplier`);
  const encodedScholar = encodeURIComponent(`${name} polymer repeat unit polymerization`);
  return `<div class="source-links">
    <a class="source-link" href="${wikiLink(wikiTitle)}" target="_blank" rel="noopener noreferrer">Wikipedia overview <span>↗</span></a>
    <a class="source-link" href="https://scholar.google.com/scholar?q=${encodedScholar}" target="_blank" rel="noopener noreferrer">Research papers <span>↗</span></a>
    <a class="source-link" href="https://www.google.com/search?q=${encodedPrice}" target="_blank" rel="noopener noreferrer">Check supplier prices <span>↗</span></a>
  </div>`;
}

function renderKnown(polymer) {
  const routeType = polymer.routeClass === 'condensation' ? 'Polycondensation' : polymer.routeClass === 'ring' ? 'Ring-opening route' : 'Addition route';
  detailEl.classList.remove('unknown-state');
  detailEl.innerHTML = `
    <div class="detail-topline"><span class="detail-index">POLYMER / ${escapeHTML(polymer.short)}</span><span class="category-tag">${escapeHTML(polymer.family)}</span></div>
    <h2 class="detail-heading">${escapeHTML(polymer.name)}</h2>
    <p class="detail-subtitle">${escapeHTML(polymer.short)}${polymer.aliases.length ? ` · Also known as ${escapeHTML(polymer.aliases.filter(alias => alias !== normalized(polymer.short)).slice(0, 2).join(', '))}` : ''}</p>
    <div class="repeat-card"><div class="repeat-label"><span>THE REPEATING UNIT</span><span>IDEALIZED STRUCTURE</span></div><div class="formula">${escapeHTML(polymer.repeat)}</div><p class="repeat-note">${escapeHTML(polymer.repeatNote)}</p></div>
    <div class="detail-facts">
      <article class="fact-card"><div class="fact-label">Empirical formula <span class="fact-symbol">⌘</span></div><strong class="fact-value">${escapeHTML(polymer.formula)}</strong><p class="fact-detail">Per idealized repeat unit</p></article>
      <article class="fact-card"><div class="fact-label">Starting materials <span class="fact-symbol">＋</span></div><strong class="fact-value">${escapeHTML(polymer.monomers)}</strong><span class="route-tag ${polymer.routeClass}">${escapeHTML(routeType)}</span><p class="fact-detail">${escapeHTML(polymer.routeNote)}</p></article>
      <article class="fact-card"><div class="fact-label">Indicative price <span class="fact-symbol">$</span></div><strong class="fact-value price-range">${escapeHTML(polymer.price)} <small>USD/kg</small></strong><p class="price-caveat">${escapeHTML(polymer.priceNote)} · grade and region vary</p><p class="fact-detail">Open the supplier search below for current quotes.</p></article>
    </div>
    <article class="online-card"><div class="online-head"><div class="online-label"><span class="live-dot"></span> Online overview</div><span class="online-status" id="onlineStatus">Loading live source…</span></div><p class="online-summary" id="onlineSummary">${escapeHTML(polymer.about)} This is a short built-in orientation while the online reference loads.</p>${sourceLinks(polymer.name, polymer.wikiTitle)}</article>
    <p class="data-disclaimer">Study-guide reference: formula, notation, route and price band are curated estimates, not a live data feed. The live encyclopedia excerpt is for orientation; verify chemistry with primary literature and current supplier quotations.</p>`;
}

function renderUnknown(query) {
  const cleanQuery = query.trim();
  const safeQuery = escapeHTML(cleanQuery);
  const wikiTitle = cleanQuery;
  detailEl.classList.add('unknown-state');
  detailEl.innerHTML = `
    <div class="detail-topline"><span class="detail-index">WEB SEARCH / UNVERIFIED ENTRY</span><span class="category-tag">Not in the study index</span></div>
    <h2 class="detail-heading">${safeQuery}</h2>
    <p class="detail-subtitle">A live encyclopedia lookup is underway. No polymer-specific values are guessed for unverified names.</p>
    <div class="repeat-card"><div class="repeat-label"><span>REPEAT UNIT & FORMULA</span><span>NEEDS VERIFICATION</span></div><div class="formula">No curated formula available</div><p class="repeat-note">Confirm the polymer identity and grade before assigning a repeat unit.</p></div>
    <div class="detail-facts">
      <article class="fact-card"><div class="fact-label">Empirical formula <span class="fact-symbol">⌘</span></div><strong class="fact-value">Not assigned</strong><p class="fact-detail">No verified repeat formula in this guide.</p></article>
      <article class="fact-card"><div class="fact-label">Polymerization route <span class="fact-symbol">＋</span></div><strong class="fact-value">Not assigned</strong><p class="fact-detail">Check the exact monomer and synthesis route; polymer names can be ambiguous.</p></article>
      <article class="fact-card"><div class="fact-label">Indicative price <span class="fact-symbol">$</span></div><strong class="fact-value">Live quote needed</strong><p class="price-caveat">Prices depend on grade, quantity, region and date.</p></article>
    </div>
    <article class="online-card"><div class="online-head"><div class="online-label"><span class="live-dot"></span> Online overview</div><span class="online-status" id="onlineStatus">Searching Wikipedia…</span></div><p class="online-summary" id="onlineSummary">Searching a public reference. Use the research and supplier links to confirm details.</p>${sourceLinks(cleanQuery, wikiTitle)}</article>
    <p class="data-disclaimer">Live search finds an online overview, not a vetted chemical database record. Verify formula and mechanism against primary sources before using in coursework or research.</p>`;
}

async function fetchWikipedia(title, allowSearch) {
  const api = 'https://en.wikipedia.org/w/api.php';
  let pageTitle = title;
  if (allowSearch) {
    const searchParams = new URLSearchParams({ action: 'query', list: 'search', srsearch: title, srlimit: '1', format: 'json', origin: '*' });
    const searchResponse = await fetch(`${api}?${searchParams}`);
    if (!searchResponse.ok) throw new Error('Wikipedia search is unavailable');
    const searchData = await searchResponse.json();
    pageTitle = searchData?.query?.search?.[0]?.title;
    if (!pageTitle) return null;
  }
  const params = new URLSearchParams({ action: 'query', prop: 'extracts', exintro: '1', explaintext: '1', redirects: '1', titles: pageTitle, format: 'json', origin: '*' });
  const response = await fetch(`${api}?${params}`);
  if (!response.ok) throw new Error('Wikipedia is unavailable');
  const data = await response.json();
  const page = Object.values(data?.query?.pages || {})[0];
  if (!page || page.missing !== undefined || !page.extract) return null;
  return { title: page.title, extract: page.extract.replace(/\s+/g, ' ').trim() };
}

async function loadOnlineOverview(query, record, sequence) {
  const status = document.querySelector('#onlineStatus');
  const summary = document.querySelector('#onlineSummary');
  if (!status || !summary) return;
  try {
    const page = await fetchWikipedia(record?.wikiTitle || query, !record);
    if (sequence !== lookupSequence || !document.querySelector('#onlineStatus')) return;
    if (page?.extract) {
      summary.textContent = page.extract.length > 520 ? `${page.extract.slice(0, 517).replace(/\s+\S*$/, '')}…` : page.extract;
      status.textContent = 'Wikipedia · live';
    } else {
      summary.textContent = record?.about || `No matching encyclopedia overview was found for “${query}”. Try a synonym or consult the research links below.`;
      status.textContent = 'No matching overview';
    }
  } catch (error) {
    if (sequence !== lookupSequence || !document.querySelector('#onlineStatus')) return;
    summary.textContent = record?.about || `The live lookup could not connect. You can still search research papers and current supplier prices using the links below.`;
    status.textContent = 'Offline fallback';
  }
}

function revealResults() {
  resultPanel.hidden = false;
  document.body.classList.add('has-results');
}

function selectPolymer(id) {
  const polymer = POLYMERS.find(item => item.id === id);
  if (!polymer) return;
  revealResults();
  renderKnown(polymer);
  const sequence = ++lookupSequence;
  loadOnlineOverview(polymer.name, polymer, sequence);
}

function searchFor(query) {
  const cleanQuery = query.trim();
  if (!cleanQuery) return;
  searchInput.value = cleanQuery;
  const polymer = findPolymer(cleanQuery);
  if (polymer) {
    selectPolymer(polymer.id);
    return;
  }
  revealResults();
  renderUnknown(cleanQuery);
  const sequence = ++lookupSequence;
  loadOnlineOverview(cleanQuery, null, sequence);
}

document.querySelector('#searchForm').addEventListener('submit', event => {
  event.preventDefault();
  searchFor(searchInput.value);
});
searchInput.addEventListener('input', () => {
  resultPanel.hidden = true;
  document.body.classList.remove('has-results');
});
