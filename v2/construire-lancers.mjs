// Pages du calculateur de lancers (anglais + espagnol) : /pitch-count/ et /es/conteo-de-lanzamientos/.
// Décision de Martin (5 déc. 2026) : porte d'entrée du marché américain. Une page par organisme : tableau des jours de
// repos (texte lisible par Google et les IA) + calculateur (même calcul que l'app, rien ne quitte l'appareil).
//
// Les règles et le calcul viennent de l'APP : js/pitch-count.js est généré par
//   (app, v2/) node outils/calculateur/exporter.mjs
// Puis ici : node v2/construire-lancers.mjs [--sitemap]
//   BASE=https://www.exemple.com  adresse du site (par défaut www.baseballlineup.ca ; changer si on prend un .com)
//   CTA_EN / CTA_ES               lien du bouton « Essayer » (par défaut la page anglaise de la vitrine)
//   --sitemap                     ajoute/remplace les pages dans sitemap.xml (bloc entre les commentaires « lancers »)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.env.BASE ?? 'https://www.baseballlineup.ca').replace(/\/$/, '');
const DATE_VERIF = '2026-12';
const AUJ = new Date().toISOString().slice(0, 10);

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(RACINE, 'js/pitch-count.js'), 'utf8'), ctx);
const B = ctx.BLLancers;
const ORGS = B.organismesCalculateur();

