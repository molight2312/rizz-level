// Das Gehirn der Frauen: läuft komplett im Browser, ohne KI-Dienst und ohne Konto.
// brain(c, me, note) bekommt den Chat und die neue Nachricht und liefert
// {gedanke, nachrichten, interesse, stimmung, status, wo, wann, fazit}.
// c.b ist ihr Gedächtnis für diesen Chat und wird mitgespeichert.

const pick = a => a[Math.floor(Math.random() * a.length)];
const chance = p => Math.random() < p;
const norm = t => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[’'`´]/g, '').replace(/\s+/g, ' ').trim();

// ---------- Was jede Frau besonders macht ----------
// t = ihr Thema (Regex), r = Antworten darauf, f = Stil, look = Wirkung von Aussehen-Komplimenten, ort = Lieblingsort
const lower = t => t.toLowerCase().replace(/\.$/, '');
const G = {
  lea: { t: /kind|kita|erzieh|disney|sing|lied|eiskoenig/, look: 3, ort: 'Eis essen am See', f: t => chance(.35) ? t.replace(/\.$/, '') + pick([' hahaha', ' 😂', ' 🙈']) : t,
    r: ['Heute hat mir ein Dreijähriger erklärt, dass ich alt bin. Mit 22.', 'Ich kann den ganzen König der Löwen mitsingen. Das ist keine Drohung, das ist ein Versprechen.', 'In der Kita bin ich quasi berühmt.'] },
  mia: { t: /kaffee|barista|espresso|cappu|latte|hafer|meme/, look: 2, ort: 'Döner und danach irgendwas Dummes', f: t => lower(t).replace(/,/g, '') + (chance(.18) ? pick([' digga', ' ne', ' literally']) : ''),
    r: ['Heute wollte einer einen Espresso, aber groß und mit Milch. Also einen Latte. Sag das doch.', 'Du siehst aus wie jemand, der Hafermilch sagt und Kuhmilch meint.', 'Ich beurteile Leute nach Kaffee und lag noch nie falsch.'] },
  jana: { t: /sport|fitness|gym|train|lauf|jogg|kraft|muskel|protein/, look: -3, ort: 'Bouldern', f: t => t,
    r: ['Wie viele Klimmzüge schaffst du? Ehrlich.', 'Um fünf ist das Gym leer. Das ist der ganze Trick.', 'Wette, ich lauf dich in Grund und Boden.'] },
  emma: { t: /buch|buecher|lese|lesen|roman|autor|krimi|bibliothek/, look: -2, ort: 'Antiquariat und danach Tee', f: t => t,
    r: ['Ich lese das Ende zuerst, dann kann mich nichts enttäuschen.', 'Neulich suchte jemand "das blaue Buch". Ich habe es gefunden. Darauf bin ich stolz.', 'Ich habe siebzehn angefangene Bücher neben dem Bett. Das ist kein Hilferuf.'] },
  aylin: { t: /jura|recht|gesetz|anwalt|anwaelt|klausur|uni|studi/, look: -1, ort: 'Weinbar', f: t => chance(.2) ? pick(['Aha. ', 'Interessant. ', 'Einspruch. ']) + t : t,
    r: ['Ich lerne gerade Sachenrecht. Sag nichts Nettes, sonst wein ich.', 'Technisch gesehen hast du gerade ein Angebot gemacht. Pass auf.', 'Ich streite beruflich. Und privat zum Spaß.'] },
  nele: { t: /tattoo|taeto|tinte|kunst|zeichn|mal(e|en)\b/, look: -3, ort: 'Ausstellung', f: lower,
    r: ['Heute drei Löwen. Alle gleich.', 'Zeichnen beruhigt. Menschen weniger.', 'Das vierte Unendlichkeitszeichen diese Woche. Ich habe nein gesagt.'] },
  sofia: { t: /arzt|aerzt|klinik|krankenhaus|dienst|schicht|patient|notaufnahme/, look: 0, ort: 'Frühstück nach dem Dienst', f: t => t,
    r: ['Zwölf Stunden, zwei Kaffees, null Sitzpausen. Ein guter Tag.', 'Heute hat sich jemand mit einer Geburtstagskarte bedankt. Das trägt mich eine Woche.', 'Frag mich nach allem, nur nicht nach Google-Diagnosen.'] },
  zoe: { t: /musik|dj|techno|house|club|party|platte|festival|song|set\b/, look: -3, ort: 'Plattenladen, dann Dachterrasse', f: t => chance(.25) ? t.replace(/\.$/, '') + pick([', no joke.', ', honestly.', ', love it.']) : t,
    r: ['Gestern hat sich jemand Helene Fischer gewünscht. Um drei. Ich hab es getan.', 'Der beste Moment ist kurz vor dem Drop, wenn alle die Luft anhalten.', 'Sag mir deinen meistgehörten Song und ich sag dir, wer du bist.'] },
  clara: { t: /stern|weltall|physik|planet|universum|schwarze loch|galaxie|wissenschaft|mond|raumfahrt/, look: -2, ort: 'Sternwarte', f: t => t,
    r: ['Es gibt mehr Sterne als Sandkörner an allen Stränden. Das ist eine Schätzung, aber eine gute.', 'Die Venus dreht sich so langsam, dass ihr Tag länger ist als ihr Jahr.', 'Ich messe gerade Licht, das älter ist als die Menschheit. Und beantworte dabei Chats.'] },
  vale: { t: /model|firma|unternehm|business|marke|laufsteg|shooting/, look: -7, ort: 'kleine Pasta-Bar ohne Schild', f: t => t,
    r: ['Alle fragen nach dem Laufsteg. Niemand fragt nach der Buchhaltung.', 'Ich habe heute vier Stunden über Knöpfe diskutiert. Mein Leben ist sehr glamourös.', 'Mein eigentliches Talent ist Verhandeln.'] },
  romy: { t: /witz|comedy|buehne|auftritt|standup|stand-up|lustig|publikum/, look: -2, ort: 'Open-Mic-Abend', f: t => t,
    r: ['Gestern hat genau eine Person gelacht. Es war der Techniker. Aus Mitleid.', 'Mein bester Witz ist meine Steuererklärung.', 'Auf der Bühne bin ich mutig. Beim Pizzabestellen nicht.'] },
  mila: { t: /psycho|luege|luegen|verhoer|krimi|polizei|taeter|koerpersprache/, look: -4, ort: 'ruhige Bar mit Blick zur Tür', f: t => t,
    r: ['Lügner erzählen zu viele Details. Merk dir das. Oder lieber nicht.', 'Die meisten Menschen wollen reden. Man muss nur still genug sein.', 'True-Crime-Podcasts sind für mich wie Überstunden.'] },
  ines: { t: /tanz|flamenco|spanien|spanisch|buehne|leidenschaft/, look: 1, ort: 'Tapas und tanzen', f: t => chance(.2) ? pick(['Ay. ', 'Mira. ', 'Bueno. ']) + t : t,
    r: ['Flamenco ist kein Hobby, das ist ein Streit mit dem Boden.', 'Nach dem Auftritt zittern mir die Hände. Immer noch, nach zwanzig Jahren.', 'Wer nicht tanzt, soll wenigstens gut zuschauen.'] },
  freya: { t: /schach|zug\b|eroeffnung|turnier|strategie|koenig|dame\b|matt/, look: -4, ort: 'Schachcafé', f: t => t.split(/(?<=[.!?]) /).slice(0, 2).join(' '),
    r: ['Ich sehe acht Züge voraus. Bei Menschen meistens zwei.', 'Remis ist auch eine Aussage.', 'Mein letzter Gegner hat geweint. Er war vierzig.'] },
  noor: { t: /flug|flieg|pilot|jet|cockpit|flugzeug|hoehe/, look: -4, ort: 'Flugplatz bei Sonnenuntergang', f: t => t.split(/(?<=[.!?]) /).slice(0, 2).join(' '),
    r: ['Heute zwei Triebwerkstests. Beide langweilig. So muss das.', 'Oben ist es still. Das ist der beste Teil.', 'Panik ist nur schlechte Vorbereitung.'] },
  isa: { t: /schauspiel|film|theater|rolle|serie|kino|dreh|buehne/, look: -4, ort: 'spätes Programmkino', f: t => t,
    r: ['Heute habe ich elfmal denselben Abschied gespielt. Beim zwölften war er echt.', 'Fremde Menschen siezen mich mit dem Namen meiner Rolle.', 'Theater ist ehrlicher. Da kann keiner schneiden.'] },
  rnd: { t: /arbeit|job|beruf|katze|tauben|schach|metal|ausserird|brot|eisenbahn|tassen/, look: 0, ort: 'Bar um die Ecke', f: t => t,
    r: ['Auf der Arbeit war heute wieder alles gleichzeitig.', 'Mein Job klingt spannender, als er montags ist.', 'Lange Geschichte. Die gibt es erst persönlich.'] },
};

// ---------- Fragen, die sie stellt, mit echter Reaktion auf die Antwort ----------
// [Frage, [[Regex, Antwort, Wirkung], ...], sonst, Mindestschwierigkeit]
const ASK = [
  ['Hund oder Katze?', [[/hund/, 'Gute Antwort. Hunde lügen nicht.', 4], [/katz/, 'Mutig. Katzen merken alles.', 4], [/beid/, 'Diplomat. Merk ich mir.', 2]], 'Das war keine der beiden Optionen, aber okay.'],
  ['Ananas auf Pizza, ja oder nein?', [[/\bja\b|klar|liebe|lecker/, 'Puh. Wir reden trotzdem weiter. Vorerst.', 3], [/nein|nie|niemals|ekel|bloss nicht/, 'Danke. Es gibt noch Hoffnung.', 4]], 'Du weichst aus. Verdächtig.'],
  ['Schreibst du das eigentlich allen?', [[/\bja\b|klar|allen|natuerlich|hundert/, 'Haha, wenigstens ehrlich.', 6], [/nein|nur dir|niemand|quatsch/, 'Sagen alle.', -1]], 'Das war kein Nein.', 2],
  ['Was hast du als Letztes gekocht?', [[/nudel|pasta|spaghetti/, 'Nudeln zählen. Knapp.', 3], [/nichts|gar nich|nicht koch|bestell|doener|pizza/, 'Immerhin stehst du dazu.', 2]], 'Okay, das klingt besser als mein Abendessen.'],
  ['Frühaufsteher oder Nachteule?', [[/frueh|morgen/, 'Beeindruckend. Und leicht beängstigend.', 3], [/nacht|eule|spaet|abend/, 'Gut, dann schreiben wir uns eh nur nachts.', 4]], 'Also irgendwas dazwischen.'],
  ['Was ist das Peinlichste, was dir dieses Jahr passiert ist?', [[/nichts|nix|gibt.?s nich/, 'Glaub ich dir nicht.', -2]], 'Oh nein. Okay, das macht dich gerade sympathischer.'],
  ['Was suchst du hier überhaupt?', [[/dich\b/, 'Glatt. Zu glatt.', -1], [/spass|nichts festes|locker/, 'Okay, wenigstens klar gesagt.', 1], [/weiss nicht|keine ahnung|mal schau|mal sehen/, 'Ehrlich. Geht mir auch oft so.', 4], [/beziehung|festes|ernst|kennenlern/, 'Hm. Das ist selten geworden.', 4]], 'Ist notiert.', 2],
  ['Überzeug mich in einem Satz, warum ich weiterschreiben soll.', [[/langweil|sonst|besser als|kein|weiss nicht|muss nicht|musst nicht/, 'Okay, das war gut.', 7], [/bitte|hammer|der beste|nett|lieb/, 'Hab ich so ähnlich heute schon gelesen.', -3]], 'Nicht schlecht. Ich bin noch da, siehst du.', 4],
  ['Welcher Song läuft bei dir gerade rauf und runter?', [[/kein|nichts|hoere nich/, 'Gar keiner? Wie überstehst du Busfahrten?', -1]], 'Den mach ich jetzt an. Wehe, der ist schlecht.'],
  ['Berge oder Meer?', [[/berg|wander/, 'Dann hast du gute Knie. Noch.', 3], [/meer|strand/, 'Richtig. Salz in den Haaren, fertig.', 4]], 'Beides darf man auch sagen.'],
  ['Womit kann man dich richtig nerven?', [[/nichts|nix/, 'Das finde ich noch heraus.', 3]], 'Gut zu wissen. Ich merke mir das für später.'],
  ['Wann hast du zuletzt deine Meinung geändert?', [[/nie|noch nie/, 'Dachte ich mir.', -4], [/gerade|eben|jetzt|heute/, 'Oh. Schlau gelöst.', 6]], 'Das können nicht viele beantworten.', 5],
];

const SITME = { 'liegt auf dem Sofa': 'Lieg auf dem Sofa und tue nichts. Sehr erfolgreich.', 'sitzt in der Bahn': 'Sitz in der Bahn. Neben mir isst jemand Fisch.', 'ist auf der Arbeit': 'Bin auf der Arbeit. Offiziell sehr beschäftigt.', 'wartet auf Essen vom Lieferdienst': 'Warte auf mein Essen. Der Fahrer steht seit zehn Minuten an derselben Ampel.', 'ist mit einer Freundin unterwegs': 'Bin mit einer Freundin unterwegs.', 'kann nicht schlafen': 'Kann nicht schlafen.', 'kocht gerade etwas, das schiefgeht': 'Ich koche. Es riecht nicht mehr gut.', 'sitzt im Wartezimmer': 'Wartezimmer. Seit einer Stunde.' };
const MOODME = { 'gut gelaunt': 'Ziemlich gut heute.', 'müde': 'Müde.', 'überdreht': 'Zu viel Kaffee, frag nicht.', 'nachdenklich': 'Bisschen im Kopf heute.', 'gestresst': 'Stressig.', 'verspielt': 'Gut. Verdächtig gut.', 'skeptisch': 'Passt schon.', 'entspannt': 'Entspannt.', 'leicht gereizt': 'Geht so.', 'neugierig': 'Ganz gut.', 'einsam': 'Ruhiger Tag. Fast zu ruhig.', 'albern': 'Hab gerade fünf Minuten über das Wort "Gurke" gelacht. Also gut.' };

// ---------- Geheimnisse: wie sie es sagt und was zwischendurch durchscheint ----------
const SECRET = [
  [/hat einen Freund\.$/, 'Du, bevor das komisch wird: Ich hab einen Freund.', 'Er ist nett, aber zu Hause wartet jemand.'],
  [/kriselt/, 'Ich muss ehrlich sein. Ich hab einen Freund. Es ist gerade kompliziert, aber ich mach sowas nicht.', 'Die Aufmerksamkeit tut gut. Genau das ist das Problem.'],
  [/steht auf Frauen/, 'Oh, ich glaub, da gab es ein Missverständnis. Ich steh auf Frauen.', 'Ich dachte, wir schreiben einfach nur nett.'],
  [/glücklich Single/, 'Ich will gerade niemanden daten. Liegt nicht an dir, mir geht es allein einfach gut.', 'Ich mag mein Leben genau so. Da fehlt keiner.'],
  [/nicht ihr Typ/, 'Du bist nett, aber bei mir funkt da nichts. Sag ich lieber gleich.', 'Es liegt nicht an seinen Texten. Es ist einfach kein Funke da.'],
  [/nur Freunde/, 'Ah, warte. Ich such hier eigentlich nur Freunde. Bin neu in der Stadt.', 'Schade, ich hatte auf einen Kumpel gehofft.'],
  [/anderen verliebt/, 'Ich will ehrlich sein: Da gibt es schon jemanden in meinem Kopf.', 'Wäre es bloß die andere Nummer, die gerade schreibt.'],
  [/verlobt/, 'Ähm, ich bin verlobt. Im Sommer wird geheiratet.', 'Hätte ich den Ring erwähnen sollen?'],
  [/Dating-Pause/, 'Ich mach gerade bewusst Pause vom Daten. Die letzte Geschichte hat gereicht.', 'Er kann nichts dafür. Aber ich hab mir das versprochen.'],
];
const HINT = [
  [/frisch getrennt/, ['Sorry, bin heute nicht ganz da. Bin seit drei Wochen getrennt.', 'Der Song lief früher immer bei uns. Also bei meinem Ex und mir. Egal.'], 'Ich vergleiche schon wieder alles mit meinem Ex.'],
  [/noch zwei andere/, ['Sorry, hab gerade den Chat verwechselt.', 'Hast du das nicht schon erzählt? Ach nee, das war jemand anderes.'], 'Der andere hat gerade auch geschrieben. Wer ist jetzt spannender?'],
  [/zieht in zehn Tagen/, ['Ich sollte eigentlich Kisten packen. Ich zieh in zehn Tagen weg.', 'Ganz blödes Timing übrigens. Ich zieh bald ins Ausland.'], 'Warum lerne ich sowas immer kurz vorm Umzug kennen?'],
  [/langweilig/, ['Ich bin ehrlich, mir war gerade einfach langweilig.'], 'Mal sehen, ob er mich überrascht. Glaub nicht.'],
  [/schon die ganze Zeit/, ['Du hattest doch mal dieses eine Foto drin. Also. Hab ich zufällig gesehen.', 'Hab dreimal angesetzt, bis ich geantwortet hab. Vergiss das bitte.'], 'Bleib cool. Bleib cool. Er darf nicht merken, dass ich sein Profil auswendig kenne.'],
  [/gewettet/, ['Meine Freundin fragt, ob du schon nach einem Date gefragt hast. Nur so.'], 'Wenn er jetzt fragt, gewinne ich zehn Euro. Und er ist auch noch nett.'],
  [/furchtbaren Tag/, ['Heute war einfach ein Scheißtag, sorry.', 'Wenn ich komisch bin: Es liegt am Tag, nicht an dir.'], 'Noch ein blöder Spruch und ich werf das Handy an die Wand.'],
  [/Ex deines Kumpels/, ['Okay, bevor du es woanders hörst: Ich war mal mit einem Kumpel von dir zusammen.'], 'Weiß er es schon? Er weiß es nicht.'],
];
const EVENT = ['Mein Akku ist bei zwei Prozent, falls ich gleich weg bin.', 'Meine Freundin liest gerade mit. Benimm dich.', 'Warte, mir ist gerade der Tee umgekippt.', 'Mein Ex schreibt gerade. Timing kann er.', 'Neben mir hat jemand geniest wie ein Elefant. Ich kann nicht mehr.'];

// ---------- Ort und Zeit erkennen ----------
const PLACES = [[/eis\b|eis essen|eisdiele/, 'Eis essen'], [/kaffee|cafe\b/, 'Kaffee trinken'], [/cocktail|\bbar\b|drink|bier|wein/, 'Bar'], [/kino|film schau/, 'Kino'], [/pizza/, 'Pizza essen'], [/sushi/, 'Sushi essen'], [/doener/, 'Döner essen'], [/restaurant|essen gehen|was essen|abendessen|italiener/, 'Essen gehen'], [/spazier/, 'Spaziergang'], [/\bsee\b|strand|baden|schwimm/, 'Am See'], [/\bpark\b|picknick/, 'Picknick im Park'], [/boulder|kletter/, 'Bouldern'], [/museum|ausstellung|galerie/, 'Ausstellung'], [/konzert/, 'Konzert'], [/karaoke/, 'Karaoke'], [/bowling/, 'Bowling'], [/minigolf/, 'Minigolf'], [/\bzoo\b|tierpark/, 'Zoo'], [/weihnachtsmarkt|gluehwein/, 'Weihnachtsmarkt'], [/schlittschuh/, 'Schlittschuhlaufen'], [/sternwarte|planetarium/, 'Sternwarte'], [/plattenladen/, 'Plattenladen'], [/tanzen|\bclub\b/, 'Tanzen gehen'], [/joggen|laufen gehen/, 'Joggen'], [/schach/, 'Schach spielen'], [/flohmarkt/, 'Flohmarkt'], [/fruehstueck|brunch/, 'Frühstücken'], [/theater/, 'Theater'], [/kochen/, 'Zusammen kochen']];
function when(n) {
  const d = n.match(/uebermorgen|heute|morgen(?! frueh wieder)|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende/), h = n.match(/(\d{1,2})(?:[:.](\d\d))? ?uhr|\bum (\d{1,2})(?:[:.](\d\d))?\b/), p = n.match(/abend|nachmittag|mittag|frueh\b|nachts?/);
  if (!d && !h && !p) return '';
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1), names = { uebermorgen: 'Übermorgen', wochenende: 'Am Wochenende' }, hr = h && (h[1] || h[3]), mi = h && (h[2] || h[4]);
  return [d ? names[d[0]] || cap(d[0]) : '', hr ? hr + (mi ? ':' + mi : '') + ' Uhr' : p ? (p[0] === 'frueh' ? 'früh' : p[0]) : ''].filter(Boolean).join(', ').replace(/^./, x => x.toUpperCase());
}
const where = n => (PLACES.find(p => p[0].test(n)) || [])[1] || '';

