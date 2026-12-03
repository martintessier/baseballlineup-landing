// Page de contenu « Temps de jeu équitable » (3 déc. 2026), FR et EN, pour la recherche Google et les IA :
// la question d'un coach, la réponse d'abord, puis la règle de Baseball Québec citée (règlements 2026),
// un exemple de banc tiré du VRAI match de la vitrine (JOUEURS dans construire.mjs), et l'app en fin de page.
// Sources : Règlements BQ 2026, art. 103.14 (11U AA/A/B, 13U, 15U, 18U, 21U A et B : pages 50-51)
// et art. 105.3.4 / 105.4.1 (9U : page 55). Ne rien affirmer qui n'est pas dans ces articles.

const PDF = '/regulations/bq-2026.pdf#page=50';

export const PAGES = {
	fr: {
		lang: 'fr-CA', locale: 'fr_CA', fichier: 'temps-de-jeu-equitable.html', image: 'og-image.png',
		titre: 'Temps de jeu équitable au baseball mineur : la règle du banc',
		description: 'Tout le monde frappe, personne ne passe deux manches de suite au banc : la règle de Baseball Québec et un exemple de rotation du banc en 11U.',
		titreCourt: 'Temps de jeu équitable au baseball mineur : la règle de Baseball Québec',
		accueil: '/', autre: { url: 'fair-playing-time.html', lang: 'en', code: 'EN', libelle: 'English version' },
		connexion: 'Se connecter',
		nav: '<a href="/#fonctionnalites">Fonctionnalités</a><a href="/capsules.html">Vidéos</a><a href="/#questions">Questions</a>',
		pied: '<a href="/contact.html?lang=fr">Contact</a><a href="/politique-confidentialite.html">Politique de confidentialité</a>',
		banc: { manche: 'Manche', ligne: 'Au banc', resume: 'Exemple 11U B : 10 joueurs, 6 manches. Six joueurs différents au banc ; personne n’y passe deux fois ni deux manches de suite.' },
		faq: [
			['Un joueur peut-il passer deux manches de suite au banc ?', 'Non. Selon l’article 103.14 des Règlements 2026 de Baseball Québec (105.3.4 au 9U), un joueur ne peut pas passer deux manches consécutives au banc, ni y retourner avant que tous les autres joueurs y aient passé une manche complète. Seules exceptions : une blessure, une balle à la tête et, à partir du 11U, le lanceur qui est au monticule.'],
			['Est-ce que tous les joueurs doivent frapper ?', 'Oui. Tous les joueurs sont inscrits dans l’ordre des frappeurs et chacun frappe à son tour. Un joueur qui arrive pendant la partie s’ajoute au dernier rang.'],
			['Qui annonce les joueurs au banc ?', 'À chaque manche, l’entraîneur-chef de l’équipe en défensive annonce au marqueur les joueurs qui vont au banc. Le marqueur les inscrit sur la feuille de partie.'],
			['Que se passe-t-il si la règle n’est pas respectée ?', 'Le marqueur avise l’arbitre. L’arbitre demande d’abord à l’entraîneur-chef de corriger la situation tout de suite ; à la deuxième intervention, l’entraîneur-chef est expulsé.'],
			['La règle d’équité s’applique-t-elle au AA ?', 'En partie seulement. Au 11U AA, oui, comme au A et au B. Au 13U AA, seul l’ordre des frappeurs est visé (article 107.10) : tout le monde frappe, mais le banc n’est pas imposé. Au 15U AA, au 18U AA et au 21U AA, il n’y a pas de règle d’équité de jeu.']
		],
		article: (tableau) => `		<p class="surtitre">Règles de Baseball Québec</p>
		<h1>Temps de jeu équitable au baseball mineur : la règle de Baseball Québec</h1>
		<p class="chapeau">Selon les Règlements 2026 de Baseball Québec, tous les joueurs frappent à leur tour, et aucun joueur ne peut passer deux manches de suite au banc ni y retourner avant que tous ses coéquipiers y soient passés. Voici la règle en clair, et comment la respecter sans y passer la soirée.</p>
		<p class="maj">Mis à jour le 3 décembre 2026 · Règlements 2026</p>

		<section class="bref">
			<h2>La règle en bref</h2>
			<ol>
				<li><b>Au bâton :</b> tous les joueurs sont dans l’ordre des frappeurs, et chacun frappe à son tour.</li>
				<li><b>En défensive :</b> les joueurs au banc à la 1<sup>re</sup> manche entrent dans le jeu à la 2<sup>e</sup>, puis le banc tourne. Personne ne passe deux manches de suite au banc, et personne n’y retourne avant que tous les autres y soient passés.</li>
				<li><b>Exceptions :</b> une blessure ou une balle à la tête. À partir du 11U, le lanceur au monticule aussi.</li>
			</ol>
		</section>

		<h2>À qui ça s’applique</h2>
		<p>Au <b>9U A et B</b> (articles 105.3.4 et 105.4.1) et au <b>11U, 13U et 15U, classes A et B</b>, ainsi qu’au 11U AA, au 18U et au 21U A et B (article 103.14). Au 13U AA, seul l’ordre des frappeurs est visé (article 107.10) ; au 15U AA, au 18U AA et au 21U AA, il n’y a pas de règle d’équité de jeu.</p>
		<p class="portee">En compétition provinciale, des modalités particulières s’appliquent : voir la fin de la section G du règlement.</p>

		<h2>Exemple de rotation du banc en 11U, manche par manche</h2>
		<p>Avec 10 joueurs et 9 positions, un joueur va au banc à chaque manche. Sur 6 manches, ce sont 6 joueurs différents :</p>
${tableau}

		<h2>Qui vérifie, et ce qui arrive sinon</h2>
		<p>À chaque manche, l’entraîneur-chef annonce au marqueur les joueurs qui vont au banc, et le marqueur les inscrit sur la feuille de partie. Oublier de les annoncer n’entraîne pas de sanction. Si l’équité n’est pas respectée, le marqueur avise l’arbitre :</p>
		<ul>
			<li><b>Première fois :</b> l’arbitre arrête le jeu et demande à l’entraîneur-chef de corriger la situation tout de suite, et l’avertit qu’une deuxième intervention mènera à son expulsion.</li>
			<li><b>Deuxième fois :</b> l’entraîneur-chef doit corriger la situation, et il est expulsé de la partie.</li>
		</ul>

		<h2>Les pièges du soir de match</h2>
		<ul>
			<li><b>L’absent de dernière minute.</b> Toute la rotation du banc est à refaire, avec les positions qui vont avec.</li>
			<li><b>Le joueur en retard.</b> Il s’ajoute au dernier rang de l’ordre des frappeurs.</li>
			<li><b>Le lanceur au monticule.</b> Le lanceur au monticule peut sauter son tour au banc (11U et plus), mais la rotation des autres doit rester juste.</li>
			<li><b>La saison, pas seulement le match.</b> La règle vise chaque partie. Sur une saison, l’équité, c’est aussi ne pas laisser les mêmes joueurs toujours au champ extérieur.</li>
		</ul>

		<section class="appli">
			<h2>BaseballLineup s’en occupe</h2>
			<ul>
				<li>Le lineup du match, positions et banc, conforme à la règle, en un clic.</li>
				<li>Les absents notés d’avance ; un absent de dernière minute se règle en quelques secondes.</li>
				<li>L’avant-champ et le champ extérieur répartis sur toute la saison.</li>
				<li>La feuille du banc, manche par manche, prête à imprimer pour le marqueur.</li>
			</ul>
			<a class="btn" href="{{APP}}/connexion?creer">Créer mon équipe →</a>
		</section>

		<section class="faq">
			<h2>Questions fréquentes</h2>
{{FAQ}}
		</section>

		<p class="source">Source : <a href="${PDF}">Règlements de Baseball Québec 2026</a>, articles 103.14, 105.3.4 et 105.4.1. Ce résumé ne remplace pas le texte officiel. BaseballLineup n’est pas affilié à Baseball Québec.</p>`
	},
	en: {
		lang: 'en-CA', locale: 'en_CA', fichier: 'fair-playing-time.html', image: 'og-image-en.png',
		titre: 'Fair playing time in minor baseball: the bench rule (Québec)',
		description: 'Everyone bats, no one sits two innings in a row: the Baseball Québec rule and an example 11U bench rotation.',
		titreCourt: 'Fair playing time in minor baseball: the Baseball Québec rule',
		accueil: '/en.html', autre: { url: 'temps-de-jeu-equitable.html', lang: 'fr', code: 'FR', libelle: 'Version française' },
		connexion: 'Sign in',
		nav: '<a href="/en.html#fonctionnalites">Features</a><a href="/capsules.html">Videos</a><a href="/en.html#questions">FAQ</a>',
		pied: '<a href="/contact.html?lang=en">Contact</a><a href="/privacy-policy.html">Privacy policy</a>',
		banc: { manche: 'Inning', ligne: 'On the bench', resume: '11U B example: 10 players, 6 innings. Six different players on the bench; no one sits twice or two innings in a row.' },
		faq: [
			['Can a player sit on the bench two innings in a row?', 'No. Under article 103.14 of the Baseball Québec 2026 rules (105.3.4 in 9U), a player cannot spend two consecutive innings on the bench, or go back to the bench before every other player has sat out a full inning. The only exceptions: an injury, a ball to the head and, from 11U up, the pitcher currently on the mound.'],
			['Does every player have to bat?', 'Yes. Every player is in the batting order and each one bats in turn. A player who arrives during the game is added at the end of the order.'],
			['Who announces the players on the bench?', 'Every inning, the head coach of the team on defence tells the scorekeeper which players are on the bench. The scorekeeper writes them on the game sheet.'],
			['What happens if the rule is not followed?', 'The scorekeeper tells the umpire. The umpire first asks the head coach to fix the situation right away; at the second intervention, the head coach is ejected.'],
			['Does the fair playing time rule apply to AA?', 'Only in part. In 11U AA, yes, as in A and B. In 13U AA, only the batting order is covered (article 107.10): everyone bats, but the bench rotation is not required. In 15U AA, 18U AA and 21U AA, there is no fair playing time rule.']
		],
		article: (tableau) => `		<p class="surtitre">Baseball Québec rules</p>
		<h1>Fair playing time in minor baseball: the Baseball Québec rule</h1>
		<p class="chapeau">Under the Baseball Québec 2026 rules, every player bats in turn, and no player can sit two innings in a row on the bench or go back to it before all teammates have had a turn. Here is the rule in plain words, and how to follow it without spending your evening on it.</p>
		<p class="maj">Updated December 3, 2026 · 2026 rules</p>

		<section class="bref">
			<h2>The rule in short</h2>
			<ol>
				<li><b>At bat:</b> every player is in the batting order, and each one bats in turn.</li>
				<li><b>On defence:</b> players on the bench in the 1st inning go in at the 2nd, then the bench rotates. No one sits two innings in a row, and no one goes back to the bench before everyone else has had a turn.</li>
				<li><b>Exceptions:</b> an injury or a ball to the head. From 11U up, the pitcher on the mound too.</li>
			</ol>
		</section>

		<h2>Who it applies to</h2>
		<p><b>9U A and B</b> (articles 105.3.4 and 105.4.1) and <b>11U, 13U and 15U, A and B classes</b>, as well as 11U AA, 18U and 21U A and B (article 103.14). In 13U AA, only the batting order is covered (article 107.10); in 15U AA, 18U AA and 21U AA, there is no fair playing time rule.</p>
		<p class="portee">In provincial competitions, specific terms apply: see the end of section G of the rules.</p>

		<h2>Example 11U bench rotation, inning by inning</h2>
		<p>With 10 players and 9 positions, one player sits each inning. Over 6 innings, that’s 6 different players:</p>
${tableau}

		<h2>Who checks, and what happens otherwise</h2>
		<p>Every inning, the head coach tells the scorekeeper which players are on the bench, and the scorekeeper writes them on the game sheet. Forgetting to announce them does not lead to a sanction. If the fair playing time rule is not followed, the scorekeeper tells the umpire:</p>
		<ul>
			<li><b>First time:</b> the umpire stops play and asks the head coach to fix the situation right away, and warns that a second intervention will lead to ejection.</li>
			<li><b>Second time:</b> the head coach must fix the situation and is ejected from the game.</li>
		</ul>

		<h2>Game-night traps</h2>
		<ul>
			<li><b>The last-minute absence.</b> The whole bench rotation has to be redone, along with the positions.</li>
			<li><b>The late player.</b> They are added at the end of the batting order.</li>
			<li><b>The pitcher on the mound.</b> The pitcher on the mound can skip their turn on the bench (11U and up), but the rotation for everyone else must stay fair.</li>
			<li><b>The season, not just the game.</b> The rule covers each game. Over a season, fairness also means not leaving the same players in the outfield every time.</li>
		</ul>

		<section class="appli">
			<h2>BaseballLineup takes care of it</h2>
			<ul>
				<li>The game lineup, positions and bench, following the rule, in one click.</li>
				<li>Absences noted ahead of time; a last-minute absence is handled in seconds.</li>
				<li>Infield and outfield shared out over the whole season.</li>
				<li>The bench sheet, inning by inning, ready to print for the scorekeeper.</li>
			</ul>
			<a class="btn" href="{{APP}}/connexion?creer">Create my team →</a>
		</section>

		<section class="faq">
			<h2>Frequently asked questions</h2>
{{FAQ}}
		</section>

		<p class="source">Source: <a href="${PDF}">Baseball Québec 2026 rules</a> (in French), articles 103.14, 105.3.4 and 105.4.1. This summary does not replace the official text. BaseballLineup is not affiliated with Baseball Québec.</p>`
	}
};