// ── Textes ──────────────────────────────────────────────────────────────────────────────────────────────────────
const L = {
	en: {
		html: 'en', hreflang: 'en', og: 'en_US', intl: 'en-US', dossier: 'pitch-count', cta: process.env.CTA_EN ?? `${BASE}/en.html`,
		accueil: `${BASE}/en.html`, autre: 'es', autreNom: 'Español',
		hubTitre: 'Youth Baseball Pitch Count Calculator by League & Age',
		hubH1: 'Pitch count calculator',
		hubIntro: 'Enter the pitches your pitcher threw this week and see right away whether they can pitch today, how many pitches they have left and when they can pitch again. Rules for Little League, PONY, Cal Ripken & Babe Ruth, Diamond Youth, Pitch Smart and Baseball Canada.',
		hubDesc: 'Free youth baseball pitch count calculator: daily limits and rest days for Little League, PONY, Cal Ripken, Babe Ruth, Diamond Youth and more.',
		choisir: 'Choose your league',
		titre: (o) => `${o} Pitch Count Calculator: Rest Days`,
		h1: (o) => `${o} pitch count calculator`,
		desc: (o, r) => `Can your pitcher pitch today? Free ${o} pitch count calculator with daily limits (${r} pitches) and required rest days by age.`,
		intro: (o) => `Enter the pitches thrown in the last few days. The calculator applies the ${o} rules and tells you whether your pitcher can pitch today, how many pitches are left and the next day they can pitch.`,
		age: 'League age', ans: (a) => a.length > 1 ? `Ages ${a[0]}–${a.at(-1)}` : `Age ${a[0]}`,
		saison: 'Regular season', tournoi: 'Tournament',
		jour: 'Day', lancers: 'Pitches', manches: 'Innings',
		aujourdhui: 'Today (earlier game)', hier: 'Yesterday',
		peut: 'Can pitch today', reste: (n, u) => `Up to ${n} ${u === 'manches' ? (n > 1 ? 'innings' : 'inning') : (n > 1 ? 'pitches' : 'pitch')} today.`,
		semaine: (n) => `${n} inning${n > 1 ? 's' : ''} left this week.`,
		repos: 'Rest required', prochaine: (d) => `Next day they can pitch: ${d}.`, joursRepos: (n) => `${n} rest day${n > 1 ? 's' : ''} still required.`,
		siAuj: 'If they pitch today', siLigne: (de, a, d, plus) => `${de === a ? de : de + '–' + a}${plus ? ' more' : ''} pitch${a > 1 ? 'es' : ''} → can pitch again ${d}`,
		local: 'Nothing you type leaves your device.',
		regles: (o) => `${o} pitching rules`,
		maxJour: 'Daily maximum', division: 'Division', parJour: 'pitches per day',
		tablRepos: (a) => `Required rest days (${a})`, colLancers: 'Pitches in a day', colRepos: 'Rest days',
		jourS: (n) => n === 0 ? 'None' : `${n} calendar day${n > 1 ? 's' : ''}`,
		saisonManches: 'Regular season (innings)', tournoiLancers: 'Tournament (pitches)',
		autresRegles: 'Other rules',
		notes: {
			consecutifs: (n) => `Never pitches on more than ${n} days in a row.`,
			troisieme: (s) => `A 3rd day in a row only if the first two days total ${s} pitches or fewer.`,
			max2: (m) => `No more than ${m} pitches over 2 days in a row.`,
			max4: (m) => `No more than ${m} pitches over 4 days in a row.`,
			jamais: 'Only one game per day.',
			siPasRepos: (s) => `A second game the same day only if the pitcher threw ${s} pitches or fewer in the first one.`,
			dansMax: 'May pitch in a second game the same day, within the daily maximum.',
			semaineManches: (n) => `Also no more than ${n} innings per calendar week (Monday to Sunday).`,
			manchesSemaine: (n, j) => `No more than ${n} innings per week (Monday to Sunday), ${j} per day.`,
			reposMatch: (k, d) => `More than ${k} innings in a game: ${d} days of rest.`,
			pasReceveurApres: (n) => `${n} pitches or more: may not catch for the rest of the day.`,
			pasLanceurApres: (n) => `Catcher for ${n} innings or more: may not pitch that day.`,
			pasReceveur: 'Once they have pitched, they may not catch that day.'
		},
		sAge: (a) => `Applies to ${a.length > 1 ? `ages ${a[0]}–${a.at(-1)}` : `age ${a[0]}`}.`,
		prudence: 'Regular-season innings rule: typical rule; leagues may differ. Confirm with your league.',
		source: 'Source', verifie: 'Rules checked against the official documents in December 2026. Leagues can add local rules: always confirm with your league. BaseballLineup is not affiliated with the organizations named on this page.',
		ctaTitre: 'Coaching a team?',
		ctaTexte: 'BaseballLineup keeps every pitcher’s count and rest days for your whole team, builds fair lineups and tells you who can pitch before every game. Free for the 2027 season.',
		ctaBouton: 'Discover BaseballLineup',
		autresLigues: 'Other leagues', faq: 'Questions',
		q1: (o) => `How many pitches can a pitcher throw in a day in ${o}?`,
		r1: (lignes) => `${lignes.join('; ')}.`,
		q2: (o) => `How many days of rest are required in ${o}?`,
		r2: (t) => `It depends on the pitches thrown in a day: ${t}. Rest days are calendar days.`,
		q3: 'Does this calculator replace my league’s rules?',
		r3: 'No. It applies the published rules of the organization. Your league or tournament can add stricter local rules, so always check with them.',
		ligneMax: (a, n) => `${a}: ${n} pitches`,
		ligneTier: (de, a, j) => `${de}${a ? '–' + a : '+'} pitches: ${j === 0 ? 'no rest' : `${j} day${j > 1 ? 's' : ''}`}`,
		fil: 'Pitch count'
	},
	es: {
		html: 'es', hreflang: 'es', og: 'es_US', intl: 'es-US', dossier: 'es/conteo-de-lanzamientos', cta: process.env.CTA_ES ?? `${BASE}/en.html`,
		accueil: `${BASE}/en.html`, autre: 'en', autreNom: 'English',
		hubTitre: 'Calculadora de lanzamientos de béisbol juvenil',
		hubH1: 'Calculadora de lanzamientos',
		hubIntro: 'Anota los lanzamientos de tu lanzador esta semana y ve al instante si puede lanzar hoy, cuántos lanzamientos le quedan y cuándo puede volver a lanzar. Reglas de Little League, PONY, Cal Ripken y Babe Ruth, Diamond Youth, Pitch Smart y Baseball Canada.',
		hubDesc: 'Calculadora gratuita de lanzamientos de béisbol juvenil: límites diarios y días de descanso de Little League, PONY, Cal Ripken, Babe Ruth y más.',
		choisir: 'Elige tu liga',
		titre: (o) => `Calculadora de lanzamientos ${o}`,
		h1: (o) => `Calculadora de lanzamientos ${o}`,
		desc: (o, r) => `¿Tu lanzador puede lanzar hoy? Calculadora gratuita de lanzamientos ${o} con límites por día (${r} lanzamientos) y días de descanso por edad.`,
		intro: (o) => `Anota los lanzamientos de los últimos días. La calculadora aplica las reglas de ${o} y te dice si tu lanzador puede lanzar hoy, cuántos lanzamientos le quedan y el próximo día en que puede lanzar.`,
		age: 'Edad de liga', ans: (a) => a.length > 1 ? `${a[0]} a ${a.at(-1)} años` : `${a[0]} años`,
		saison: 'Temporada regular', tournoi: 'Torneo',
		jour: 'Día', lancers: 'Lanzamientos', manches: 'Entradas',
		aujourdhui: 'Hoy (juego anterior)', hier: 'Ayer',
		peut: 'Puede lanzar hoy', reste: (n, u) => `Hasta ${n} ${u === 'manches' ? (n > 1 ? 'entradas' : 'entrada') : (n > 1 ? 'lanzamientos' : 'lanzamiento')} hoy.`,
		semaine: (n) => `Le queda${n > 1 ? 'n' : ''} ${n} entrada${n > 1 ? 's' : ''} esta semana.`,
		repos: 'Descanso obligatorio', prochaine: (d) => `Próximo día en que puede lanzar: ${d}.`, joursRepos: (n) => `Todavía ${n} día${n > 1 ? 's' : ''} de descanso.`,
		siAuj: 'Si lanza hoy', siLigne: (de, a, d, plus) => `${de === a ? de : de + '–' + a} lanzamiento${a > 1 ? 's' : ''}${plus ? ' más' : ''} → puede volver a lanzar el ${d}`,
		local: 'Nada de lo que escribes sale de tu dispositivo.',
		regles: (o) => `Reglas de lanzadores de ${o}`,
		maxJour: 'Máximo por día', division: 'División', parJour: 'lanzamientos por día',
		tablRepos: (a) => `Días de descanso obligatorios (${a})`, colLancers: 'Lanzamientos en un día', colRepos: 'Días de descanso',
		jourS: (n) => n === 0 ? 'Ninguno' : `${n} día${n > 1 ? 's' : ''} calendario`,
		saisonManches: 'Temporada regular (entradas)', tournoiLancers: 'Torneo (lanzamientos)',
		autresRegles: 'Otras reglas',
		notes: {
			consecutifs: (n) => `Nunca lanza más de ${n} días seguidos.`,
			troisieme: (s) => `Un 3.er día seguido solo si los dos primeros días suman ${s} lanzamientos o menos.`,
			max2: (m) => `No más de ${m} lanzamientos en 2 días seguidos.`,
			max4: (m) => `No más de ${m} lanzamientos en 4 días seguidos.`,
			jamais: 'Un solo juego por día.',
			siPasRepos: (s) => `Un segundo juego el mismo día solo si lanzó ${s} lanzamientos o menos en el primero.`,
			dansMax: 'Puede lanzar en un segundo juego el mismo día, sin pasar el máximo diario.',
			semaineManches: (n) => `Además, no más de ${n} entradas por semana calendario (de lunes a domingo).`,
			manchesSemaine: (n, j) => `No más de ${n} entradas por semana (de lunes a domingo), ${j} por día.`,
			reposMatch: (k, d) => `Más de ${k} entradas en un juego: ${d} días de descanso.`,
			pasReceveurApres: (n) => `${n} lanzamientos o más: no puede ser receptor el resto del día.`,
			pasLanceurApres: (n) => `Receptor durante ${n} entradas o más: no puede lanzar ese día.`,
			pasReceveur: 'Si ya lanzó, no puede ser receptor ese día.'
		},
		sAge: (a) => `Se aplica ${a.length > 1 ? `de ${a[0]} a ${a.at(-1)} años` : `a los ${a[0]} años`}.`,
		prudence: 'Regla de entradas en temporada regular: regla habitual; las ligas pueden cambiarla. Confírmalo con tu liga.',
		source: 'Fuente', verifie: 'Reglas verificadas en los documentos oficiales en diciembre de 2026. Las ligas pueden agregar reglas locales: confírmalas siempre con tu liga. BaseballLineup no está afiliado a las organizaciones mencionadas en esta página.',
		ctaTitre: '¿Diriges un equipo?',
		ctaTexte: 'BaseballLineup lleva el conteo y los días de descanso de cada lanzador de tu equipo, arma alineaciones justas y te dice quién puede lanzar antes de cada juego. Gratis para la temporada 2027.',
		ctaBouton: 'Conoce BaseballLineup',
		autresLigues: 'Otras ligas', faq: 'Preguntas',
		q1: (o) => `¿Cuántos lanzamientos puede hacer un lanzador en un día en ${o}?`,
		r1: (lignes) => `${lignes.join('; ')}.`,
		q2: (o) => `¿Cuántos días de descanso exige ${o}?`,
		r2: (t) => `Depende de los lanzamientos de ese día: ${t}. Son días calendario.`,
		q3: '¿Esta calculadora reemplaza las reglas de mi liga?',
		r3: 'No. Aplica las reglas publicadas por la organización. Tu liga o tu torneo pueden agregar reglas locales más estrictas: confírmalas siempre con ellos.',
		ligneMax: (a, n) => `${a}: ${n} lanzamientos`,
		ligneTier: (de, a, j) => `${de}${a ? '–' + a : ' o más'} lanzamientos: ${j === 0 ? 'sin descanso' : `${j} día${j > 1 ? 's' : ''}`}`,
		fil: 'Conteo de lanzamientos'
	}
};