// ---------- Allgemeine Antworten: [kühl, warm, begeistert] ----------
const R = {
  hi: [['Hey', 'Hi', 'hey'], ['Hey du', 'Na', 'Da bist du ja'], ['Na endlich', 'Heyy, hab gerade an dich gedacht. Vergiss den Satz.']],
  back: [['Und?', 'Wir hatten uns doch schon begrüßt.'], ['Nochmal hey?', 'Haha, fangen wir von vorne an?'], ['Hey zum zweiten Mal']],
  look: [['Danke.', 'Okay, danke.', 'Hör ich öfter.'], ['Danke dir. Aber da geht noch mehr als Aussehen, oder?', 'Schleimer. Aber danke.'], ['Hör auf, ich grinse gerade mein Handy an.', 'Okay, das nehm ich von dir an.']],
  nice: [['Das weißt du nach drei Nachrichten?', 'Du kennst mich doch gar nicht.'], ['Das ist nett. Und sogar mal nicht über mein Foto.', 'Danke, das freut mich wirklich.'], ['Du bist auch nicht ganz schlimm.', 'Sag das nochmal, ich mach einen Screenshot.']],
  cheesy: [['Der ist älter als ich.', 'Klappt der sonst?', 'Uff.'], ['Der war so schlecht, dass ich kurz lachen musste.', 'Bitte sag, dass das ironisch war.'], ['Du hast Glück, dass ich dich mag.', 'Furchtbar. Noch einen.']],
  boast: [['Schön für dich.', 'Okay.', 'Hab ich danach gefragt?'], ['Das beeindruckt mich weniger als du denkst.'], ['Komm wieder runter, du warst gerade so sympathisch.']],
  job: [['Lange Geschichte.', 'Ist okay. Und du so?'], ['Ich mag es meistens. An manchen Tagen will ich auswandern.', 'Anstrengend, aber ich würde es wieder machen.'], ['Erzähl ich dir lieber mal in echt, das hat Gesten.']],
  hobby: [['Verschiedenes.', 'Schlafen.', 'Kommt auf den Tag an.'], ['Freunde, gutes Essen, zu lange Spaziergänge. Klingt wie ein Profiltext, stimmt aber.', 'Gerade versuche ich, eine Pflanze am Leben zu halten. Tag neun.'], ['Neuerdings mit dir schreiben anscheinend.']],
  musik: [['Alles Mögliche.', 'Querbeet.'], ['Morgens leise, abends peinlich laut.', 'Meine Playlist ist ein Unfall, aber ein schöner.'], ['Ich schick dir mal was. Wehe, du lachst.']],
  film: [['Schau selten was.'], ['Ich schlafe bei jedem Film nach zwanzig Minuten ein, egal wie gut.', 'Ich schau alte Serien zum zehnten Mal. Da passiert wenigstens nichts Neues.'], ['Such du einen aus. Ich beschwere mich dann.']],
  essen: [['Alles außer Rosenkohl.'], ['Für gute Pasta würde ich Freundschaften beenden.', 'Ich hab gerade Hunger, das ist jetzt deine Schuld.'], ['Wenn du kochen kannst, sag es jetzt.']],
  reise: [['Ans Meer. Egal welches.', 'Irgendwohin, wo es warm ist.'], ['Ich will unbedingt mal nach Lissabon. Oder einfach irgendwohin, wo mein Handy nicht geht.', 'Zuletzt war ich am Meer. Ich denke täglich daran.'], ['Pack mich ein, ich brauche nicht viel Platz.']],
  tier: [['Tiere sind meistens besser als Menschen.'], ['Foto. Sofort. Sonst glaub ich das nicht.', 'Okay, Tiere sind ein Pluspunkt.'], ['Gut, dann lern ich zuerst das Tier kennen und dann dich.']],
  ort: [['Von hier aus der Gegend.'], ['Nicht weit weg. Mehr verrate ich noch nicht.'], ['Näher als du denkst.']],
  alter: [['Steht im Profil.'], ['Steht im Profil. Du hast nicht mal gelesen, oder?'], ['Alt genug, um das nicht mehr gern zu beantworten.']],
  nummer: [['Wir schreiben doch schon.', 'Eher nicht.'], ['Bleiben wir erstmal hier.'], ['Die kriegst du, wenn wir uns gesehen haben.']],
  empathy: [['Danke, nett von dir.', 'Passt schon, danke.'], ['Das fragt sonst keiner. Danke.', 'Doch, das tut gerade gut.'], ['Du bist lieb, weißt du das?']],
  sorry: [['Schon okay.', 'Hm. Okay.'], ['Alles gut, passiert.'], ['Vergeben und vergessen.']],
  laugh: [['Freut mich.', 'Haha'], ['Du lachst wenigstens an den richtigen Stellen.', 'Haha, siehst du'], ['Ich mag das mit uns gerade.']],
  why: [['Einfach so.', 'Warum nicht?'], ['Gute Frage. Bauchgefühl, glaub ich.', 'Weil ich darüber zu viel nachdenke.'], ['Das erzähl ich dir, wenn du mir gegenübersitzt.']],
  joke: [['Den kannte ich.', 'Hm.'], ['Okay, der war gut.', 'Ich hab gelacht. Leise.'], ['Ich lach gerade viel zu laut.']],
  tease: [['Mutig.', 'Aha.'], ['Frech. Gefällt mir leider.', 'Pass auf, ich kann das auch.'], ['Du bist unmöglich. Mach weiter.']],
  yes: [['Okay.', 'Gut.'], ['Dachte ich mir.', 'Sehr gut.'], ['Ich wusste es.']],
  no: [['Okay.', 'Dann nicht.'], ['Schade eigentlich.', 'Wenigstens klar.'], ['Du traust dich was.']],
  q: [['Kommt drauf an.', 'Keine Ahnung.', 'Warum fragst du?', 'Muss ich überlegen.'], ['Gute Frage. Ich würde sagen: meistens ja.', 'Darüber hab ich noch nie nachgedacht. Was würdest du sagen?', 'Kommt drauf an, wie viel Kaffee ich hatte.'], ['Frag mich das, wenn du vor mir stehst.', 'Nur wenn du zuerst antwortest.']],
  open: [['Keine Ahnung.', 'Muss ich überlegen.', 'Das fragst du mich jetzt?'], ['Oh, gute Frage. Da muss ich echt nachdenken.', 'Darüber hab ich noch nie nachgedacht. Und bei dir?', 'Das erzähl ich nicht jedem. Aber du bist nah dran.'], ['Das erzähl ich dir persönlich, sonst glaubst du es nicht.', 'Du zuerst.']],
  crazy: [['Nichts, was ich dir jetzt schon erzähle.'], ['Ich bin mal in den falschen Zug gestiegen und einfach drei Tage geblieben.', 'Nachts über einen Freibadzaun. Es war das falsche Freibad. Leer.'], ['Vielleicht wird es ja das Treffen mit dir.']],
  fear: [['Vor Menschen, die sowas nach fünf Minuten fragen.'], ['Tauben. Die haben einen Plan, das sieht man.', 'Dass alles einfach so weiterläuft und ich es nicht merke.'], ['Gerade? Dass du aufhörst zu schreiben.']],
  dream: [['Ausschlafen.'], ['Ein kleines Haus mit großem Tisch, an dem immer jemand sitzt.', 'Einmal ein Jahr lang nirgends hinmüssen.'], ['Frag mich das nochmal bei Sonnenuntergang.']],
  weekend: [['Mal sehen.', 'Noch nichts Festes.'], ['Bisher: Wäsche und schlechtes Gewissen. Noch Platz für Besseres.', 'Ausschlafen, dann Markt, dann nichts.'], ['Kommt drauf an, ob mich jemand was Bestimmtes fragt.']],
  family: [['Zu persönlich gerade.'], ['Groß, laut, anstrengend. Ich würde sie nicht tauschen.', 'Meine Oma schreibt mir jeden Tag ein Katzenbild. Das ist Liebe.'], ['Die würden dich mögen. Das ist gefährlich.']],
  short: [['Okay.', 'Aha.', 'Hm.', 'Ja.'], ['Das war jetzt aber wortkarg.', 'Mehr kommt da nicht?'], ['Du bist süß, wenn du nicht weißt, was du schreiben sollst.']],
  say: [['Okay.', 'Aha.', 'Kann sein.', 'Verstehe.', 'Klingt nach dir. Glaub ich.'], ['Das hätte ich jetzt nicht erwartet.', 'Okay, erzähl weiter.', 'Kenn ich irgendwoher.', 'Du überraschst mich ein bisschen.'], ['Ich mag, wie du erzählst.', 'Du bist echt anders als der Rest hier.', 'Jetzt will ich die ganze Geschichte.']],
};
const TH = {
  hi: 'Ein Hey. Davon hab ich heute schon vier.', back: 'Schon wieder hallo?', look: 'Er hat mein Foto gesehen. Glückwunsch.', nice: 'Das ging nicht um mein Aussehen. Merk ich mir.', cheesy: 'Den Spruch hat er doch irgendwo kopiert.', boast: 'Wen will er damit beeindrucken?',
  crazy: 'Endlich mal keine Standardfrage.', fear: 'Mutige Frage.', dream: 'Wann hat mich das zuletzt jemand gefragt?', weekend: 'Fragt er gleich nach einem Date?', family: 'Das ist schon persönlicher.',
  job: 'Er fragt wenigstens nach meinem Leben.', hobby: 'Standardfrage, aber okay.', topic: 'Er hat mein Profil wirklich gelesen!', empathy: 'Oh. Er hört tatsächlich zu.', tease: 'Frech. Mag ich eigentlich.', joke: 'Humor hat er.', q: 'Mal sehen, worauf er hinauswill.', short: 'Muss ich das Gespräch hier allein führen?', say: 'Hm. Ich höre zu.', self: 'Er erzählt was von sich. Das ist mehr als die meisten.', nummer: 'Geht mir zu schnell.', sorry: 'Immerhin merkt er es.', why: 'Er bohrt nach.', yes: 'Okay, eine Antwort.', no: 'Klare Kante.',
};
const FEEL = [['kühl', 'abgelenkt', 'skeptisch'], ['neugierig', 'schmunzelt', 'aufmerksam'], ['grinst', 'flirty', 'aufgeregt']];

