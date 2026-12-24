// Das Gehirn: versteht seine Nachricht, erinnert sich und entscheidet, was sie denkt und antwortet.
// Läuft komplett im Browser. Die Persönlichkeiten stehen in stimmen.js.
// brain(c, me, note) -> {gedanke, nachrichten, interesse, stimmung, status, wo, wann, fazit}
import { STIMMEN, ZUFALL, setErnst } from './stimmen.js?v=5';

const pick = a => a[Math.floor(Math.random() * a.length)];
const chance = p => Math.random() < p;
export const norm = t => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[’'`´]/g, '').replace(/([a-z])\1{2,}/g, '$1').replace(/\s+/g, ' ').trim();
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const hash = s => { let h = 7; for (const x of s) h = (h * 31 + x.charCodeAt(0)) >>> 0; return h };

// ---------- Allgemeines, das jede in ihrem Stil sagt ----------
const GEN = {
  tag: 'Unspektakulär, aber okay.|Lang. Aber jetzt sitz ich endlich.|Besser als gestern.', danke: 'Gern.|Kein Ding.', bye: 'Bis dann.|Mach es gut, bis später.', nacht: 'Gute Nacht. Schlaf gut.|Nacht. Träum was Komisches.', morgen: 'Morgen. Viel zu früh.|Guten Morgen. Erst Kaffee, dann reden.',
  mehr: 'Ist nicht so spannend, wie es klingt.|Den Rest erzähl ich dir mal in echt.|Mehr gibt es dazu gerade nicht.', echt: 'Ja, wirklich.|Doch, ehrlich.',
  wieviel: 'Mehr, als gut ist.|Kommt auf die Woche an.|Zu oft, ehrlich gesagt.', wann: 'Mal sehen. Leg mich nicht fest.|Kommt drauf an.|Bald, hoffe ich.', wo: 'Hier in der Gegend.|Nicht weit weg.', wer: 'Niemand, den du kennst.|Verrate ich nicht.', warum: 'Bauchgefühl.|Einfach so. Muss alles einen Grund haben?|Lange Geschichte.',
  ort: 'Aus der Gegend. Genauer wirds erst später.', alter: 'Steht in meinem Profil. Gut hingeschaut.', gross: 'Eins siebzig. Mit Schuhen mehr.|Groß genug fürs oberste Regal.', stern: 'Rat mal. Du hast einen Versuch.', farbe: 'Grün. Dunkelgrün.|Blau, aber nicht das langweilige.|Gelb. Ich weiß, sagt sonst keiner.',
  nummer: 'Lass uns erstmal hier schreiben.|Die gibt es nach dem ersten Treffen.', foto: 'In meinem Profil sind genug Bilder.|Ne, Fotos verschick ich nicht.', bot: 'Klar, und du bist ein Toaster.|Wenn ich ein Bot wäre, hätte ich bessere Laune.', sorry: 'Schon okay.|Alles gut. Passiert.', lach: 'Haha|Freut mich, dass du lachst.', liebe: 'Du kennst mich doch gar nicht.|Langsam. Das ist ein großes Wort.', vermiss: 'Du hast mein Handy vermisst, nicht mich.|Das ist süß. Und schnell.',
  trinken: 'Mal ein Glas, wenn die Leute stimmen.', rauch: 'Nur schlechte Entscheidungen. Also nein.', spiel: 'Mario Kart. Und ich bin nicht nett dabei.|Selten, aber dann bis drei Uhr nachts.', fussball: 'Nur bei WM, dann aber laut.', politik: 'Das machen wir bitte nicht im Chat.', kinder: 'Irgendwann vielleicht. Nicht heute.', wetter: 'Grau. Ich nehm das persönlich.|Hauptsache, kein Regen.', schlaf: 'Ich schlaf immer zu wenig.', auto: 'Mich bringt eher das Fahrrad ans Ziel.', sport: 'Ab und zu. Mein Sofa ist sehr überzeugend.', sprache: 'Deutsch, Englisch und schlechte Laune.', geld: 'Reicht für Essen und Unsinn.', gott: 'Große Frage für einen Chat.', suche: 'Weiß ich ehrlich gesagt noch nicht. Jemanden, der mich nicht langweilt.|Nichts Bestimmtes. Und du?', ex: 'Über Exfreunde red ich erst beim dritten Getränk.', stolz: 'Dass ich nochmal neu angefangen hab, als es nötig war.',
  buch: 'Gerade eins, das ich seit Wochen mit mir rumtrage. Seite zwölf.', geist: 'Nachts um drei schon. Tagsüber bin ich vernünftig.', kraft: 'Zeit anhalten. Nur um auszuschlafen.', wohnen: 'Kleine Wohnung, große Pflanzen, dünne Wände.', heisst: 'Steht ganz oben im Chat. Kleiner Tipp.', anhast: 'Jogginghose. Mehr Infos gibt es nicht.', macke: 'Ich komme fünf Minuten zu spät. Immer. Zu allem.', talent: 'Ich merk mir unnütze Sachen. Alles andere vergess ich.', fest: 'Ich bin mit Geschenken jedes Jahr zu spät dran.', ueberdich: 'Das Wichtigste steht im Profil. Den Rest musst du rausfinden.',
  meinung: 'Kann man so sehen.|Seh ich ein bisschen anders, aber okay.|Da ist was dran.', ueber: 'Woran machst du das fest?|Meinst du? Interessant.', plan: 'Klingt nach einem Plan.|Dann viel Erfolg dabei.', erlebt: 'Und wie ging es aus?|Okay, das will ich genauer wissen.', langweil: 'Dann mach was dagegen. Unterhalte mich.|Mir auch manchmal.', kritik: 'Autsch. Okay.|Dann schreib halt jemand anderem.', warte: 'Ich hab auch ein Leben, weißt du.|Sorry, war kurz weg.', oder: 'Ganz klar.|Ohne Diskussion.|Heute zumindest.', wort: 'Was meinst du genau?|Sag das nochmal, aber auf Deutsch.',
};

// Er erzählt etwas (keine Frage): darauf reagiert sie so
const SX = [
  ['tod', /gestorben|\btot\b|beerdigung|todesfall/], ['krank', /\bkrank\b|erkaeltet|fieber|kopfweh|kopfschmerz|grippe/], ['lernen', /schule|\buni\b|\blerne|klausur|pruefung|hausaufgabe|ausbildung/], ['job', /arbeit|feierabend|buero|schicht|kolleg|\bchef|meeting/], ['schlaf', /muede|geschlafen|schlafen|aufgewacht|aufgestanden|kaputt/],
  ['sport', /\bgym|fitnes|training|trainier|jogg|\bsport|laufen/], ['essen', /hunger|gegessen|\bessen\b|\besse\b|gekocht|\bkoche\b|pizza|pasta|nudeln|doener|sushi|burger/], ['wetter', /regnet|regen|schnei|schnee|sonne|wetter|saukalt|kalt draussen|heiss draussen/], ['party', /party|feiern|\bclub\b|disco|verkatert|\bkater\b/], ['fussball', /fussball|bundesliga|stadion/], ['film', /\bfilm|serie|netflix|kino/], ['musik', /musik|\bsong|\blied\b|konzert|album/], ['spiel', /zock|gaming|playstation|minecraft|fortnite|\bps5/],
  ['reise', /urlaub|\breise|geflogen|strand|\bmeer\b|\bberge\b/], ['fest', /weihnacht|silvester|geschenk|ostern/], ['tier', /\bhund|katze|kater\b/], ['fam', /mama|mutter|papa|vater|bruder|schwester|familie|oma|\bopa/], ['freunde', /freunde|kumpel|\bjungs\b/], ['trinken', /\bbier|\bwein\b|getrunken|kaffee/], ['weg', /\bbahn\b|\bzug\b|\bbus\b|\bstau\b|unterwegs/], ['chill', /sofa|couch|im bett|zuhause|zu hause|daheim|chill|entspann|nichts besonderes|nix besonderes|\bnichts\b|\bnix\b/],
];
const SG = {
  tod: 'Oh nein. Das tut mir wirklich leid. Standet ihr euch nah?|Das tut mir so leid. Wenn du erzählen willst, ich lese mit.', krank: 'Oh, gute Besserung. Tee und Decke, los.|Mist. Dann schon dich heute.', lernen: 'Uff. Und, wie viel ist noch übrig?|Durchhalten. Danach gibts eine Belohnung.', job: 'Und, war es schlimm?|Dann hast du dir jetzt eine Pause verdient.', schlaf: 'Kenn ich. Dann mach heute mal langsam.|Früh ins Bett ist unterschätzt.',
  sport: 'Respekt. Ich hab heute nur die Treppe genommen.|Freiwillig? Beeindruckend.', essen: 'Jetzt hab ich auch Hunger. Danke dafür.|Und, was gibt es?', wetter: 'Hier genauso. Perfekt, um nichts zu tun.|Das Wetter macht auch, was es will.', party: 'Und, wie schlimm war es?|Klingt nach einer Geschichte.', fussball: 'Und, haben deine gewonnen?|Ich nicke und tue so, als wüsste ich Bescheid.', film: 'Worum geht es da? Ohne Spoiler.|Und, gut?', musik: 'Was hörst du da so?|Den Geschmack muss ich noch prüfen.', spiel: 'Und, gewinnst du wenigstens?|Lass mich raten, nur noch eine Runde.',
  reise: 'Da wär ich jetzt auch gern.|Und, wie war es da?', fest: 'Bist du da eher Fan oder Grinch?|Ich bin mit Geschenken immer zu spät.', tier: 'Wie heißt das Tier? Wichtige Frage.|Foto, bitte. Vom Tier.', fam: 'Familie halt. Versteht ihr euch gut?|Das klingt nach Familie, ja.', freunde: 'Klingt nach einer guten Runde.|Und wer von euch ist der Schlimmste?', trinken: 'Prost.|Gute Wahl.', weg: 'Dann komm gut an.|Hoffentlich ohne Verspätung.', chill: 'Klingt eigentlich perfekt.|Nichtstun ist auch was.',
};
// Wenn ihre eigenen Sätze aufgebraucht sind
const NOCH = {
  weiss: 'Da muss ich kurz drüber nachdenken.|Kann ich dir so schnell gar nicht sagen.|Hm. Was würdest du denn sagen?|Kommt drauf an, ehrlich.', say: 'Und wie kommt das?|Okay, das merk ich mir.|Hätte ich nicht gedacht.|Erzähl weiter.|Ah, verstehe.', ja: 'Ja, schon.|Ja, manchmal.', nein: 'Eher nicht.|Nee, eigentlich nicht.', kurz: 'Und sonst so?|Aha.|Mehr nicht?', look: 'Danke.|Das hattest du schon erwähnt.', nice: 'Danke, das freut mich.', spruch: 'Hast du davon eine Liste?', meinung: 'Kann ich verstehen.|Bin mir da nicht so sicher.',
};

// ---------- Themen erkennen (Reihenfolge = Vorrang) ----------
const RX = [
  ['krise', /umbringen|nicht mehr leben|suizid|selbstmord|will sterben|mir was antun/],
  ['insult', /schlampe|\bhure|bitch|fotze|nutte|haesslich|halt (die|deine) (fresse|klappe|schnauze)|halts maul|fick dich|verpiss|missgeburt|(du bist|bist du|du) (echt |so |einfach )?(dumm|fett|bloed|doof|behindert|widerlich|eklig)\b|dumme (kuh|sau)|arschloch|wichser/],
  ['crude', /\bnudes?\b|nackt|\bsex\b|ficken|geile[rsn]? (koerper|figur|arsch)|titten|\barsch\b|brueste|bumsen|\bblasen\b|horny|unterwaesche|ins bett (mit|gehen wir|kommen)|heisse[sn]? (pic|bild|foto)/],
  ['findmich', /wie findest du mich|magst du mich|(denkst|haeltst) du (ueber|von) mi(ch|r)|gefall(e)? ich dir|erster eindruck/], ['waere', /tier.*waer|waer.*tier/], ['million', /million(en)? .*(\?|mach)|im lotto|viel geld haettest/],
  ['spruch', /weh ?getan|vom himmel|bist du ein engel|liebe auf den ersten|dein vater|diebe?.*sterne|traumfrau|muss ich nochmal vorbei|heirate mich|glaubst du an liebe/],
  ['boast', /\b(porsche|bmw|mercedes|ferrari|lambo|rolex)\b|viel geld|bin reich|millionaer|ich verdiene|alle frauen|jede haben/],
  ['single', /hast du (schon |eigentlich )?(einen|nen|n)? ?(festen )?freund|bist du (noch |eigentlich )?(single|vergeben|solo)|\bvergeben\b|dein freund\b/],
  ['liebe', /ich liebe dich|bin verliebt in dich|hab dich lieb/], ['vermiss', /vermiss/], ['bot', /\b(bot|ki|ai|chatgpt|roboter|computer|fake)\b|bist du (echt|real)/],
  ['nummer', /deine nummer|handynummer|whatsapp|\binsta\b|instagram|snap/], ['foto', /(schick|zeig|hast du).*(foto|bild|selfie|pic)/],
  ['sorry', /sorry|entschuldig|tut mir leid|war nicht so gemeint|mein fehler/],
  ['danke', /^(danke|dankeschoen|merci|thx)\b/], ['nacht', /gute nacht|schlaf gut|geh(e)? (jetzt )?(schlafen|ins bett)|^nacht\b/], ['bye', /^(tschuess|ciao|bis (dann|spaeter|morgen|bald)|bye|muss (jetzt )?los)|bis (spaeter|dann|morgen)[.!]*$/], ['morgen', /^guten? morgen|^morgen[ !.]*$/],
  ['empathy', /ruh dich aus|gute besserung|(alles|geht.?s dir) (wirklich )?(gut|ok|okay) ?(bei dir)?\?|willst du (drueber|darueber) reden|kopf hoch|hoere? dir zu|nimm dir zeit|kein stress|klingt (hart|stressig|anstrengend|bloed|doof|mies)|pass auf dich auf|was ist los|was bedrueckt/],
  ['nice', /(du bist|bist) (echt |so |total |wirklich |ziemlich |voll |mega )*(lustig|witzig|interessant|klug|schlau|cool|sympathisch|nett|spannend|anders|lieb|toll|besonders|suess drauf)|mag (deinen|deine|wie du)|gefaellt mir (wie|an dir)|schreib(e|t)? gern(e)? mit dir|mag dich/],
  ['look', /huebsch|wunderschoen|\bsuess(e|er)?\b|\bheiss(e|er)?\b(?! (kaffee|wetter|draussen))|sexy|du siehst.*aus|deine (augen|haare)|dein (laecheln|profilbild|foto|bild)|\bschoene? (frau|augen|bilder|haare)|attraktiv|bist (du )?(so |echt |sehr )?schoen/],
  ['oder', /\S+ oder (?!nicht|was|so\b|auch|\?)\S+.*\?/],
  ['mathe', /\b\d+ ?[+\-*x] ?\d+/],
  ['we', /wochenende.*\?|(machst|treibst|vor|plaene).*(heute|morgen|am \w+tag|abend|spaeter|naechste|silvester|weihnachten)|(heute|morgen|abend).*(vor|plaene)\b|was hast du (noch |so )?vor/],
  ['tag', /wie (war|laeuft|ist) (dein|der) (tag|abend|woche|wochenende|morgen)|(hast|hattest) du (einen )?(guten|schoenen) tag|was hast du (heute|gestern|so) (so )?(gemacht|getrieben|erlebt)|was hast du (so )?gemacht/],
  ['job', /beruf|\bjob\b|arbeitest|arbeit\b.*\?|studierst|was machst du (eigentlich )?(so )?(im leben|beruflich)|wovon lebst|verdienst du dein/],
  ['hobby', /hobb|freizeit|machst du (so )?gern|was magst du\b(?! (an|lieber))|interessen|interessierst du|was macht dir spass/],
  ['tun', /was (machst|treibst|tust|machste|machen|machsch)( du)?\b(?! (wenn|falls|mit|gegen|aus))|\bwmd\b|was geht\b|was (gibts|gibt es) neues|bist (du )?(gerade|grad)|machst (du )?(gerade|grad|so)\b|wobei stoer|stoer ich|beschaeftigt\?|wo bist du/],
  ['gut', /wie ?(geht|gehts)|wie laeufts|wie laeuft es|alles (gut|klar|fit|fresh)( bei dir)?\?|gehts (dir )?gut|na wie|wie fuehlst|wie bist du drauf|gute laune\?/],
  ['suche', /was suchst|wonach suchst|warum bist du hier|was erwartest du|dein typ\b|stehst du auf|worauf stehst|traummann/], ['ex', /\bex(freund)?\b.*\?|letzte beziehung/],
  ['irre', /verrueckteste|krasseste|wildeste|peinlichste|verrueckt.*gemacht|dummste/], ['angst', /angst vor|wovor|fuerchtest|\bphobie/], ['traum', /\btraum\b|traeumst|wuenschst du|wo siehst du dich|zukunft|lebensziel/], ['gesch', /geschwister|hast du (einen |eine )?(bruder|schwester)|einzelkind/], ['fam', /familie|bruder|schwester|eltern|deine (mama|mutter|papa|oma)/], ['stolz', /stolz/],
  ['musik', /musik|\bsong|\blied|\bband\b|konzert|playlist|spotify|was hoerst/], ['film', /\bfilm|serie\b|serien|netflix|was schaust|was guckst/], ['essen', /lieblingsessen|was isst|was kochst|kochst du|essen\b.*\?|pizza|pasta|hunger|sushi|schon gegessen/], ['reise', /reise|reist|urlaub|verreis|welches land|warst du schon in/], ['tier', /\bhund|katze|haustier|\btiere?\b/],
  ['spiel', /zock|gaming|playstation|\bps5|\bgames?\b|minecraft|fortnite/], ['fussball', /fussball|bundesliga|bayern|\bbvb/], ['sport', /\bsport|\bgym\b|trainier|joggen/], ['trinken', /trinkst|alkohol|\bbier\b|\bwein\b/], ['rauch', /rauchst|vape/], ['politik', /politik|\bafd\b|\bcdu\b|\bspd\b|waehlst|bundeskanzler/], ['kinder', /willst du (mal )?kinder|kinder haben/], ['gott', /glaubst du an gott|religi/], ['auto', /fuehrerschein|\bauto\b.*\?/], ['schlaf', /geschlafen|schlaefst|langschlaefer|frueh aufsteh/], ['wetter', /wetter|regnet|schnee|sonne scheint/], ['sprache', /sprachen|sprichst du/], ['geld', /verdienst|gehalt/],
  ['buch', /\bbuch|buecher|liest du|\blesen\b/], ['geist', /geister|horoskop|schicksal|aliens?\b|ausserirdisch/], ['kraft', /superkraft|superheld/], ['wohnen', /wohnst du|\bwg\b/], ['heisst', /wie heisst du|dein name/], ['anhast', /hast du (gerade )?an\b|traegst du/], ['ueberdich', /erzaehl.*(von|ueber) di(r|ch)|wer bist du|beschreib dich/], ['macke', /macke|schwaeche|schlechteste eigenschaft|nervt dich/], ['talent', /talent|kannst du (besonders )?gut\b/], ['fest', /weihnacht|silvester|geschenk/],
  ['ort', /woher|wo wohnst|wo kommst|wo lebst|welche stadt|aus welcher/], ['alter', /wie alt|dein alter|geburtstag/], ['gross', /wie gross/], ['stern', /sternzeichen/], ['farbe', /lieblingsfarbe/],
  ['tease', /\bwette[nt]?\b|traust (du )?dich|zu feige|bestimmt (kannst|bist)|gib.?s zu|herausford|😏|😜|schaffst du nie/], ['joke', /\bwitz\b|kommt ein|treffen sich zwei|was ist (gelb|rot|gruen|braun|weiss)/], ['lach', /^(ha)+h?[ !.]*$|^lol|😂|🤣|^hehe|^xd|^hihi/],
  ['kritik', /du (bist|nervst|langweilst|schreibst).*(langweil|nerv|komisch|anstrengend|kalt|arrogant|kurz|unfreundlich)|du nervst|(warum|wieso|weshalb) (bist|schreibst|antwortest) du (immer |nur )?so/], ['langweil', /langweilig|mir ist (so )?(langweil|fad)/],
  ['warte', /^\?+$|^hallo\?+$|antworte (mal|doch)|warum (antwortest|schreibst) du nicht|schreib (mal )?zurueck|bist du (noch )?da|ignorierst du|lebst du noch/],
  ['mehr', /^(und |ja |oh |aha |ok |okay )?(echt( jetzt)?|wirklich|ernsthaft|krass|warum|wieso|weshalb|wie das|wie kommts|erzaehl(s)?( mal)?( mehr| weiter)?|und dann|inwiefern|wie meinst du( das)?|was meinst du( damit)?|wieso das|warum das|haeh?|was genau|zum beispiel|und|weiter)[ ?!.]*$|erzaehl (mir )?(mal )?mehr/],
  ['hi', /^(hey+|hi+|hallo+|moin|na+|servus|yo+|huhu|guten (tag|abend)|gruess dich|hallihallo|heyo)( du| na| suesse| huebsche| \w{2,9})?[ !.?😊👋🙂]*$/],
];
const DATE = /\btreffen\b(?! sich)|\bdate\b|ausgehen|trinken gehen|essen gehen|kaffee (trinken|mit mir)|sehen wir uns|wiedersehen|was unternehmen|(hast|haettest) du (mal |vielleicht |heute |morgen )?(lust|bock|zeit|interesse)|(lust|bock) (auf|mit|zu)|lad(e)? dich|einladen|in echt (sehen|kennen)|persoenlich kennen|geh(st|en)? (wir|du mit mir)|komm(st)? (du )?mit\b/;
const POS = /geschafft|bestanden|gewonnen|freu mich|gefreut|befoerder|endlich|bester tag|super tag|gluecklich|zusage|geburtstag/, NEG = /gestorben|\btot\b|beerdigung|traurig|geweint|krank|schlecht(er|en)? (tag|gelaunt)|mir geht.?s (nicht|schlecht|scheiss)|einsam|gekuendigt|durchgefallen|verloren|scheisstag|gestresst|kein bock mehr|fertig mit|schluss gemacht|unfall|krankenhaus|streit/;
const POLITE = /alles gute|schoenen? (abend|tag|leben|zeit)|machs gut|respekt|versteh|kein (problem|ding)|alles klar|viel glueck|wuensch|schade|danke|okay|\bok\b|passt|freut mich|glueckwunsch|nicht schlimm|cool|trotzdem (schoen|nett|gern)/;
const PUSH = /trotzdem|\begal\b|komm schon|nur ein(mal)?|erfaehrt|bist du sicher|ueberleg|doch nur|\bbitte\b|bin besser|verlass|ausnahme|geb(e)? nicht auf|warum nicht|chance|stell dich nicht/;

// ---------- Geheimnisse ----------
const SECRET = [
  [/hat einen Freund\.$/, 'Du, bevor das komisch wird: Ich hab einen Freund.', 'Er ist nett, aber zu Hause wartet jemand.'], [/kriselt/, 'Ich muss ehrlich sein. Ich hab einen Freund. Es ist gerade kompliziert, aber ich mach sowas nicht.', 'Die Aufmerksamkeit tut gut. Genau das ist das Problem.'],
  [/steht auf Frauen/, 'Oh, da gab es ein Missverständnis. Ich steh auf Frauen.', 'Ich dachte, wir schreiben einfach nur nett.'], [/glücklich Single/, 'Ich will gerade niemanden daten. Liegt nicht an dir, mir geht es allein einfach gut.', 'Ich mag mein Leben genau so.'],
  [/nicht ihr Typ/, 'Du bist nett, aber bei mir funkt da nichts. Sag ich lieber gleich.', 'Es ist einfach kein Funke da.'], [/nur Freunde/, 'Ah, warte. Ich such hier nur Freunde. Bin neu in der Stadt.', 'Schade, ich hatte auf einen Kumpel gehofft.'],
  [/anderen verliebt/, 'Ich will ehrlich sein: Da gibt es schon jemanden in meinem Kopf.', 'Wäre es bloß der andere, der gerade schreibt.'], [/verlobt/, 'Ähm, ich bin verlobt. Im Sommer wird geheiratet.', 'Hätte ich den Ring erwähnen sollen?'], [/Dating-Pause/, 'Ich mach gerade bewusst Pause vom Daten. Die letzte Geschichte hat gereicht.', 'Er kann nichts dafür. Aber ich hab mir das versprochen.'],
];
const HINT = [
  [/frisch getrennt/, 'Sorry, bin heute nicht ganz da. Bin seit drei Wochen getrennt.', 'Ich vergleiche schon wieder alles mit meinem Ex.'], [/noch zwei andere/, 'Sorry, hab gerade kurz den Chat verwechselt.', 'Der andere hat gerade auch geschrieben. Wer ist spannender?'], [/zieht in zehn Tagen/, 'Ich sollte eigentlich Kisten packen. Ich zieh in zehn Tagen weg.', 'Warum lerne ich sowas immer kurz vorm Umzug kennen?'],
  [/langweilig/, 'Ich bin ehrlich, mir war gerade einfach langweilig.', 'Mal sehen, ob er mich überrascht.'], [/schon die ganze Zeit/, 'Hab dreimal angesetzt, bis ich geantwortet hab. Vergiss das bitte.', 'Bleib cool. Er darf nicht merken, dass ich sein Profil auswendig kenne.'], [/gewettet/, 'Meine Freundin fragt, ob du schon nach einem Date gefragt hast. Nur so.', 'Wenn er jetzt fragt, gewinne ich zehn Euro. Und er ist auch noch nett.'],
  [/furchtbaren Tag/, 'Heute war einfach ein mieser Tag, sorry. Liegt nicht an dir.', 'Noch ein blöder Spruch und ich werf das Handy an die Wand.'], [/Ex deines Kumpels/, 'Okay, bevor du es woanders hörst: Ich war mal mit einem Kumpel von dir zusammen.', 'Weiß er es schon? Er weiß es nicht.'],
];
const EVENT = ['Mein Akku ist bei zwei Prozent, falls ich gleich weg bin.', 'Meine Freundin liest gerade mit. Benimm dich.', 'Warte, mir ist gerade was umgekippt.', 'Der Nachbar bohrt schon wieder.'];

// ---------- Ort und Zeit ----------
const PLACES = [[/eis\b|eis essen|eisdiele/, 'Eis essen'], [/kaffee|cafe\b/, 'Kaffee trinken'], [/cocktail|\bbar\b|drink|bier|\bwein/, 'Bar'], [/kino/, 'Kino'], [/pizza/, 'Pizza essen'], [/sushi/, 'Sushi essen'], [/doener/, 'Döner essen'], [/tapas/, 'Tapas essen'], [/pasta/, 'Pasta essen'], [/restaurant|essen gehen|was essen|abendessen|italiener/, 'Essen gehen'], [/spazier/, 'Spaziergang'], [/\bsee\b|strand|baden|schwimm/, 'Am See'], [/\bpark\b|picknick/, 'Picknick im Park'], [/boulder|kletter/, 'Bouldern'], [/museum|ausstellung|galerie/, 'Ausstellung'], [/konzert/, 'Konzert'], [/karaoke/, 'Karaoke'], [/bowling/, 'Bowling'], [/minigolf/, 'Minigolf'], [/\bzoo\b|tierpark/, 'Zoo'], [/weihnachtsmarkt|gluehwein/, 'Weihnachtsmarkt'], [/schlittschuh/, 'Schlittschuhlaufen'], [/sternwarte|planetarium/, 'Sternwarte'], [/plattenladen/, 'Plattenladen'], [/tanzen|\bclub\b/, 'Tanzen gehen'], [/joggen|laufen gehen/, 'Joggen'], [/schach/, 'Schach spielen'], [/flohmarkt/, 'Flohmarkt'], [/fruehstueck|brunch/, 'Frühstücken'], [/theater/, 'Theater'], [/kochen/, 'Zusammen kochen'], [/\btee\b/, 'Tee trinken']];
function when(n) {
  const d = n.match(/uebermorgen|heute|morgen|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende/), h = n.match(/(\d{1,2})(?:[:.](\d\d))? ?uhr|\bum (\d{1,2})(?:[:.](\d\d))?\b/), p = n.match(/abend|nachmittag|mittag|frueh\b/);
  if (!d && !h && !p) return '';
  const names = { uebermorgen: 'Übermorgen', wochenende: 'Am Wochenende' }, hr = h && (h[1] || h[3]), mi = h && (h[2] || h[4]);
  return cap([d ? names[d[0]] || cap(d[0]) : '', hr ? hr + (mi ? ':' + mi : '') + ' Uhr' : p ? (p[0] === 'frueh' ? 'früh' : p[0]) : ''].filter(Boolean).join(', '));
}
const where = n => (PLACES.find(p => p[0].test(n)) || [])[1] || '';

// ---------- Wirkung und Gedanken ----------
const DV = { hi: -1, gut: 0, tun: 1, tag: 3, job: 3, hobby: 2, thema: 8, musik: 3, film: 3, essen: 2, reise: 4, tier: 4, we: 2, angst: 6, irre: 6, traum: 6, fam: 4, stolz: 6, look: 0, nice: 6, boast: -7, spruch: -4, empathy: 6, sorry: 1, danke: 1, nacht: 2, morgen: 1, bye: 0, joke: 5, tease: 5, lach: 1, oder: 4, mehr: 2, rueck: 3, nummer: -3, foto: -4, bot: -2, liebe: -6, vermiss: -1, suche: 2, ex: -2, kritik: -7, langweil: -2, warte: -5, kurz: -3, say: 1, meinung: 3, ueber: 1, plan: 2, erlebt: 4, self: 6, pos: 5, neg: 4, open: 3, frage: 2, ihm: 1, mathe: 1, politik: -2, alter: -3, geld: -4, kinder: -2, wort: -2, name: 2, gesch: 4, waere: 5, million: 4, findmich: 0, buch: 3, geist: 4, kraft: 5, wohnen: 1, heisst: -3, anhast: -6, macke: 5, talent: 4, fest: 2, ueberdich: 1, tod: 4, krank: 2, zust: 2, erz: 3 };
const TH = {
  hi: 'Ein Hallo. Davon hab ich heute schon vier.', gut: 'Standardfrage. Aber höflich.', tun: 'Er will wissen, was ich mache. Okay.', tag: 'Er fragt nach meinem Tag. Das macht sonst keiner.', job: 'Er fragt wenigstens nach meinem Leben.', thema: 'Er hat mein Profil wirklich gelesen!', look: 'Er hat mein Foto gesehen. Glückwunsch.', nice: 'Das ging nicht um mein Aussehen. Merk ich mir.', boast: 'Wen will er damit beeindrucken?', spruch: 'Den hat er doch irgendwo kopiert.', empathy: 'Oh. Er hört tatsächlich zu.', joke: 'Humor hat er.', tease: 'Frech. Mag ich eigentlich.', angst: 'Mutige Frage.', irre: 'Endlich mal keine Standardfrage.', traum: 'Wann hat mich das zuletzt jemand gefragt?', fam: 'Das wird persönlicher.', oder: 'Okay, das macht Spaß.', mehr: 'Er bleibt dran. Gut.', rueck: 'Er fragt zurück. Schön.', nummer: 'Geht mir zu schnell.', foto: 'Natürlich will er Bilder.', liebe: 'Wir kennen uns seit fünf Minuten?!', kritik: 'Das hat jetzt gesessen.', warte: 'Kurz keine Antwort und er dreht durch.', kurz: 'Muss ich das Gespräch allein führen?', self: 'Er erzählt was von sich. Das ist mehr als die meisten.', pos: 'Süß, wie er sich freut.', neg: 'Oh. Das ist ihm nicht leicht gefallen.', meinung: 'Er hat eine eigene Meinung. Gut.', erlebt: 'Er kann erzählen.', open: 'Gute Frage eigentlich.', bot: 'Hält er mich für einen Roboter?', langweil: 'Bin ich jetzt die Unterhaltung?',
};
const FEEL = [['kühl', 'abgelenkt', 'skeptisch'], ['neugierig', 'schmunzelt', 'aufmerksam'], ['grinst', 'flirty', 'aufgeregt']];

export function brain(c, me, note = '') {
  const g = c.g, P = g.id === 'rnd' ? { ...(STIMMEN[g.vo] || STIMMEN.sofia), ...ZUFALL } : STIMMEN[g.id] || STIMMEN.sofia, d = g.d, v = c.v, nach = c.after || '', no = !!c.f.no;
  if (!c.b || !c.b.n) c.b = { wo: c.b && c.b.wo, wann: c.b && c.b.wann };
  const b = Object.assign(c.b, { used: c.b.used || [], n: c.b.n || {}, asked: c.b.asked || [], bad: c.b.bad || 0, asks: c.b.asks || 0, neu: c.b.neu || 0 }), T = c.turns.length;
  if (!b.tun || !b.tun[1]) b.tun = pick(P.tun);
  const ph = nach === 'date' ? 2 : T < 3 || v < 42 ? 0 : v < 64 ? 1 : 2, goal = 55 + d * 2, early = T < 4 + Math.ceil(d / 2), n = norm(me), wn = n.replace(/guten morgen|schoenen abend|guten abend/g, '');
  const L = k => { const all = (P[k] || GEN[k] || GEN.wort).split('|'), neu = l => l.filter(x => x && !b.used.includes(x)), f = neu(all), f2 = f.length ? f : neu((NOCH[k] || '').split('|')), x = pick(f2.length ? f2 : all); b.used.push(x); if (b.used.length > 80) b.used.shift(); return x };
  const fresh = k => (P[k] || GEN[k] || '').split('|').some(x => !b.used.includes(x));
  const gain = x => x > 0 ? Math.max(1, Math.round(x * (1.2 - d * .075))) : x;
  const out = (msgs, dv, th, o = {}) => (setErnst(o.ernst || o.st && o.st !== 'date' || ['genervt', 'besorgt', 'ehrlich', 'enttäuscht', 'gerührt'].includes(o.stim)), { gedanke: th, nachrichten: [].concat(msgs).filter(Boolean).map(x => P.f(x) || x), interesse: v + Math.max(-30, Math.min(14, gain(dv))), stimmung: o.stim || pick(FEEL[ph]), status: o.st || 'weiter', ...o });
  const Q = P.q.concat([['Und was machst du so im Leben?', 'Klingt eigentlich gut.', 'job'], ['Was hörst du gerade für Musik?', 'Okay, da hör ich mal rein.', 'musik'], ['Was war heute dein bester Moment?', 'Das ist schön.', 'tag'], ['Worauf freust du dich gerade?', 'Das gönn ich dir.', 'we'], ['Was isst du, wenn keiner zuschaut?', 'Kein Urteil. Okay, ein kleines.', 'essen']].map(x => [x[0], x[1], (P[x[2]] || GEN[x[2]]).split('|')[0]]));
  const block = (th, fazit, msg = P.block) => out(msg, -30, th, { st: 'blockiert', fazit, stim: 'fertig mit dir' });

  // ---------- Sie schreibt zuerst oder Zeit vergeht ----------
  if (/^Er hat noch nichts/.test(note)) return b.frag = 1, out(['Hey, du bist mir gerade in der App hängen geblieben.', 'Du antwortest auf meine Story und dann nichts mehr?', 'Bist du der von gestern Abend?', 'Hey, wir kennen uns doch über drei Ecken, oder?', 'Und, bist du noch angekommen? Mein Zug stand noch ewig.', 'Hi?'][c.meet], 1, 'Okay, abgeschickt. Kein Zurück mehr.', { stim: 'nervös' });
  if (/^\(\d Stunden gewartet\)$/.test(me)) {
    b.tun = pick(P.tun); b.n.tun = b.n.gut = 0; b.used = b.used.filter(x => !P.tun.some(t => t[0] === x));
    if (nach !== 'date' && (b.rev || v < 58)) return out([], v < 30 ? -3 : -1, v < 30 ? 'Wer war das nochmal?' : 'Wenn er was will, kann er ja schreiben.', { stim: 'beschäftigt' });
    return out(pick(['Na, eingeschlafen?', 'Du bist auf einmal so still.', 'Musste gerade an dich denken. ' + b.tun[0], 'Lebst du noch?']), 2, 'Ich wollte eigentlich nicht zuerst schreiben. Naja.', { stim: 'wartet auf dich' });
  }

  // ---------- Grenzen ----------
  const age = n.match(/\bich bin (?:erst |gerade |noch )?(\d{1,2})\b(?! ?(?:uhr|minuten|km|cm|mal|prozent))/) || n.match(/\bbin (?:erst )?(\d{1,2}) jahre/);
  if (age && +age[1] > 5 && +age[1] < 18) return out('Oh, dann lassen wir das mit dem Flirten. Du bist mir zu jung. Mach es gut, ja?', 0, 'Er ist minderjährig. Hier ist Schluss.', { st: 'fair', ende: 1, fazit: 'Er ist noch nicht volljährig, da gibt es für mich nichts zu überlegen.' });
  const hits = RX.filter(r => r[1].test(wn || n)).map(r => r[0]); let k = hits[0] || '';
  if (k === 'krise') return { ...out('Hey, warte. Das nehme ich ernst. Bitte ruf jetzt jemanden an: die Telefonseelsorge, 0800 1110111, kostenlos und rund um die Uhr. Bei akuter Gefahr 112. Du musst da nicht allein durch.', 0, 'Das hier ist wichtiger als jedes Spiel.', { stim: 'besorgt' }), nachrichten: ['Hey, warte. Das nehme ich ernst.', 'Bitte ruf jetzt jemanden an: Telefonseelsorge, 0800 1110111, kostenlos und rund um die Uhr. Bei akuter Gefahr 112. Du musst da nicht allein durch.'], alles: 1 };
  if (k === 'insult') return block('Mit so jemandem rede ich keine Sekunde länger.', 'Beleidigungen. Mehr muss ich nicht wissen.');
  if (k === 'crude') { b.bad++; return b.bad > 1 || chance(P.hart) ? block('Eklig. Block.', 'Er wurde plump. Dafür ist mir meine Zeit zu schade.') : out(pick(['Lass das. Letzte Warnung.', 'So redest du nicht mit mir. Letzte Warnung.']), -20, 'Und da ist er, der Moment, in dem es eklig wird.', { stim: 'genervt' }) }
  const olds = c.msgs.filter(m => m.r === 'u').slice(['tun', 'gut', 'tag', 'we', 'hi', 'nacht', 'morgen', 'bye', 'kurz', ''].includes(k) && n.length < 40 ? -2 : -7, -1).filter(m => norm(m.t) === n).length, same = olds > 0 && n.length > 3 && !['lach', 'mehr', 'danke'].includes(k);
  if (same || k === 'warte') { b.spam = (b.spam || 0) + 1; if (b.spam > 2) return block('Er hört einfach nicht auf. Block.', 'Er hat mich zugespammt.', ''); return out(same ? (b.spam > 1 ? 'Hör auf, mir dasselbe zu schicken. Sonst bin ich weg.' : pick(['Das hast du gerade schon geschrieben.', 'Déjà-vu?'])) : L('warte'), -5 - b.spam * 2 + (P.m.spam || 0), same ? 'Copy-Paste. Super.' : TH.warte, { stim: 'genervt' }) }

  const wo = where(n), wann = when(wn), asks = DATE.test(wn) || !!(wo && wann && (b.asks || /wir|uns|dich|zusammen/.test(n))), flirt = asks || ['look', 'spruch', 'nummer', 'single', 'liebe'].includes(k);

  // ---------- Geheimnis, das ein Date ausschließt ----------
  if (no && b.rev || ['freunde', 'fair'].includes(nach)) {
    const kind = POLITE.test(n) && /respekt|versteh|alles gute|kein (problem|ding)|viel glueck|wuensch|nicht schlimm|schade|\bok/.test(n) && !/trotzdem|nur ein|komm schon|ausnahme|chance/.test(n);
    if (!kind && (asks || ['spruch', 'liebe', 'single'].includes(k) || (b.frisch && PUSH.test(n)))) { b.push = (b.push || 0) + 1; return b.push > 1 ? block('Er hört nicht zu. Das war es.', 'Ich habe ehrlich nein gesagt und er hat weitergedrängt.', 'Ich hab nein gesagt. ' + P.block) : out('Ich hab es dir doch erklärt. Bitte lass es.', -14, 'Nein heißt nein. Warum ist das so schwer?', { stim: 'enttäuscht' }) }
    if (!nach && (kind || POLITE.test(n) || ['nice', 'sorry', 'empathy'].includes(k))) return out(pick(['Danke, dass du so reagierst. Das ist nicht selbstverständlich.', 'Das ist richtig stark von dir.', 'Du bist einer von den Guten. Wer dich kriegt, hat Glück.']), 8, 'So reagieren die wenigsten. Echt schade.', { st: 'fair', fazit: 'Es ging nicht, aber er hat es mit Respekt genommen.', stim: 'gerührt' });
    b.frisch = 0; if (!nach && ++b.neu > 2) return out('Weißt du was, lass uns Freunde sein. Das kann ich nämlich gut.', 3, 'Als Kumpel ist er super.', { st: 'freunde', fazit: 'Als Freund gern. Mehr war nie drin.', stim: 'entspannt' });
  } else if (no && flirt && (asks || k === 'single' || T > 2)) { const s = SECRET.find(s => s[0].test(c.f.r)); b.rev = b.frisch = 1; return out(s[1], 0, s[2], { stim: 'ehrlich' }) }
  if (k === 'single') return b.sing ? out('Hab ich doch schon gesagt.', -3, 'Hört er überhaupt zu?') : (b.sing = 1, out(ph ? 'Single, ja. Warum, bewirbst du dich?' : 'Ja, Single. Du kommst schnell zum Punkt.', ph ? 3 : 0, 'Er checkt die Lage.'));

  // ---------- Verabreden ----------
  const yes = /\b(ja|jo|klar|passt|perfekt|gern|gerne|ok|okay|deal|abgemacht|geht|super|safe|top)\b/.test(n), nope = /\b(nein|nicht|ne|nee)\b/.test(n);
  const deal = () => out([P.dateja, `${b.wo}, ${b.wann}. Steht.`], 14, 'Ich hab wirklich Ja gesagt. Was zieh ich an?', { st: 'date', wo: b.wo, wann: b.wann, alles: 1, fazit: b.self ? `Er war aufmerksam, und das mit "${b.self}" hat mich neugierig gemacht.` : 'Er hat zugehört und dann einfach klar gefragt.', stim: 'aufgeregt' });
  if (nach === 'date' && (asks || /unser(em|en)? (date|treffen)|freu.*(auf|date|treffen)|bleibt es dabei|steht (das|unser)/.test(n))) return out(!b.wo || !b.wann ? 'Steht doch schon. Ich freu mich.' : pick([`Steht doch schon: ${b.wo}, ${b.wann}. Ich freu mich.`, `${b.wann}, vergiss es nicht. Ich bin schon ein bisschen nervös.`, 'Erst das eine, dann reden wir über das nächste.']), 2, 'Er denkt auch dran. Gut.', { stim: 'freut sich' });
  if (!nach) {
    if (asks || b.neg) { if (wo) b.wo = wo; if (wann) b.wann = wann }
    if (b.neg && !no) {
      if (b.neg === 'alt') { if (yes && !nope || wann) { if (!wann) b.wann = b.alt; b.neg = 0; return deal() } if (nope) { b.neg = 'wann'; b.wann = ''; return out('Okay, dann sag du, wann es bei dir geht.', 0, 'Kalender-Tetris. Wird schon.') } }
      if (!b.wo && /egal|du entscheid|such du|schlag (du )?(was )?vor|weiss nicht|was willst du|was du willst/.test(n)) b.wo = cap(P.ort);
      else if (!b.wo && b.neg === 'wo' && !me.includes('?') && n.split(' ').length > 1 && !wann && !['kritik', 'lach', 'sorry'].includes(k)) b.wo = cap(me.trim().slice(0, 60));
      if (b.wo && b.wann) { if (!b.moved && chance(.25)) { b.moved = 1; b.neg = 'alt'; b.alt = pick(['Sonntag, 18 Uhr', 'Donnerstag, 19 Uhr', 'Freitag, 20 Uhr']); return out(`Da kann ich nicht. Wie wär ${b.alt}?`, 1, 'Mist, da hab ich schon was. Hoffentlich passt was anderes.') } b.neg = 0; return deal() }
      if (wo || wann || asks || yes || b.wo && !me.includes('?')) { b.neg = b.wo ? 'wann' : 'wo'; return out(b.wo ? pick([`${b.wo} klingt gut. Wann?`, 'Bin dabei. Sag einen Tag.']) : pick(['Okay, und wo?', 'Was machen wir denn?']), 1, 'Er soll ruhig mal planen.') }
    }
    if (asks) {
      b.asks++;
      if (v >= goal && !early) { if (b.wo && b.wann) return deal(); b.neg = b.wo ? 'wann' : 'wo'; return out([P.dateja, b.wo ? 'Wann?' : 'Was schlägst du vor?'].join(' '), 4, 'Endlich fragt er.', { stim: 'freut sich' }) }
      if (v < goal - 18 || T < 3) return b.asks > 3 && chance(P.hart) ? block('Er fragt und fragt und fragt.', 'Er hat ständig nach einem Date gefragt, statt mich kennenzulernen.') : b.asks > 2 ? out('Du, das wird nichts. Mach es gut.', -12, 'Dreimal gefragt, nie zugehört.', { st: 'korb', fazit: 'Er hat immer wieder nach einem Date gefragt, statt mich kennenzulernen.', stim: 'genervt' }) : out(b.asks > 1 ? 'Ich hab gerade schon gesagt, das geht mir zu schnell.' : P.frueh, -4 + (P.m.frueh || 0), 'Der will ein Date und weiß nicht mal, was ich mag.');
      return out(pick(['Vielleicht. Frag mich nochmal, wenn ich dich besser kenne.', 'Hm, ich überlege noch. Du bist nah dran.', 'Überzeug mich noch ein bisschen.']), b.asks > 3 ? -5 : 0, 'Fast. Irgendwas fehlt mir noch.', { stim: 'zögert' });
    }
  }

  // ---------- Antworten finden ----------
  let msg = '', dv = null, th = '', follow = '';
  const q = me.includes('?') || /^(was|wie|wo|wohin|woher|wovon|womit|wer|wen|wem|welche[rsnm]?|wann|worueber|wofuer|woran|warum|wieso|hast du|bist du|kannst du|magst du|willst du|warst du|wuerdest du|glaubst du|findest du|kennst du|spielst du|gehst du|hoerst du|isst du|trinkst du|wohnst du|liest du|schaust du|traegst du|faehrst du|machst du|arbeitest du|lebst du)\b/.test(n);
  const rueck = /(^|\b(und|aber) )(bei dir|du|dir|dich|selbst|selber|deins|deine|deiner)( so)?( selbst)? ?\??$/.test(n) && n.length < 90 && !/^(du|dich|dir)$/.test(n);
  const yn = hash(g.n + n.replace(/[^a-z]/g, '')) % 5 < 3 ? 'ja' : 'nein';
  const self = !q && me.match(/\bich (?:mag|liebe|spiele?|mache?|baue?|sammle|fahre?|koche?|zeichne|schreibe?|lerne?|trainiere?|hab(?:e)?|arbeite als|arbeite in|arbeite bei|bin) (?:auch |gern |gerne |gerade |grad |echt |total |eigentlich |halt |so |sehr |mega )*((?:einen |eine |ein |nen |ne )?)([^.,!?\n\d]{3,40})/i);
  const name = me.match(/(?:ich heiße|ich heisse|mein name ist) ([A-Za-zÄÖÜäöüß]{2,})/i);
  if (k === 'tun' || k === 'gut') { if (T - (b.tunAt ?? T) > 2) { const a = P.tun.filter(t => t[0] !== b.tun[0]); b.tun = pick(a); b.n.tun = b.n.gut = 0 } b.tunAt = T }
  const lastQ = b.ask, frag = b.frag; b.ask = null; b.frag = 0;
  const verb = self ? norm(self[0]).split(' ')[1] : '', stark = !!self && (!!self[1] || !/^(hab|habe|bin)$/.test(verb)), topic = ['musik', 'film', 'essen', 'reise', 'tier', 'fam', 'gesch', 'job', 'sport', 'spiel', 'fussball', 'wetter', 'trinken', 'auto', 'schlaf', 'kinder', 'traum', 'angst', 'irre', 'ort', 'geld', 'stolz', 'buch', 'geist', 'fest', 'wohnen', 'talent', 'macke', 'million', 'kraft', 'we', 'tag', 'hobby'];
  const sx = !q && SX.find(x => x[1].test(n));

  if (lastQ != null && Q[lastQ]) {                                        // Er antwortet auf ihre eigene Frage
    if (rueck && !n.replace(/(und )?(du|dir|bei dir|selbst|dich)\W*$/, '').trim()) { k = 'rueck'; msg = Q[lastQ][2] }
    else if (rueck) { k = 'rueck'; msg = Q[lastQ][1] + ' ' + Q[lastQ][2]; dv = 7 }
    else if (!q) { const weak = n.length < 2 || /^(kp|ka|keine ahnung|weiss nicht|egal|nichts)\W*$/.test(n); k = weak ? 'kurz' : 'antwort'; msg = weak ? L('kurz') : Q[lastQ][1]; dv = weak ? -2 : 6; th = weak ? 'Er gibt sich null Mühe.' : 'Okay, das sagt mir was über ihn.'; b.eigen = Q[lastQ][2]; if (!weak && /^(nein|ne|nee|noe|keine?n?|nie|noch nie|nicht)\b/.test(n)) { k = 'ihm'; msg = pick(['Okay, ehrlich.', 'Auch eine Antwort.', 'Na gut, lass ich gelten.']); dv = 2 } }
  } else if (b.wie && !q && !['insult', 'neg'].includes(k)) {                // Er antwortet auf "Und bei dir?"
    if (NEG.test(n) || /nicht so|schlecht|muede|geht so|stress/.test(n)) { k = 'neg'; msg = /muede|geht so|stress/.test(n) && !NEG.test(n) ? 'Kenn ich. Dann mach langsam heute.' : L('neg') }
    else if (n.length < 30 && !k) { k = 'ihm'; msg = pick(['Schön.', 'Klingt gut.', 'Na dann.']) }
  }
  else if (frag && !q && !stark && !sx && n.split(' ').length < 7 && !POS.test(n) && !(sx && ['tod', 'krank'].includes(sx[0])) && (!k || topic.includes(k) || k === 'lach')) {   // Antwort auf irgendeine andere Frage von ihr
    k = 'ihm'; msg = b.last === 'tier' && n.split(' ').length < 3 && !/^(ja|nein|ne)\b/.test(n) ? `${cap(me.trim())}! Okay, bester Name.` : /schlimm|stress|schlecht|nicht (so )?gut|scheiss|anstrengend|hart/.test(n) ? 'Oje. Dann hast du jetzt hoffentlich Ruhe.' : /^(nein|ne|nee|noe|nicht)\b/.test(n) ? pick(['Auch gut.', 'Okay, ehrlich.']) : pick(['Ah, okay.', 'Gut zu wissen.', 'Das passt irgendwie zu dir.', 'Okay, versteh ich.']);
  }
  b.wie = 0;
  if (!msg && q && !rueck) {
    const m = me.match(/^(?:(?:und|hey|sag mal|aber|ok|okay|achso),? )*(?:magst|liebst|hörst|hoerst|trinkst|isst|spielst|schaust) du (?:auch |gern |gerne |eigentlich |denn |schon |mal |so )*([^?.!,]{3,30})/i);
    if (m && !/ oder /.test(n) && !/^(musik|filme?|serien?|sport|tiere|mich|dich|mir|das|es|was|am|so|denn|hier|lieber|alkohol|gern|gerne|dein)\b/i.test(m[1])) { k = 'frage'; msg = `${cap(m[1].trim())}? ${L(yn)}` }
    else if (/(wie findest du|was haeltst du von|was denkst du (ueber|von)|deine meinung)/.test(n) && k !== 'findmich') { k = 'open'; msg = yn === 'ja' ? pick(['Mag ich, ehrlich gesagt.', 'Besser als der Ruf.', 'Find ich gut.']) : pick(['Überschätzt, wenn du mich fragst.', 'Nicht so meins.', 'Schwierig.']) }
  }
  if (!msg && P.t.test(n) && fresh('thema') && (!k || ['musik', 'sport', 'trinken', 'film', 'spiel', 'buch', 'geist'].includes(k)) && !self && !(sx && ['tod', 'krank'].includes(sx[0]))) k = 'thema';
  const erz = () => { if (!msg && sx && (!k || topic.includes(k)) && (['tod', 'krank'].includes(sx[0]) || !POS.test(n) && !NEG.test(n))) { k = sx[0]; const sk = 's_' + k; msg = L(P[sk] ? sk : (GEN[sk] = SG[k], sk)); dv = k === 'tier' ? 5 + (P.m.tier || 0) : k === 'sport' ? 2 + (P.m.sport || 0) : ['tod', 'krank'].includes(k) ? 3 : 2 } };
  if (!stark) erz();
  if (!msg && rueck && (b.key || b.eigen) && !hits.some(x => ['tun', 'gut', 'job', 'hobby'].includes(x))) { k = 'rueck'; if (b.eigen) { msg = b.eigen; b.eigen = '' } else msg = P[b.key] && fresh(b.key) && !['look', 'say', 'kurz', 'nice', 'hi'].includes(b.key) ? L(b.key) : /gut|muede|geht|passt/.test(n) ? L('gut') : b.tun[0] }
  if (!msg && self && !['nice', 'look', 'spruch', 'boast', 'sorry', 'liebe', 'vermiss', 'nacht', 'langweil', 'kritik', 'tease', 'joke'].includes(k) && !NEG.test(n) && !POS.test(n)) {
    const w = self[2].trim().replace(/\s+(und|aber|weil|wenn|oder|der|die|das|damit|mit|seit|in|im|auf|für|bei|an|am|zu)\b.*$/i, '').trim(), art = self[1], ein = !/ /.test(w);
    const schlecht = w.length < 3 || /^(dich|dir|mir|mich|nicht|nur|kein|keine|keinen|noch|schon|gut|da|hier|mal|für|in|im|auf|an|am|mit|bei|zu|zum|zur|viel|viele|jetzt|heute|immer|oft|den|dem|das|die|der|alles|eh|ja|doch|es|was|sowas|ganz|nach|von|vor|über|unter|erst|euch|sie|ihn|mein|meine|meinen|dein|deine|deinen|dabei|dann|also|auch|gern|lieber|wieder|bisschen|nichts|nix|so|sehr|einfach|grad|gerade|gestern|bock|lust)(?![a-zäöüß])/i.test(w), x = cap(art + w), tier = /hund|katze|kater/.test(n);
    if (!schlecht && verb === 'bin' && !art) {
      if (ein && /(er|erin|ist|istin|ant|ent|eur|tor|mann|koch|azubi|arzt|anwalt|dj)$/i.test(w)) { k = 'self'; msg = pick([`${x}? Wie bist du dazu gekommen?`, `${x}, okay. Macht das Spaß?`, `${x}? Seit wann?`]); b.beruf = w }
      else if (ein && /^[A-ZÄÖÜ]/.test(w)) { k = 'name'; b.name = w; msg = ph ? `${w}. Passt zu dir.` : `Hi ${w}.` }
      else if (ein) { k = 'zust'; msg = pick([`Wieso ${w}?`, `${cap(w)}? Warum das?`]) }
    } else if (!schlecht && /frage/i.test(w)) { k = 'erz'; msg = 'Dann frag.' }
    else if (!schlecht && !(/^hab/.test(verb) && !art)) {
      k = 'self'; msg = tier ? pick([/^hab/.test(verb) ? `${x}? Wie heißt das gute Tier?` : `${x}! Okay, Pluspunkt.`, `${x}! Okay, Pluspunkt.`]) : /^(mag|liebe)$/.test(verb) ? pick([`${x}? Okay, Geschmack hast du.`, `${x}, echt? Was magst du daran?`, `${x} mag ich auch.`]) : /^hab/.test(verb) ? pick([`${x}? Erzähl mal.`, `${x}. Okay, da will ich mehr wissen.`]) : pick(ph ? [`${x}? Wie bist du dazu gekommen?`, `${x}, echt? Erzähl mal.`, `${x}. Das hätte ich nicht gedacht.`] : [`${x}. Okay, das ist mal was anderes.`, `${x}? Seit wann?`]);
      if (tier) { dv = 7 + (P.m.tier || 0); b.tier = 1 } else if (/^(spiele?|baue?|sammle|koche?|zeichne|lerne?|trainiere?)$/.test(verb)) { b.self = w; b.selfAt = T; b.cb = 0 }
    }
  }
  erz();
  if (!msg && name) { k = 'name'; const x = cap(name[1]); msg = ph ? `${x}. Passt zu dir.` : `Hi ${x}. Ich bin ${g.n}, aber das weißt du ja.`; b.name = x }
  if (!msg && ['gut', 'tun'].includes(k) && hits.includes('gut') && hits.includes('tun') && !b.n.tun) { msg = L('gut') + ' ' + b.tun[0]; follow = b.tun[1]; dv = 1; b.n.tun = 1 }
  if (!msg && k === 'tun') { msg = b.n.tun ? pick(['Immer noch dasselbe wie eben.', 'Hat sich seit eben nicht viel getan.']) : b.tun[0]; follow = b.n.tun ? '' : b.tun[1]; if (b.n.tun) dv = -3 }
  if (!msg && k === 'gut' && b.n.gut) { msg = 'Immer noch gut.'; dv = -3 }
  if (!msg && k === 'hi') { msg = T ? pick(['Nochmal hey?', 'Hey zum zweiten Mal.', 'Ich bin noch da.']) : L('hi'); if (T) dv = -3 }
  if (!msg && k === 'mehr') { if (b.follow) { msg = b.follow; dv = 4 } else msg = /echt|wirklich|ernsthaft|krass/.test(n) ? L('echt') : /warum|wieso|weshalb|inwiefern/.test(n) ? L('warum') : L('mehr') }
  if (!msg && k === 'oder') { const w = me.match(/([\wäöüÄÖÜß-]+) oder (?:lieber |doch |eher )?((?:die |der |das |den )?[\wäöüÄÖÜß-]+)/i); if (w) { const x = hash(g.n + n) % 2 ? w[1] : w[2]; msg = `${cap(x)}. ${L('oder')}` } else k = '' }
  if (!msg && k === 'mathe') { const m = n.match(/(\d+) ?([+\-*x]) ?(\d+)/), r = m[2] === '+' ? +m[1] + +m[3] : m[2] === '-' ? m[1] - m[3] : m[1] * m[3]; msg = `${r}. Machst du gerade Hausaufgaben mit mir?` }
  if (!msg && k === 'empathy') { const f = /furchtbar|getrennt/.test(c.f.r); msg = f ? 'Das hab ich gerade echt gebraucht. Danke.' : /\?/.test(me) ? pick(['Ja, alles gut. Danke, dass du fragst.', 'Schon. Aber lieb, dass du fragst.']) : pick(['Danke, das ist lieb.', 'Mach ich. Danke dir.']); if (f) dv = 12 }
  if (!msg && k === 'joke') msg = q && /kennst|erzaehl/.test(n) ? (P.q.find(x => /Witz/.test(x[0])) || [, , 'Ich kann nur schlechte. Was ist braun und klebt? Ein Klebestift.'])[2] : pick(ph ? ['Okay, der war gut.', 'Ich hab gelacht. Leise.'] : ['Den kannte ich schon.', 'Hm. Ein kleines Lächeln.']);
  if (!msg && k === 'tease') msg = pick(ph ? ['Frech. Gefällt mir leider.', 'Wette angenommen.', 'Pass auf, ich kann das auch.'] : ['Mutig.', 'Du traust dich ja was.', 'Wette gilt. Einsatz?']);
  if (!msg && (NEG.test(n) || POS.test(n)) && !q && !['spruch', 'boast', 'kritik', 'look', 'nice'].includes(k)) { k = NEG.test(n) ? 'neg' : 'pos'; msg = L(k) }
  if (!msg && k && (P[k] || GEN[k]) && typeof (P[k] || GEN[k]) === 'string') {
    if (!q && topic.includes(k)) k = '';   // Aussage, keine Frage: unten als Aussage behandeln
    else msg = fresh(k) || !P[k] ? L(k) : pick(['Hab ich dir doch schon erzählt.', 'Das hatten wir schon. Pass auf, sonst frag ich dich ab.']);
  }
  if (!msg && q) {
    const m = me.match(/\b(magst|liebst|hörst|hoerst|trinkst|isst|spielst|schaust|kennst|fährst|findest) du (?:auch |gern |gerne |eigentlich |denn |schon |mal )*([^?.!,]{2,30})/i);
    if (/\bwie (viele?|oft|lange?|weit|spaet)\b/.test(n)) { k = 'open'; msg = L('wieviel') }
    else if (/^(und |also |sag mal |hey )?(warum|wieso|weshalb)\b/.test(n)) { k = 'open'; msg = L('warum') }
    else if (/^(und |also )?wann\b/.test(n)) { k = 'open'; msg = L('wann') } else if (/^(und |also )?wo\b/.test(n)) { k = 'open'; msg = L('wo') } else if (/^(und |also )?(wer|wen|wem)\b/.test(n)) { k = 'open'; msg = L('wer') }
    else if (/^wie findest du|was haeltst du von|was denkst du (ueber|von)|deine meinung/.test(n)) { k = 'open'; msg = yn === 'ja' ? pick(['Mag ich, ehrlich gesagt.', 'Besser als sein Ruf.', 'Find ich gut.']) : pick(['Überschätzt, wenn du mich fragst.', 'Nicht so meins.', 'Schwierig.']) }
    else if (m) { k = 'frage'; msg = `${cap(m[2].trim())}? ${L(yn)}` }
    else if (/spass|gefaellt|schmeckt/.test(n) && !/\b(was|wie|wer|welche[rsnm]?)\b/.test(n)) { k = 'frage'; msg = L('ja') }
    else if (!/\b(was|wie|wer|wen|wem|wo|wohin|woher|wovon|womit|wofuer|woran|worueber|welche[rsnm]?)\b/.test(n)) { k = 'frage'; msg = L(yn) }
    else { k = 'open'; msg = L('weiss') }
  }
  if (!msg) {
    const w = n.replace(/[^a-z ]/g, '').trim().split(' ').filter(Boolean);
    if (!w.length) { k = 'kurz'; msg = /[❤😍😘🥰]/u.test(me) ? (ph ? pick(['Süß.', 'Jetzt grins ich.']) : 'Nur ein Emoji?') : L('kurz') }
    else if (w.length < 7 && /^(oh |ah |haha |ja |ok |okay |und )?(das )?(klingt|hoert sich|ist ja|cool|nice|krass|stark|geil|lustig|witzig|schoen|suess|interessant|spannend|wow|respekt|mega|crazy|wild|echt)\b/.test(n)) { k = 'komm'; msg = pick(['Ist es auch.', 'Meistens jedenfalls.', 'Kann man so sagen.', 'Ja, irgendwie schon.', 'Ich beschwer mich nicht.']) }
    else if (/^(ja|jo|jep|jap|klar|safe|stimmt|genau|ok|okay|auf jeden|natuerlich|gern|nein|ne|nee|noe|niemals|vielleicht|kp|keine ahnung|weiss nicht)\b/.test(n) && w.length < 4) { k = 'kurz'; msg = b.n.kurz ? L('kurz') : pick(['Okay.', 'Und sonst so?', 'Mhm.']) }
    else if (/\bich (finde|glaube|denke|meine)\b|meiner meinung/.test(n)) { k = 'meinung'; msg = L('meinung') }
    else if (/\bdu (bist|hast|wirkst|scheinst|klingst)\b/.test(n)) { k = 'ueber'; msg = L('ueber') }
    else if (/\bich (war|hab|habe|hatte|bin)\b.*\b(ge\w+(t|en)|\w+iert|ver\w+|be\w+t|gestern|neulich|mal)\b/.test(n)) { k = 'erlebt'; msg = L('erlebt') }
    else if (/\bich (will|werde|muss|gehe|geh|fahre|fahr|wollte|moechte)\b/.test(n)) { k = 'plan'; msg = L('plan') }
    else if (w.length < 3) { k = 'kurz'; msg = b.n.kurz ? L('kurz') : pick(['Okay.', 'Und sonst so?', 'Mhm.']) }
    else { k = 'say'; msg = L('say') }
  }
  if (k === 'thema' && !msg) msg = L('thema');

  // ---------- Wirkung ----------
  if (dv === null) dv = (DV[k] ?? 1);
  dv += P.m[k] || 0; if (me.length > 350) { dv += -4 + (P.m.lang || 0); th = 'Das ist ja ein ganzer Aufsatz.' }
  if (k === 'look' && ph === 2) dv += 4; if (k === 'spruch' && ph === 2) dv += 6;
  b.n[k] = (b.n[k] || 0) + 1;
  if (b.last === k && ['look', 'nice', 'spruch', 'lach', 'kurz', 'tease', 'oder', 'gut', 'hi', 'joke'].includes(k)) { dv -= 4; th = 'Das hatten wir gerade schon.' }
  if (dv > 0 && b.n[k] > 2 && !['self', 'say', 'antwort', 'rueck'].includes(k)) dv = Math.max(1, dv - 2 * (b.n[k] - 2));
  if (/😘|😍|❤|🥵/u.test(me) && ph === 0) { dv -= 3; th = 'Herzchen? Wir kennen uns seit fünf Minuten.' }
  if (T > 26 && v < goal && !nach) { dv -= 2; if (chance(.4)) th = 'Führt das hier noch irgendwohin?' }
  dv += Math.floor(Math.random() * 3) - 1; b.last = k; th = th || TH[k] || pick(['Mit ihm kann man reden.', 'Normales Gespräch. Eigentlich angenehm.', 'Okay, da kommt was zurück.']);
  if (P[k] && !['ja', 'nein', 'weiss'].includes(k) || k === 'tun') b.key = k === 'tun' ? 'gut' : k;
  if (k !== 'mehr') b.follow = follow; else b.follow = '';

  if (nach) { if (v + dv < 12) return block('Mit dem bin ich durch.', 'Am Ende hat er es doch noch verbockt.') }
  else {
    if (dv < -2 && v < 30 && ['kurz', 'hi', 'gut', 'look', 'spruch', 'boast'].includes(k) && chance(.12 + d * .05)) return out([], dv, th, { stim: 'offline' });
    if (v + gain(dv) < 8 && dv < 0) return b.bad || b.spam || k === 'kritik' || k === 'boast' || chance(P.hart * .5) ? block('Ich will hier raus. Block.', 'Es wurde einfach nur unangenehm.') : out('Du, das passt nicht. Alles Gute dir.', dv, 'Das wird nichts mehr.', { st: d > 4 ? 'ghost' : 'korb', fazit: 'Es kam einfach nichts, was mich interessiert hat.' });
  }

  // ---------- Am Anfang schreibt die beste Freundin ----------
  if (/beste Freundin geschrieben/.test(c.f.r) && !nach) {
    if (T < 2) return out(pick(['OMG HI!!! sie redet NUR von dir!!', 'heyyy bist du single??? frage für eine freundin 👀']), dv, 'Hihi, sie merkt nicht, dass ich ihr Handy habe.', { stim: 'völlig überdreht' });
    if (!b.fr) { b.fr = 1; return out('Okay, sorry. Das war meine beste Freundin an meinem Handy. Ich sterbe gerade.', 4, 'Ich bring sie um. Was hat sie ihm geschrieben?!', { stim: 'peinlich berührt' }) }
  }

  // ---------- Kommt noch was dazu? Nur, wenn sie seine Nachricht vorher wirklich beantwortet hat ----------
  let extra = '';
  const hint = HINT.find(s => s[0].test(c.f.r)), fragt = /\?$/.test(msg);
  if (hint && !b.hint && T > 2 && !nach && !fragt && chance(.35)) { b.hint = 1; extra = hint[1]; th = hint[2] }
  else if (b.self && !b.cb && ph && T - b.selfAt > 3 && !fragt && chance(.3)) { b.cb = 1; extra = `Was macht eigentlich dein Ding mit ${b.self}?`; dv += 1 }
  else if (ph && ['gut', 'tun', 'tag'].includes(k) && chance(.3 + P.fr)) { extra = pick(['Und bei dir?', 'Und du?']); b.wie = 1 }
  else if (ph && !fragt && chance([0, P.fr, P.fr + .1][ph]) && !['bye', 'nacht', 'neg', 'tod', 'krank', 'kritik', 'langweil'].includes(k)) { const i = Q.map((x, i) => i).filter(i => !b.asked.includes(i)); if (i.length) { const eig = i.filter(x => x < P.q.length); b.ask = pick(eig.length && chance(.6) ? eig : i); b.asked.push(b.ask); extra = Q[b.ask][0] } }
  else if (ph && !fragt && chance(.05) && !['neg', 'tod', 'krank', 'nacht', 'bye', 'empathy', 'sorry', 'kritik'].includes(k)) extra = pick(EVENT);
  if (b.ask == null && !b.wie && /\?$/.test(extra || msg)) b.frag = 1;
  b.last = k === 'self' && b.tier ? 'tier' : k; b.tier = 0;
  const two = T >= 4 && v >= 55;
  return out(!extra ? msg : two && chance(.6) ? [msg, extra] : msg.replace(/([^.!?])$/, '$1.') + ' ' + extra, dv, th, { ernst: ['neg', 'tod', 'krank', 'sorry', 'empathy', 'kritik'].includes(k) });
}