const INFO = {
	LL: { nom: 'Little League', source: { en: 'Little League Regulation VI (2025–2026)', es: 'Reglamento VI de Little League (2025–2026)' } },
	PONY: { nom: 'PONY Baseball', source: { en: 'PONY Baseball rules 2026, rule T-8 (Pitch Smart table)', es: 'Reglas de PONY Baseball 2026, regla T-8 (tabla Pitch Smart)' } },
	CR: { nom: 'Cal Ripken & Babe Ruth', court: 'Cal Ripken / Babe Ruth', prudence: true, source: { en: 'Babe Ruth League rule 0.06 (regular season) and Babe Ruth League Tournament Pitching Rules', es: 'Regla 0.06 de Babe Ruth League (temporada regular) y reglas de lanzadores de torneo de Babe Ruth League' } },
	DYB: { nom: 'Diamond Youth Baseball', aussi: { en: 'formerly Dixie Youth', es: 'antes Dixie Youth' }, source: { en: 'Diamond Youth Baseball official rules 2025, rule 8.07', es: 'Reglamento oficial de Diamond Youth Baseball 2025, regla 8.07' } },
	PS: { nom: 'Pitch Smart', aussi: { en: 'MLB & USA Baseball guidelines, for leagues not listed', es: 'guía de MLB y USA Baseball, para ligas no listadas' }, source: { en: 'MLB / USA Baseball Pitch Smart guidelines', es: 'Guía Pitch Smart de MLB y USA Baseball' } },
	BC: { nom: 'Baseball Canada', source: { en: 'Baseball Canada pitching regulations, section 4.4 (2025)', es: 'Reglamento de lanzadores de Baseball Canada, sección 4.4 (2025)' } }
};