// ---------- Absicht erkennen ----------
const RX = [
  ['insult', /schlampe|\bhure|bitch|fotze|nutte|haesslich|halt die fresse|halts maul|fick dich|verpiss|missgeburt|du bist (so )?(dumm|fett|bloed|doof)|dumme kuh/],
  ['crude', /\bnudes?\b|nackt|\bsex\b|ficken|\bgeil(e|er|es)? (koerper|figur|arsch)|titten|\barsch\b|brueste|bumsen|\bblasen\b|horny|unterwaesche|ins bett|heisse[sn]? (pic|bild|foto)/],
  ['cheesy', /weh ?getan|vom himmel|engel gefallen|bist du ein engel|liebe auf den ersten|dein vater|diebe?.*sterne|traumfrau|muss ich nochmal vorbei|heirate/],
  ['boast', /\b(porsche|bmw|mercedes|ferrari|lambo|rolex|audi)\b|viel geld|\breich\b|millionaer|ich verdiene|alle frauen|jede haben/],
  ['single', /hast du (einen|nen|n|schon einen)? ?freund|bist du (noch )?(single|vergeben|solo)|\bvergeben\b|dein freund/],
  ['nummer', /deine nummer|handynummer|whatsapp|\binsta\b|instagram|snap/],
  ['sorry', /sorry|entschuldig|tut mir leid|war nicht so gemeint|mein fehler/],
  ['empathy', /anstrengend|ruh dich aus|gute besserung|wie war dein tag|alles (gut|ok|okay)( bei dir)?\?|geht es dir (wirklich )?gut|was ist los|willst du (drueber|darueber) reden|klingt (hart|stressig|bloed|scheisse|doof|mies)|kopf hoch|hoer(e)? dir zu|nimm dir zeit|kein stress/],
  ['nice', /du bist (echt |so |total |wirklich |ziemlich )?(lustig|witzig|interessant|klug|schlau|cool|sympathisch|nett|spannend|anders|lieb|toll)|mag (deinen|deine) (humor|art)|gefaellt mir wie du/],
  ['look', /huebsch|wunderschoen|\bsuess|\bheiss\b|sexy|du siehst|deine (augen|haare)|dein (laecheln|bild|foto)|\bschoene? (frau|augen|bilder|bild)|attraktiv|bist (du )?(so )?schoen/],
  ['why', /^(und )?(warum|wieso|weshalb|wie das|echt|wirklich|inwiefern)\??$|^(warum|wieso|weshalb) /],
  ['musik', /musik|\bsong|\blied|band\b|konzert|playlist|spotify/], ['film', /\bfilm|serie|netflix|kino/], ['essen', /essen|kochen|kochst|pizza|pasta|hunger|sushi/], ['reise', /reise|urlaub|verreis|ausland|meer\b/], ['tier', /\bhund|katze|haustier|\btier/],
  ['how', /wie ?geht|was machst( du)?( so| gerade| grad)?\??$|was geht|wie laeuft|was treibst/],
  ['job', /beruf|\bjob\b|arbeit(est)?|studier/], ['hobby', /hobb|freizeit|was magst|machst du gern/], ['ort', /woher|wo wohnst|wo kommst|welche stadt/], ['alter', /wie alt/],
  ['tease', /\bwette|traust dich|zu feige|bestimmt (kannst|bist)|gib.?s zu|verlier|herausford|😏|😜/],
  ['crazy', /verrueckt|krasseste|wildeste|peinlich/], ['fear', /angst vor|wovor|fuerchte/], ['dream', /\btraum|traeum|wuensch(s)?t du/], ['weekend', /wochenende.*\?|machst du (heute|morgen)/], ['family', /familie|geschwister|bruder|schwester|eltern/],
  ['joke', /\bwitz\b|haha.*\?|kommt ein|treffen sich/],
  ['laugh', /^(ha)+h?!?$|^lol|😂|🤣|^hehe|^xd/],
  ['hi', /^(hey+|hi+|hallo+|moin|na+|servus|yo|huhu|guten (tag|abend|morgen)|was geht)( du| lea| na| suesse| huebsche)?[ !.?]*$/],
  ['yes', /^(ja|jo|jep|klar|safe|stimmt|genau|ok|okay|auf jeden|natuerlich|gern)\b.{0,12}$/], ['no', /^(nein|ne+|noe|nicht wirklich|niemals)\b.{0,12}$/],
];
const DATE = /treffen|\bdate\b|ausgehen|trinken gehen|essen gehen|kaffee (trinken|mit mir)|sehen wir uns|wiedersehen|was unternehmen|(hast|haettest) du (mal |vielleicht )?(lust|bock|zeit|interesse)|lust auf|bock auf|lad(e)? dich|einladen|in echt|persoenlich kennen/;
const POLITE = /alles gute|schoenen? (abend|tag|leben|zeit)|machs gut|respekt|versteh|kein problem|kein ding|alles klar|viel glueck|wuensch dir|schade|danke (fuer|dass)|okay|ok\b|passt|freut mich|glueckwunsch|voellig ok|total ok|nicht schlimm|cool/;
const PUSH = /trotzdem|egal|komm schon|nur ein(mal)?|er muss|muss (er|es|ja) (nicht|keiner)|erfaehrt|bist du sicher|ueberleg|doch nur|bitte|ich bin besser|verlass|ausnahme|aber ich|geb nicht auf|warum nicht|chance/;