// ── Outils ─────────────────────────────────────────────────────────────────────────────────────────────────────
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (lg, slug = '') => `${BASE}/${L[lg].dossier}/${slug ? slug + '.html' : ''}`;
const plage = (ages) => (ages.length > 1 ? `${ages[0]}–${ages.at(-1)}` : `${ages[0]}`);
const memes = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** Les règles « autres » d'une protection, en phrases. */
function notesDe(t, p, g) {
	const n = [];
	if (!p) return n;
	if (p.model === 'throws') {
		if (p.maxConsecutiveDays) n.push(t.notes.consecutifs(p.maxConsecutiveDays));
		if (p.thirdDayIfFirstTwoAtMost != null) n.push(t.notes.troisieme(p.thirdDayIfFirstTwoAtMost));
		if (p.max2Days != null && p.max2Days !== p.maxPerDay) n.push(t.notes.max2(p.max2Days));
		if (p.max4Days != null) n.push(t.notes.max4(p.max4Days));
		const seuil = (() => { const z = p.restTiers.find((x) => x.days === 0); return z ? z.max : p.restTiers[0].min - 1; })();
		if (p.secondGameSameDay === 'never') n.push(t.notes.jamais);
		if (p.secondGameSameDay === 'ifNoRest') n.push(t.notes.siPasRepos(seuil));
		if (p.secondGameSameDay === 'withinDailyMax') n.push(t.notes.dansMax);
		if (p.maxInningsPerCalendarWeek != null) n.push(t.notes.semaineManches(p.maxInningsPerCalendarWeek));
	} else {
		const per = p.periods.at(-1);
		n.push(t.notes.manchesSemaine(per.maxPer7Days, per.maxPerDay));
		if (p.restAfterGame) n.push(t.notes.reposMatch(p.restAfterGame.moreThanInnings, p.restAfterGame.days));
	}
	const r = g.receveur;
	if (r?.noCatchAfterPitches) n.push(t.notes.pasReceveurApres(r.noCatchAfterPitches));
	if (r?.noPitchAfterCatchingInnings) n.push(t.notes.pasLanceurApres(r.noPitchAfterCatchingInnings));
	if (r?.noCatchAfterPitching) n.push(t.notes.pasReceveur);
	return n;
}

/** Tableaux des règles d'un type de match (clé 'saison' ou 'tournoi') pour tous les groupes d'âge. */
function sectionRegles(t, org, cle) {
	const groupes = org.groupes.filter((g) => g[cle]);
	const enLancers = groupes.filter((g) => g[cle].model === 'throws');
	let h = '';
	if (enLancers.length) {
		const avecDiv = org.code !== 'PS';
		h += `<div class="defile"><table class="regles"><thead><tr><th>${t.age}</th>${avecDiv ? `<th>${t.division}</th>` : ''}<th>${t.maxJour}</th></tr></thead><tbody>` +
			enLancers.map((g) => `<tr><td>${plage(g.ages)}</td>${avecDiv ? `<td>${esc(g.divisions.join(' / '))}</td>` : ''}<td><b>${g[cle].maxPerDay}</b> ${t.parJour}</td></tr>`).join('') + '</tbody></table></div>';
		// Paliers de repos regroupés quand ils sont identiques.
		const blocs = [];
		for (const g of enLancers) {
			const b = blocs.at(-1);
			if (b && memes(b.tiers, g[cle].restTiers)) b.ages.push(...g.ages);
			else blocs.push({ ages: [...g.ages], tiers: g[cle].restTiers });
		}
		for (const b of blocs) {
			h += `<h4>${t.tablRepos(t.ans(b.ages))}</h4><div class="defile"><table class="regles"><thead><tr><th>${t.colLancers}</th><th>${t.colRepos}</th></tr></thead><tbody>` +
				b.tiers.map((x) => `<tr><td>${x.min}${x.max >= 999 ? '+' : '–' + x.max}</td><td>${t.jourS(x.days)}</td></tr>`).join('') + '</tbody></table></div>';
		}
	}
	// Autres règles : une liste, avec les âges quand une règle ne vaut pas pour tous.
	const parNote = new Map();
	for (const g of groupes) for (const n of notesDe(t, g[cle], g)) parNote.set(n, [...(parNote.get(n) ?? []), ...g.ages]);
	const tous = groupes.flatMap((g) => g.ages);
	if (parNote.size) {
		h += `<h4>${t.autresRegles}</h4><ul class="notes">` + [...parNote].map(([n, ages]) => `<li>${esc(n)}${ages.length === tous.length ? '' : ` <span class="ages">${t.sAge(ages)}</span>`}</li>`).join('') + '</ul>';
	}
	return h;
}

const STYLE = `
:root { --fond: #f2f2ee; --blanc: #fff; --encre: #14171a; --doux: #5c655f; --pale: #939b95; --trait: #d5d9d3; --terrain: #2e5647; --terrain-fonce: #234234; --ocre: #a1553d; --carte-tinte: #f6faf7; --vert-pale: #e3eee8; --ocre-pale: #f6e9e3;
	--titre: 'Space Grotesk', system-ui, sans-serif; --texte: 'Hanken Grotesk', system-ui, sans-serif; --mono: 'Space Mono', ui-monospace, monospace; color-scheme: light; }
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--fond); color: var(--encre); font: 400 16px/1.6 var(--texte); }
a { color: inherit; }
.contenu { width: min(1080px, 100% - 32px); margin: 0 auto; }
.etroit { width: min(760px, 100% - 32px); margin: 0 auto; }
.entete { position: sticky; top: 0; z-index: 20; background: rgba(242, 242, 238, .92); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-bottom: 1px solid var(--trait); }
.entete .contenu { display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 64px; }
.marque { display: flex; align-items: center; gap: 10px; text-decoration: none; font: 700 16px var(--titre); letter-spacing: -.01em; }
.logo { width: 30px; height: 30px; border-radius: 8px; background: var(--terrain); display: grid; place-items: center; flex: 0 0 auto; }
.logo i { width: 11px; height: 11px; background: #fff; border-radius: 2px; transform: rotate(45deg); }
.entete nav { display: flex; align-items: center; gap: 10px; }
.entete nav a { text-decoration: none; font: 500 14.5px var(--texte); }
.langue { display: inline-flex; align-items: center; min-height: 36px; padding: 0 10px; border: 1px solid var(--trait); border-radius: 8px; font: 600 12px var(--mono) !important; color: var(--doux); }
.fil { font: 500 13px var(--mono); color: var(--doux); margin: 28px 0 0; }
.fil a { text-decoration: none; color: var(--terrain); }
h1 { font: 700 clamp(30px, 6vw, 46px)/1.08 var(--titre); letter-spacing: -.025em; margin: 10px 0 14px; text-wrap: balance; }
h2 { font: 700 clamp(22px, 4vw, 28px)/1.2 var(--titre); letter-spacing: -.015em; margin: 56px 0 14px; }
h3 { font: 700 19px/1.3 var(--titre); margin: 28px 0 10px; }
h4 { font: 600 15.5px/1.3 var(--titre); margin: 22px 0 8px; }
.intro { font-size: 18px; color: var(--doux); margin: 0 0 28px; max-width: 62ch; }
.aussi { font: 500 14px var(--mono); color: var(--doux); margin: 0; }
.calc { background: var(--blanc); border: 1px solid var(--trait); border-radius: 18px; padding: 20px; box-shadow: 0 1px 0 rgba(20,23,26,.03); }
.champs { display: flex; flex-wrap: wrap; gap: 14px; align-items: end; margin-bottom: 16px; }
.champs label { display: grid; gap: 6px; font: 600 13.5px var(--titre); }
select, input { font: 500 16px var(--texte); color: var(--encre); background: var(--blanc); border: 1px solid var(--trait); border-radius: 10px; min-height: 46px; padding: 0 12px; }
select:focus-visible, input:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid rgba(46,86,71,.35); outline-offset: 2px; }
.segment { display: inline-flex; border: 1px solid var(--trait); border-radius: 10px; overflow: hidden; }
.segment button { font: 600 14px var(--titre); border: 0; background: var(--blanc); color: var(--doux); min-height: 44px; padding: 0 14px; cursor: pointer; }
.segment button[aria-pressed="true"] { background: var(--terrain); color: #fff; }
table.jours { width: 100%; border-collapse: collapse; }
table.jours th { text-align: left; font: 600 12.5px var(--mono); color: var(--doux); text-transform: uppercase; letter-spacing: .04em; padding: 0 0 6px; }
table.jours td { padding: 4px 0; border-top: 1px solid #eceee9; vertical-align: middle; }
table.jours td:first-child { font-size: 15px; padding-right: 10px; }
table.jours td + td { width: 110px; padding-left: 8px; }
table.jours input { width: 100%; text-align: right; font-variant-numeric: tabular-nums; }
.resultat { margin-top: 18px; border-radius: 14px; padding: 16px 18px; }
.resultat.oui { background: var(--vert-pale); }
.resultat.non { background: var(--ocre-pale); }
.resultat strong { display: block; font: 700 21px/1.25 var(--titre); }
.resultat.oui strong { color: var(--terrain-fonce); }
.resultat.non strong { color: #7a3c28; }
.resultat p { margin: 4px 0 0; }
.siauj { margin: 14px 0 0; padding: 0; list-style: none; font-size: 14.5px; color: var(--doux); }
.siauj li { padding: 3px 0; font-variant-numeric: tabular-nums; }
.siauj-titre { font: 600 13.5px var(--titre); color: var(--encre); margin: 16px 0 0; }
.local { font-size: 13px; color: var(--pale); margin: 14px 0 0; }
.defile { overflow-x: auto; }
table.regles { border-collapse: collapse; min-width: 100%; background: var(--blanc); border: 1px solid var(--trait); border-radius: 12px; overflow: hidden; font-variant-numeric: tabular-nums; }
table.regles th, table.regles td { text-align: left; padding: 10px 14px; border-bottom: 1px solid #eceee9; }
table.regles th { font: 600 12.5px var(--mono); color: var(--doux); text-transform: uppercase; letter-spacing: .04em; background: var(--carte-tinte); }
table.regles tr:last-child td { border-bottom: 0; }
.notes { padding-left: 20px; margin: 0; }
.notes li { margin: 4px 0; }
.ages { color: var(--doux); font-size: 14px; }
.prudence { background: var(--ocre-pale); border-radius: 12px; padding: 12px 14px; font-size: 14.5px; }
.source { font-size: 14px; color: var(--doux); }
.cta { margin: 56px 0 0; background: var(--terrain); color: #fff; border-radius: 18px; padding: 26px 22px; }
.cta h2 { margin: 0 0 8px; color: #fff; }
.cta p { margin: 0 0 18px; color: #dfe9e3; max-width: 60ch; }
.btn { display: inline-flex; align-items: center; min-height: 50px; padding: 0 22px; border-radius: 12px; background: #fff; color: var(--terrain-fonce); font: 600 16px var(--titre); text-decoration: none; }
.ligues { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; padding: 0; list-style: none; margin: 0; }
.ligues a { display: block; height: 100%; text-decoration: none; background: var(--blanc); border: 1px solid var(--trait); border-radius: 14px; padding: 16px; }
.ligues a:hover { border-color: var(--terrain); }
.ligues b { display: block; font: 700 17px var(--titre); }
.ligues span { font-size: 14px; color: var(--doux); }
details { border-top: 1px solid var(--trait); padding: 12px 0; }
summary { font: 600 16px var(--titre); cursor: pointer; }
details p { margin: 8px 0 0; color: var(--doux); }
.pied { margin-top: 64px; border-top: 1px solid var(--trait); padding: 26px 0 40px; font-size: 14px; color: var(--doux); }
.pied .contenu { display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; justify-content: space-between; }
/* Ordinateur : la réponse à droite des cases, toujours visible pendant qu'on tape. */
@media (min-width: 820px) {
	.calc { display: grid; grid-template-columns: minmax(0, 1fr) 290px; column-gap: 28px; align-items: start; }
	.calc .champs, .calc table.jours { grid-column: 1; }
	.calc .cote { grid-column: 2; grid-row: 1 / span 3; position: sticky; top: 84px; }
	.calc .cote .resultat { margin-top: 0; }
}
@media (max-width: 520px) { .calc { padding: 16px; } .entete nav .masque { display: none; } table.jours td + td { width: 92px; } }
`;