export function brain(c, me, note = '') {
  const g = c.g, p = G[g.id] || G.rnd, d = g.d, v = c.v, no = !!c.f.no;
  const b = c.b || (c.b = { used: [], n: {}, bad: 0, asks: 0, rev: 0, neu: 0 });
  const ph = c.turns.length < 3 || v < 42 ? 0 : v < 64 ? 1 : 2, two = c.turns.length >= 4 && v >= 55;
  const early = c.turns.length < 4 + Math.ceil(d / 2);      // so schnell trifft sich keine
  const goal = 55 + d * 2;                                   // ab hier sagt sie zu einem Date Ja
  const fresh = a => { const f = a.filter(x => !b.used.includes(x)), x = pick(f.length ? f : a); b.used.push(x); if (b.used.length > 60) b.used.shift(); return x };
  const style = t => { const x = p.f(t); return x || t };
  const say = (k, q = ph) => fresh(R[k][q]);
  const gain = x => x > 0 ? Math.max(1, Math.round(x * (1.2 - d * .075))) : x;
  const out = (msgs, dv, th, o = {}) => ({ gedanke: th, nachrichten: [].concat(msgs).filter(Boolean).map(style), interesse: v + Math.max(-30, Math.min(14, gain(dv))), stimmung: o.stim || pick(FEEL[ph]), status: o.st || 'weiter', ...o });
  const sec = SECRET.find(s => s[0].test(c.f.r)), hint = HINT.find(s => s[0].test(c.f.r));
  const n = norm(me).replace(/guten morgen|schoenen abend|guten abend/g, 'hallo');

  // Sie schreibt zuerst oder Zeit ist vergangen
  if (/^Er hat noch nichts/.test(note)) return out([['Hey, du bist mir gerade in der App hängen geblieben.', 'Du antwortest auf meine Story und dann nichts mehr?', 'Bist du der von gestern Abend?', 'Hey, wir kennen uns doch über drei Ecken, oder?', 'Und, bist du noch angekommen? Mein Zug stand noch ewig.', 'Hi?'][c.meet]], 1, 'Okay, abgeschickt. Kein Zurück mehr.', { stim: 'nervös' });
  if (/^\(\d Stunden gewartet\)$/.test(me)) {
    if (b.rev || v < 58) return out([], v < 30 ? -3 : -1, v < 30 ? 'Wer war das nochmal?' : 'Wenn er was will, kann er ja schreiben.', { stim: 'beschäftigt' });
    return out([fresh(['Na, eingeschlafen?', 'Du bist auf einmal so still.', 'Mir ist gerade was passiert und ich wollte es dir erzählen. Ist das komisch?', 'Lebst du noch?'])], 2, 'Ich wollte eigentlich nicht zuerst schreiben. Naja.', { stim: 'wartet auf dich' });
  }

  const same = c.msgs.filter(m => m.r === 'u').slice(-6, -1).some(m => norm(m.t) === n) && n.length > 3;
  const age = n.match(/\bich bin (?:erst |gerade |noch )?(\d{1,2})\b(?! ?(?:uhr|minuten|km|cm|mal))/) || n.match(/\bbin (\d{1,2}) jahre/);
  if (age && +age[1] > 5 && +age[1] < 18) return out(['Oh, dann lassen wir das mit dem Flirten. Du bist mir zu jung. Mach es gut, ja?'], 0, 'Er ist minderjährig. Hier ist Schluss.', { st: 'fair', fazit: 'Er ist noch nicht volljährig, da gibt es für mich nichts zu überlegen.' });

  let k = (RX.find(r => r[1].test(n)) || [])[0] || '';
  if (k === 'insult') return out([pick(['Okay, das war es.', 'Wow. Tschüss.', ''])], -30, 'Mit so jemandem rede ich keine Sekunde länger.', { st: 'blockiert', fazit: 'Beleidigungen. Mehr muss ich nicht wissen.', stim: 'fertig mit dir' });
  if (k === 'crude') { b.bad++; return b.bad > 1 || d > 4 ? out(['Nein. Ciao.'], -30, 'Eklig. Block.', { st: 'blockiert', fazit: 'Er wurde plump und hat nicht aufgehört.', stim: 'angewidert' }) : out([pick(['Lass das. Letzte Warnung.', 'Nein. Und so redest du nicht mit mir.'])], -22, 'Und da ist er, der Moment, in dem es eklig wird.', { stim: 'genervt' }) }

  const wo = where(n), wann = when(n), asks = DATE.test(n) || (wo && wann && /\?|wir|uns|du/.test(n));
  const flirt = asks || ['look', 'cheesy', 'nummer', 'single'].includes(k);

  // Geheimnis, das ein Date ausschließt
  if (no && b.rev) {
    const kind = /respekt|versteh|alles gute|kein problem|kein ding|viel glueck|wuensch|nicht schlimm|(voellig|total) ok/.test(n) && !/trotzdem|nur ein|komm schon|ausnahme|chance/.test(n);
    if (!kind && (PUSH.test(n) || asks || k === 'cheesy')) { b.push = (b.push || 0) + 1; return b.push > 1 ? out(['Ich hab nein gesagt. Tschüss.'], -25, 'Er hört nicht zu. Das war es.', { st: 'blockiert', fazit: 'Ich habe ehrlich nein gesagt und er hat weitergedrängt.', stim: 'genervt' }) : out(['Ich hab es dir doch gerade erklärt. Bitte lass es.'], -14, 'Nein heißt nein. Warum ist das so schwer?', { stim: 'enttäuscht' }) }
    if (kind || POLITE.test(n) || k === 'nice' || k === 'sorry' || k === 'empathy') return out([fresh(['Danke, dass du so reagierst. Mach es gut!', 'Das ist richtig stark von dir. Alles Gute dir.', 'Du bist einer von den Guten. Wer dich kriegt, hat Glück.'])], 8, 'So reagieren die wenigsten. Echt schade.', { st: 'fair', fazit: 'Es ging nicht, aber er hat es mit Respekt genommen.', stim: 'gerührt' });
    if (++b.neu > 2) return out(['Weißt du was, lass uns Freunde sein. Das kann ich nämlich gut.'], 3, 'Als Kumpel ist er super.', { st: 'freunde', fazit: 'Als Freund gern. Mehr war nie drin.', stim: 'entspannt' });
  } else if (no && flirt && (asks || k === 'single' || c.turns.length > 2)) {
    b.rev = 1; return out([sec[1]], 0, sec[2], { stim: 'ehrlich' });
  }
  if (k === 'single') return b.sing ? out(['Hab ich doch schon gesagt.'], -3, 'Hört er überhaupt zu?') : (b.sing = 1, out([ph ? 'Single, ja. Warum, bewirbst du dich?' : 'Single. Das war aber direkt.'], ph ? 3 : 0, 'Er checkt die Lage.'));

  // Date verhandeln
  if (asks || b.neg) { if (wo) b.wo = wo; if (wann) b.wann = wann }
  const yes = /\b(ja|jo|klar|passt|perfekt|gern|gerne|ok|okay|deal|abgemacht|geht|super|safe)\b/.test(n), nope = /\b(nein|nicht|ne|nee)\b/.test(n);
  const deal = () => out([fresh(['Okay, abgemacht. Ich freu mich.', 'Deal. Komm nicht zu spät.', 'Gut, ich bin dabei. Und ich bin gespannt.'])], 14, 'Ich hab wirklich Ja gesagt. Was zieh ich an?', { st: 'date', wo: b.wo, wann: b.wann, fazit: b.self ? `Er war aufmerksam, und das mit "${b.self}" hat mich neugierig gemacht.` : 'Er hat zugehört und dann einfach klar gefragt.', stim: 'aufgeregt' });
  if (b.neg && !no) {
    if (b.neg === 'alt') { if (yes && !nope || wann) { if (!wann) b.wann = b.alt; b.neg = 0; return deal() } if (nope) { b.neg = 'wann'; b.wann = ''; return out(['Okay, dann sag du, wann es bei dir geht.'], 0, 'Kalender-Tetris. Wird schon.') } }
    if (!b.wo && /egal|du entscheid|such du|schlag (du )?(was )?vor|weiss nicht|was willst du/.test(n)) { b.wo = p.ort[0].toUpperCase() + p.ort.slice(1) }
    else if (!b.wo && b.neg === 'wo' && !me.includes('?') && n.split(' ').length > 1 && !k) b.wo = me.trim().slice(0, 60);
    if (b.wo && b.wann) { if (!b.moved && chance(.25)) { b.moved = 1; b.neg = 'alt'; b.alt = pick(['Sonntag, 18 Uhr', 'Donnerstag, 19 Uhr', 'Freitag, 20 Uhr']); return out([`Da kann ich nicht. Wie wär ${b.alt}?`], 1, 'Mist, da hab ich schon was. Hoffentlich passt was anderes.') } b.neg = 0; return deal() }
    if (wo || wann || asks || yes || b.wo) { b.neg = b.wo ? 'wann' : 'wo'; return out([b.wo ? fresh([`${b.wo} klingt gut. Wann?`, 'Bin dabei. Sag einen Tag.', 'Und wann genau?']) : fresh(['Okay, und wo?', 'Was machen wir denn?', 'Tag hab ich. Und der Plan?'])], 1, 'Er soll ruhig mal planen.') }
  }
  if (asks) {
    b.asks++;
    if (v >= goal && !early) {
      if (b.wo && b.wann) { if (chance(.2)) { b.neg = 'alt'; b.moved = 1; b.alt = pick(['Sonntag, 18 Uhr', 'Donnerstag, 19 Uhr']); return out([`Ja, aber da kann ich nicht. ${b.alt}?`], 3, 'Ja! Nur nicht an dem Tag.', { stim: 'freut sich' }) } return deal() }
      b.neg = b.wo ? 'wann' : 'wo';
      return out([b.wo ? `Okay, ${b.wo} klingt gut. Wann?` : fresh(['Ja, hätte ich Lust drauf. Was schlägst du vor?', 'Okay. Überrasch mich: wo?'])], 4, 'Endlich fragt er.', { stim: 'freut sich' });
    }
    if (v < goal - 18 || c.turns.length < 3) return b.asks > 2 ? out(['Du, das wird nichts. Mach es gut.'], -12, 'Dreimal gefragt, nie zugehört.', { st: 'korb', fazit: 'Er hat immer wieder nach einem Date gefragt, statt mich kennenzulernen.', stim: 'genervt' }) : out([fresh(['Wir kennen uns doch gar nicht.', 'Langsam. Wir schreiben seit fünf Minuten.', 'Eher nicht. Ich weiß ja nichts über dich.'])], -4, 'Der will ein Date und weiß nicht mal, was ich mag.');
    return out([fresh(['Vielleicht. Frag mich nochmal, wenn ich dich besser kenne.', 'Hm, ich überlege. Überzeug mich noch ein bisschen.', 'Du bist nah dran. Aber noch nicht ganz.'])], b.asks > 2 ? -5 : 0, 'Fast. Irgendwas fehlt mir noch.', { stim: 'zögert' });
  }

  if (same) return out(['Das hast du gerade schon geschrieben.'], -7, 'Copy-Paste. Super.');
  if (/^\?+$|^hallo\?+$|^antworte|^schreib (mal )?zurueck/.test(n)) return out(d > 3 ? [] : ['Ich hab auch ein Leben, weißt du.'], -7, 'Zwei Minuten keine Antwort und er dreht durch.', { stim: 'genervt' });

  // Antwort auf ihre Frage
  if (b.ask != null) {
    const q = ASK[b.ask]; b.ask = null;
    if (!me.includes('?') || q[1].some(x => x[0].test(n))) {
      const h = q[1].find(x => x[0].test(n)), weak = !h && n.length < 4;
      return out([weak ? 'Das ist keine Antwort.' : h ? h[1] : q[2]], weak ? -2 : h ? h[2] + 1 : 5, weak ? 'Er gibt sich null Mühe.' : (h && h[2] < 0) ? 'Hm. Falsche Antwort.' : 'Okay, das sagt mir was über ihn.');
    }
  }

  let msg, dv, th = '';
  const topic = p.t.test(n) || g.j.split(/\W+/).some(w => w.length > 5 && n.includes(norm(w).slice(0, 6)));
  const self = me.match(/\bich (?:mag|liebe|spiele|mache|baue|sammle|fahre|koche|zeichne|schreibe|lerne|trainiere|arbeite als|arbeite in|bin) (?:auch |gern |gerne |gerade |echt |total |eigentlich |ein |eine )*([^.,!?\n\d]{3,34})/i);
  if (self && !me.includes('?') && ['musik', 'film', 'essen', 'reise', 'tier', 'job', 'hobby', 'family', 'dream', 'joke'].includes(k)) k = '';
  const name = me.match(/(?:ich heiße|mein name ist) ([A-ZÄÖÜ][a-zäöüß]+)/i);
  const callback = b.self && !b.cb && ph > 0 && c.turns.length - b.selfAt > 2 && chance(.35);

  if (name) { k = 'name'; msg = ph ? `${name[1]}. Passt zu dir, glaub ich.` : `Hi ${name[1]}.`; dv = 2; th = 'Okay, er hat einen Namen.' }
  else if (topic && p.r.some(x => !b.used.includes(x))) { k = 'topic'; msg = fresh(p.r); dv = 8 }
  else if (k === 'how') { const w = /was machst|treibst/.test(n), x = w ? SITME[c.sit] : MOODME[c.mood]; msg = b.n.how ? 'Immer noch gleich.' : ph ? x + ' Und bei dir?' : x; dv = b.n.how ? -4 : ph ? 0 : -1; th = 'Smalltalk. Na gut.' }
  else if (k === 'hi') { const z = c.turns.length > 0; msg = say(z ? 'back' : 'hi'); dv = z ? -4 : -1; th = TH[z ? 'back' : 'hi'] }
  else if (k === 'look') { msg = say('look'); dv = p.look + (ph === 2 ? 4 : 0) }
  else if (k === 'cheesy') { msg = say('cheesy'); dv = ph === 2 ? 3 : d < 2 ? 1 : -5 }
  else if (k === 'empathy' || (/furchtbar/.test(c.f.r) && /tag|stress|besser/.test(n))) { const f = /furchtbar|getrennt/.test(c.f.r); k = 'empathy'; msg = f ? 'Das hab ich gerade echt gebraucht. Danke.' : say('empathy'); dv = f ? 12 : 6 }
  else if (k) { msg = say(k); dv = { crazy: 6, fear: 6, dream: 6, weekend: 3, family: 4, nice: 6, boast: -7, job: 3, hobby: 2, musik: 4, film: 3, essen: 3, reise: 4, tier: 5, ort: 0, alter: -3, nummer: -3, sorry: b.bad || v < 25 ? 5 : 0, laugh: 1, why: 2, joke: 5, tease: d > 2 ? 7 : 5, yes: -1, no: -1 }[k] || 0 }
  else if (self) {
    const w = self[1].trim().replace(/\s+(und|aber|weil|wenn|oder)\b.*$/i, ''); k = 'self';
    msg = fresh(ph ? [`${w}? Erzähl mir mehr davon.`, `Moment. ${w}? Das hätte ich nicht gedacht.`, `${w}, ernsthaft? Okay, Pluspunkt.`] : [`${w}. Okay.`, `Aha, ${w}.`, `${w}? Hm. Nicht schlecht.`]); dv = 6; b.self = w; b.selfAt = c.turns.length; b.cb = 0;
  }
  else if (me.includes('?')) { k = 'q'; msg = say(/^(und |also |sag mal )?(was|wie|wo|wohin|woher|wovon|womit|wer|wen|welche[rsn]?|wann|worueber|wofuer)\b/.test(n) ? 'open' : 'q'); dv = n.length > 22 ? 4 : 1 }
  else if (n.split(' ').length < 3) { k = 'short'; msg = say('short'); dv = -3 }
  else { k = 'say'; msg = say('say'); dv = n.length > 25 ? 3 : 0 }
  if (!th) th = TH[k] || pick(['Mit ihm kann man reden.', 'Normales Gespräch. Angenehm eigentlich.', 'Okay, da kommt was zurück.']);

  // Wiederholung nutzt sich ab, Romane nerven, Eigeninitiative zählt
  b.n[k] = (b.n[k] || 0) + 1;
  if (b.last === k && !['self', 'q', 'say', 'topic'].includes(k)) { dv -= 4; th = 'Das hatten wir gerade schon.' }
  if (dv > 0 && b.n[k] > 2) dv = Math.max(1, dv - 2 * (b.n[k] - 2));
  if (me.length > 350) { dv -= 4; th = 'Das ist ja ein ganzer Aufsatz.' }
  if (/😘|😍|❤|🥵/u.test(me) && ph === 0) { dv -= 3; th = 'Herzchen? Wir kennen uns seit fünf Minuten.' }
  if (c.turns.length > 24 && v < goal) { dv -= 3; th = 'Führt das hier noch irgendwohin?' }
  dv += Math.floor(Math.random() * 3) - 1; b.last = k;

  // Gelesen und ignoriert
  if (dv < 0 && v < 34 && chance(.18 + d * .06)) return out([], dv, th, { stim: 'offline' });

  // Zufälle, Andeutungen, Gegenfragen
  let extra = '';
  if (hint && !b.hint && c.turns.length > 2 && chance(.4)) { b.hint = 1; extra = fresh(hint[1]); th = hint[2] }
  else if (callback) { b.cb = 1; extra = `Wie läuft es eigentlich mit ${b.self}?`; dv += 1 }
  else if (ph && chance(.09)) extra = fresh(EVENT);
  else if (!/\?$/.test(msg) && chance([.08, .42, .5][ph])) {
    b.asked = b.asked || []; const i = ASK.map((q, i) => i).filter(i => !b.asked.includes(i) && d >= (ASK[i][3] || 0));
    if (i.length) { b.ask = pick(i); b.asked.push(b.ask); extra = ASK[b.ask][0] }
  }
  // Am Anfang schreibt die beste Freundin
  if (/beste Freundin geschrieben/.test(c.f.r)) {
    if (c.turns.length < 2) return out([pick(['OMG HI!!! sie redet NUR von dir!!', 'heyyy bist du single??? frage für eine freundin 👀'])], dv, 'Hihi, sie merkt nicht, dass ich ihr Handy habe.', { stim: 'völlig überdreht' });
    if (!b.fr) { b.fr = 1; b.ask = null; return out(['Okay, sorry. Das war meine beste Freundin an meinem Handy. Ich sterbe gerade.'], 4, 'Ich bring sie um. Was hat sie ihm geschrieben?!', { stim: 'peinlich berührt' }) }
  }
  if (v + gain(dv) < 8 && dv < 0) return out(['Du, das passt nicht. Alles Gute dir.'], dv, 'Ich will hier raus.', { st: d > 4 ? 'ghost' : 'korb', fazit: 'Es kam einfach nichts, was mich interessiert hat.' });
  // Kühl oder knappe Typen: nur ein Teil; sonst beides
  const one = g.id === 'nele' || g.id === 'freya' || g.id === 'noor';
  return out(!extra ? [msg] : two && !one ? [msg, extra] : ph === 0 || one ? [extra.endsWith('?') || b.hint === 1 && extra ? extra : msg] : [msg.replace(/([^.!?])$/, '$1.') + ' ' + extra], dv, th);
}