// Script du calculateur (une fois par page ; lit window.BLLancers). Textes et organisme injectés en JSON.
const SCRIPT = `(function () {
	var C = window.__CALC__, T = C.t, B = window.BLLancers;
	var org = B.organismesCalculateur().filter(function (o) { return o.code === C.code; })[0];
	var age = document.getElementById('age'), seg = document.getElementById('mode'), corps = document.getElementById('jours'), tete = document.getElementById('jours-tete');
	var res = document.getElementById('resultat'), si = document.getElementById('siauj');
	var mode = 'saison', vals = {};
	var d0 = new Date(); var AUJ = d0.getFullYear() + '-' + ('0' + (d0.getMonth() + 1)).slice(-2) + '-' + ('0' + d0.getDate()).slice(-2);
	function plus(d, n) { var t = Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) + n * 864e5; return new Date(t).toISOString().slice(0, 10); }
	var fmt = new Intl.DateTimeFormat(C.intl, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
	function joli(d) { return fmt.format(new Date(d + 'T12:00:00Z')); }
	function groupe() { return org.groupes[+age.value]; }
	function regle() { var g = groupe(); return g[mode] || g.saison || g.tournoi; }
	function colonnes(p) { return p.model === 'innings' ? ['manches'] : p.maxInningsPerCalendarWeek != null ? ['lancers', 'manches'] : ['lancers']; }
	function construire() {
		var p = regle(), cols = colonnes(p);
		tete.innerHTML = '<th>' + T.jour + '</th>' + cols.map(function (c) { return '<th>' + T[c] + '</th>'; }).join('');
		var h = '';
		for (var i = 0; i <= 6; i++) {
			var d = plus(AUJ, -i), nom = i === 0 ? T.aujourdhui : i === 1 ? T.hier + ' · ' + joli(d) : joli(d);
			h += '<tr><td>' + nom + '</td>' + cols.map(function (c) {
				var k = d + c; return '<td><input type="number" inputmode="numeric" min="0" max="' + (c === 'manches' ? 9 : 150) + '" data-k="' + k + '" data-d="' + d + '" data-c="' + c + '" aria-label="' + T[c] + ' ' + (i === 0 ? T.aujourdhui : joli(d)) + '" placeholder="0" value="' + (vals[k] || '') + '"></td>';
			}).join('') + '</tr>';
		}
		corps.innerHTML = h;
		calculer();
	}
	function sorties() {
		var s = {};
		[].forEach.call(corps.querySelectorAll('input'), function (e) {
			var n = parseInt(e.value, 10); if (!(n > 0)) return;
			var d = e.getAttribute('data-d'); s[d] = s[d] || { date: d }; s[d][e.getAttribute('data-c')] = n;
		});
		return Object.keys(s).map(function (k) { return s[k]; });
	}
	function calculer() {
		var p = regle(), so = sorties(), r = B.calculer(p, so, AUJ, mode);
		if (r.peutLancer) {
			res.className = 'resultat oui';
			res.innerHTML = '<strong>✓ ' + T.peut + '</strong><p>' + T.reste(r.restants, r.unite) + (r.manchesSemaine != null ? ' ' + T.semaine(r.manchesSemaine) : '') + '</p>';
		} else {
			res.className = 'resultat non';
			res.innerHTML = '<strong>' + T.repos + '</strong><p>' + T.prochaine(joli(r.prochaineDate)) + (r.repos > 0 ? ' ' + T.joursRepos(r.repos) : '') + '</p>';
		}
		// S'il lance aujourd'hui : la date où il pourra relancer, par tranche de lancers DE PLUS (toutes les règles :
		// total de la journée, jours de suite, 2 et 4 jours… même calcul que l'app).
		var lignes = [];
		if (r.peutLancer && p.model === 'throws') {
			var demain = plus(AUJ, 1), deja = so.some(function (s) { return s.date === AUJ && s.lancers > 0; }), de = 1, avant = null;
			for (var n = 1; n <= r.restants + 1; n++) {
				var d = null;
				if (n <= r.restants) { var x = B.calculer(p, so.concat([{ date: AUJ, lancers: n }]), demain, mode); d = x.peutLancer ? demain : x.prochaineDate; }
				if (n > 1 && d !== avant) { lignes.push('<li>' + T.siLigne(de, n - 1, joli(avant), deja) + '</li>'); de = n; }
				avant = d;
			}
		}
		si.innerHTML = lignes.length ? '<p class="siauj-titre">' + T.siAuj + '</p><ul class="siauj">' + lignes.join('') + '</ul>' : '';
	}
	corps.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (k) { vals[k] = e.target.value; calculer(); } });
	age.addEventListener('change', construire);
	if (seg) seg.addEventListener('click', function (e) {
		var b = e.target.closest('button'); if (!b) return; mode = b.getAttribute('data-mode');
		[].forEach.call(seg.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
		construire();
	});
	construire();
})();`;

// Les fonctions des textes ne passent pas en JSON : le script reçoit des chaînes à trous, recomposées ici.
function textesClient(t) {
	return `{jour:${JSON.stringify(t.jour)},lancers:${JSON.stringify(t.lancers)},manches:${JSON.stringify(t.manches)},aujourdhui:${JSON.stringify(t.aujourdhui)},hier:${JSON.stringify(t.hier)},peut:${JSON.stringify(t.peut)},repos:${JSON.stringify(t.repos)},siAuj:${JSON.stringify(t.siAuj)},` +
		`reste:${t.reste.toString()},semaine:${t.semaine.toString()},prochaine:${t.prochaine.toString()},joursRepos:${t.joursRepos.toString()},siLigne:${t.siLigne.toString()}}`;
}

function gabarit(lg, { titre, desc, chemin, autreChemin, corps, jsonld, script = '' }) {
	const t = L[lg];
	const o = L[t.autre];
	return `<!doctype html>
<html lang="${t.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)} | BaseballLineup</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${chemin}">
<link rel="alternate" hreflang="${t.hreflang}" href="${chemin}">
<link rel="alternate" hreflang="${o.hreflang}" href="${autreChemin}">
<link rel="alternate" hreflang="x-default" href="${lg === 'en' ? chemin : autreChemin}">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${chemin}">
<meta property="og:site_name" content="BaseballLineup">
<meta property="og:locale" content="${t.og}">
<meta property="og:image" content="${BASE}/og-image-en.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2e5647">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Space+Mono:wght@400;700&family=Hanken+Grotesk:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
<style>${STYLE}</style>
<!-- Cloudflare Web Analytics (sans témoin, totaux seulement) --><script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "67f70aa0179446b3ba7a1f5b3218ba72"}'></script>
</head>
<body>
<header class="entete">
	<div class="contenu">
		<a class="marque" href="${t.accueil}"><span class="logo"><i></i></span>BaseballLineup</a>
		<nav aria-label="${esc(t.fil)}"><a class="masque" href="${url(lg)}">${esc(t.fil)}</a><a class="langue" href="${autreChemin}" hreflang="${o.hreflang}" lang="${o.html}">${o.autreNom === 'English' ? 'ES' : 'EN'}</a></nav>
	</div>
</header>
<main class="etroit">
${corps}
</main>
<footer class="pied">
	<div class="contenu">
		<a class="marque" href="${t.accueil}"><span class="logo"><i></i></span>BaseballLineup</a>
		<span><a href="/contact.html?lang=en">Contact</a> · <a href="/privacy-policy.html">Privacy</a></span>
		<small>© 2026 BaseballLineup</small>
	</div>
</footer>
${script}
</body>
</html>
`;
}

function cta(t) {
	return `<section class="cta"><h2>${esc(t.ctaTitre)}</h2><p>${esc(t.ctaTexte)}</p><a class="btn" href="${esc(t.cta)}">${esc(t.ctaBouton)}</a></section>`;
}

function listeLigues(lg, sauf) {
	const t = L[lg];
	return '<ul class="ligues">' + ORGS.filter((o) => o.code !== sauf).map((o) => {
		const i = INFO[o.code];
		const max = o.groupes.map((g) => (g.saison?.model === 'throws' ? g.saison : g.tournoi)?.maxPerDay).filter(Boolean);
		const ages = o.groupes.flatMap((g) => g.ages);
		return `<li><a href="${url(lg, o.slug)}"><b>${esc(i.nom)}</b>${i.aussi ? `<span>${esc(i.aussi[lg])}</span><br>` : ''}<span>${t.ans([ages[0], ages.at(-1)])} · ${Math.min(...max)}–${Math.max(...max)} ${t.parJour}</span></a></li>`;
	}).join('') + '</ul>';
}

function pageOrganisme(lg, org) {
	const t = L[lg];
	const i = INFO[org.code];
	const nom = i.nom;
	const chemin = url(lg, org.slug);
	const autreChemin = url(t.autre, org.slug);
	const lancersG = org.groupes.map((g) => ({ g, p: g.saison?.model === 'throws' ? g.saison : g.tournoi })).filter((x) => x.p?.model === 'throws');
	const maxs = lancersG.map((x) => x.p.maxPerDay);
	const deuxModes = org.groupes.some((g) => g.saison && g.tournoi && !memes(g.saison, g.tournoi));

	const options = org.groupes.map((g, k) => `<option value="${k}"${g.ages.includes(11) || (k === 0 && !org.groupes.some((x) => x.ages.includes(11))) ? ' selected' : ''}>${t.ans(g.ages)}${org.code === 'PS' ? '' : ' · ' + esc(g.divisions.join(' / '))}</option>`).join('');
	const calc = `<section class="calc" aria-label="${esc(t.h1(nom))}">
	<div class="champs">
		<label>${t.age}<select id="age">${options}</select></label>
		${deuxModes ? `<div class="segment" id="mode" role="group" aria-label="${t.saison} / ${t.tournoi}"><button type="button" data-mode="saison" aria-pressed="true">${t.saison}</button><button type="button" data-mode="tournoi" aria-pressed="false">${t.tournoi}</button></div>` : ''}
	</div>
	<table class="jours"><thead><tr id="jours-tete"></tr></thead><tbody id="jours"></tbody></table>
	<div class="cote">
		<div id="resultat" class="resultat" aria-live="polite"></div>
		<div id="siauj"></div>
		<p class="local">${esc(t.local)}</p>
	</div>
	<noscript><p>JavaScript is required for the calculator. The rules are below.</p></noscript>
</section>`;

	let regles = '';
	if (deuxModes) {
		regles += `<h3>${t.saisonManches}</h3>` + (i.prudence ? `<p class="prudence">${esc(t.prudence)}</p>` : '') + sectionRegles(t, org, 'saison');
		regles += `<h3>${t.tournoiLancers}</h3>` + sectionRegles(t, org, 'tournoi');
	} else regles += sectionRegles(t, org, 'saison');

	// Questions (aussi en JSON-LD FAQPage).
	const premiers = lancersG.length ? lancersG[0].p.restTiers : [];
	const qr = [
		[t.q1(nom), t.r1(lancersG.map((x) => t.ligneMax(t.ans(x.g.ages), x.p.maxPerDay)))],
		...(premiers.length ? [[t.q2(nom), t.r2(premiers.map((x) => t.ligneTier(x.min, x.max >= 999 ? null : x.max, x.days)).join('; ') + (lancersG.length > 1 && !lancersG.every((x) => memes(x.p.restTiers, premiers)) ? ` (${t.ans(lancersG[0].g.ages)})` : ''))]] : []),
		[t.q3, t.r3]
	];

	const corps = `<p class="fil"><a href="${url(lg)}">${esc(t.fil)}</a> / ${esc(nom)}</p>
<h1>${esc(t.h1(nom))}</h1>
${i.aussi ? `<p class="aussi">${esc(i.aussi[lg])}</p>` : ''}
<p class="intro">${esc(t.intro(nom))}</p>
${calc}
<h2>${esc(t.regles(nom))}</h2>
${regles}
<p class="source"><b>${t.source}:</b> ${esc(i.source[lg])}. ${esc(t.verifie)}</p>
${cta(t)}
<h2>${t.faq}</h2>
${qr.map(([q, r]) => `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('\n')}
<h2>${t.autresLigues}</h2>
${listeLigues(lg, org.code)}`;

	const jsonld = [
		{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qr.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) },
		{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.fil, item: url(lg) }, { '@type': 'ListItem', position: 2, name: nom, item: chemin }] }
	];
	const script = `<script src="/js/pitch-count.js"></script>\n<script>window.__CALC__={code:${JSON.stringify(org.code)},intl:${JSON.stringify(t.intl)},t:${textesClient(t)}};</script>\n<script>${SCRIPT}</script>`;
	return gabarit(lg, { titre: t.titre(nom), desc: t.desc(nom, `${Math.min(...maxs)}–${Math.max(...maxs)}`), chemin, autreChemin, corps, jsonld, script });
}

function pageAccueil(lg) {
	const t = L[lg];
	const corps = `<p class="fil">${esc(t.fil)}</p>
<h1>${esc(t.hubH1)}</h1>
<p class="intro">${esc(t.hubIntro)}</p>
<h2>${t.choisir}</h2>
${listeLigues(lg, null)}
${cta(t)}`;
	const jsonld = { '@context': 'https://schema.org', '@type': 'WebPage', name: t.hubTitre, url: url(lg), inLanguage: t.html };
	return gabarit(lg, { titre: t.hubTitre, desc: t.hubDesc, chemin: url(lg), autreChemin: url(t.autre), corps, jsonld });
}

// ── Écriture ───────────────────────────────────────────────────────────────────────────────────────────────────
const ecrites = [];
for (const lg of Object.keys(L)) {
	const dossier = path.join(RACINE, L[lg].dossier);
	fs.mkdirSync(dossier, { recursive: true });
	fs.writeFileSync(path.join(dossier, 'index.html'), pageAccueil(lg));
	ecrites.push(url(lg));
	for (const org of ORGS) {
		fs.writeFileSync(path.join(dossier, org.slug + '.html'), pageOrganisme(lg, org));
		ecrites.push(url(lg, org.slug));
	}
}
console.log(`${ecrites.length} pages écrites (${BASE})`);

if (process.argv.includes('--sitemap')) {
	const fichier = path.join(RACINE, 'sitemap.xml');
	let xml = fs.readFileSync(fichier, 'utf8').replace(/\s*<!-- lancers:debut -->[\s\S]*?<!-- lancers:fin -->/, '');
	const paires = [['', ''], ...ORGS.map((o) => [o.slug, o.slug])];
	const bloc = paires.map(([s]) => ['en', 'es'].map((lg) => `  <url>
    <loc>${url(lg, s)}</loc><lastmod>${AUJ}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${url('en', s)}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${url('es', s)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', s)}"/>
  </url>`).join('\n')).join('\n');
	xml = xml.replace('</urlset>', `  <!-- lancers:debut -->\n${bloc}\n  <!-- lancers:fin -->\n</urlset>`);
	fs.writeFileSync(fichier, xml);
	console.log('sitemap.xml mis à jour');
}
