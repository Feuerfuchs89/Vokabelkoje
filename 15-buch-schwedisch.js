// Vokabelkoje – buch-schwedisch
/* ---------- Buchkurs Schwedisch ---------- */
// Lernpfad entlang des Lehrbuchs: Wortschatz und Grammatik je Lektion, Erklärungen, Übungen und Dialoge in eigenen Worten.
// Neue Lektion: einfach als weiteren Block in BOOK_SV.lessons anhängen und BOOK_SV.v hochzählen. Fortschritt bleibt erhalten.
// Kurzformen: bsp [schwedisch, deutsch] · cards [Wort, Übersetzung, Beispiel] · drill ['mc', Satz, [richtig, …falsch], Erklärung]
// oder ['l', Satz mit ___, Hinweis, [Lösungen], Erklärung] · check ['g'|'v', Thema, Frage, [richtig, …falsch]]
const BOOK_SV={id:'book-sv',v:1,lang:'sv-SE',title:'Schwedisch nach Lehrbuch',goal:'Das Lehrbuch Lektion für Lektion durcharbeiten',lessons:[
{n:1,title:'Lektion 1 · En svenskkurs',test:{id:'bsv1-t',title:'Lektionstest 1'},units:[
{id:'bsv1-1',title:'Hej och hej då!',kann:'Ich kann Leute begrüßen, mich verabschieden und weiß, wie man sich in Schweden anredet.',grammar:'Anrede mit du',field:'Begrüßung und Abschied',page:'S. 24–25',
 situation:'Du triffst morgens jemanden im Gemeinschaftsraum der Volkshochschule, begrüßt ihn und verabschiedest dich später wieder',
 regel:'In Schweden duzt man fast alle – auch ältere und unbekannte Menschen, Lehrkräfte oder die Chefin. Titel lässt man weg, man nimmt einfach den Vornamen. Das höfliche ni (Sie) hört man nur noch selten, etwa im Restaurant oder in der Bank. Zur Begrüßung passt immer Hej!, unter Freunden auch Tjena! oder Hejsan!. Zum Abschied sagt man Hej då!, locker auch Vi ses! oder Ha det bra!. God dag und Adjö klingen sehr förmlich und sind im Alltag unüblich.',
 bsp:[['Hej! Vad heter du?','Hallo! Wie heißt du?'],['God morgon, Lena!','Guten Morgen, Lena!'],['Tjena, Erik!','Hallo, Erik! (unter Freunden)'],['Hej då! Vi ses i morgon.','Tschüs! Wir sehen uns morgen.'],['Tack, ha det bra!','Danke, mach’s gut!']],
 cards:[['hej','hallo','Hej, jag heter Anna.'],['hej då','tschüs','Hej då, vi ses!'],['tjena','hallo (unter Freunden)','Tjena, Erik!'],['hejsan','hallo (locker)','Hejsan! Hur är det?'],['god morgon','guten Morgen','God morgon, Lena!'],['god natt','gute Nacht','God natt, sov gott!'],['vi ses','wir sehen uns','Hej då, vi ses i morgon!'],['vi hörs','wir hören (voneinander)','Vi hörs i kväll!'],['ha det bra','mach’s gut','Ha det bra, Petra!'],['tack','danke','Tack, det är bra.'],['ja','ja','Ja, jag är svensk.'],['nej','nein','Nej, jag är tysk.'],['va?','nicht wahr?, oder? (umgangssprachlich)','Du är Lena, va?'],['god dag','guten Tag (sehr förmlich)','God dag och välkommen!']],
 drill:[['mc','___! Jag går hem nu.',['Hej då','God morgon','Tjena','Välkommen'],'Wer geht, sagt Hej då!'],
  ['mc','Klockan är sju på morgonen. ___, Lisa!',['God morgon','God natt','Hej då','Vi hörs'],'Morgens: God morgon.'],
  ['mc','Det är sent. ___, sov gott!',['God natt','God morgon','Tjena','Hejsan'],'Abends vor dem Schlafen: God natt.'],
  ['mc','Tjena! – ___!',['Tjena','Adjö','God dag','God natt'],'Auf ein lockeres Tjena antwortet man genauso locker.'],
  ['mc','Hej Lena! Varifrån kommer ___?',['du','han','de','vi'],'Auch eine Professorin oder einen Fremden spricht man mit du und Vornamen an.'],
  ['mc','Vi ses i morgon! – Ja, ___!',['ha det bra','god morgon','välkommen','god dag'],'Ha det bra = Mach’s gut.'],
  ['l','Hej ___! Vi ses.','Tschüs!',['då'],'Hej då = Tschüs.'],
  ['l','___ morgon!','Guten Morgen!',['God'],''],
  ['l','Ha det ___!','Mach’s gut!',['bra'],'bra = gut'],
  ['l','Vi ___ i kväll!','Wir hören uns heute Abend!',['hörs'],'Vi hörs = Wir hören voneinander.'],
  ['l','___, du talar bra svenska!','Danke',['Tack'],'']],
 check:[['g','Anrede mit du','In Schweden spricht man auch Fremde meist mit ___ an.',['du','ni','han','de']],
  ['g','Grüße nach Tageszeit','Klockan är sju på morgonen. ___, Peter!',['God morgon','God natt','Hej då','Adjö']],
  ['g','Verabschieden','Jag går nu. ___!',['Hej då','God morgon','Tjena','God dag']],
  ['g','Lockere Begrüßung','Unter Freunden grüßt man locker mit: ___',['Tjena!','God dag!','Adjö!','God natt!']],
  ['g','Förmliche Grüße','Sehr förmlich und im Alltag unüblich ist: ___',['Adjö!','Hej!','Hej då!','Vi ses!']],
  ['v','Wortschatz Abschied','Was heißt „Vi ses!“?',['Wir sehen uns!','Gute Nacht!','Danke!','Guten Morgen!']],
  ['v','Wortschatz Begrüßung','Was heißt „tack“?',['danke','bitte','hallo','nein']],
  ['v','Wortschatz Abschied','Was heißt „Ha det bra!“?',['Mach’s gut!','Wie heißt du?','Guten Tag!','Gute Nacht!']],
  ['v','va? – nicht wahr?','Du är Petra, ___? – Ja!',['va','nej','tack','hej']],
  ['v','Wortschatz Begrüßung','Was heißt „God natt!“?',['Gute Nacht!','Guten Morgen!','Guten Abend!','Tschüs!']],
  ['v','Wortschatz Abschied','Was heißt „Vi hörs!“?',['Wir hören voneinander!','Wir sehen uns!','Wir kommen!','Wir wohnen hier!']]]},

{id:'bsv1-2',title:'Jag heter … – wer ist wer?',kann:'Ich kann mich vorstellen und sagen, wer andere sind.',grammar:'Personalpronomen und vara',field:'Sich vorstellen',page:'S. 18–19 und 23',
 situation:'Am ersten Kurstag stellst du dich einer neuen Kursteilnehmerin vor und fragst sie nach Namen und Herkunft',
 dlg:['bsv-d1'],bookDlg:{title:'En svenskkurs på Björkens folkhögskola',page:'S. 18–19'},
 regel:'Die Personalpronomen lauten jag (ich), du (du), han (er), hon (sie), vi (wir), ni (ihr) und de (sie, Mehrzahl – meist „dom“ gesprochen). Han und hon stehen nur für Personen. Für Dinge nimmt man den oder det, das kommt in Etappe 5. Das Verb vara (sein) ist unregelmäßig, hat im Präsens aber nur eine einzige Form: är – jag är, du är, de är. Genauso heta (heißen): jag heter, hon heter, vi heter. Schwedische Verben ändern sich nie nach der Person!',
 bsp:[['Jag heter Micha och jag är tysk.','Ich heiße Micha und bin Deutscher.'],['Hon heter Lisa. Hon är svensk.','Sie heißt Lisa. Sie ist Schwedin.'],['Vi är från Leipzig.','Wir sind aus Leipzig.'],['Vilka är ni? – Vi är Anna och Johan.','Wer seid ihr? – Wir sind Anna und Johan.'],['De talar svenska.','Sie sprechen Schwedisch.']],
 cards:[['jag','ich','Jag heter Erik.'],['du','du','Vad heter du?'],['han','er','Han heter Johan.'],['hon','sie (eine Person)','Hon är från Norge.'],['vi','wir','Vi är från Tyskland.'],['ni','ihr','Varifrån kommer ni?'],['de','sie (Mehrzahl, gesprochen „dom“)','De talar svenska.'],['vara, är','sein (bin, bist, ist …)','Jag är tysk.'],['heta, heter','heißen','Hon heter Karin.'],['vem','wer','Vem är det?'],['vad','was, wie','Vad heter du?'],['och','und','Jag heter Anna, och han heter Erik.'],['men','aber','Nej, men jag förstår lite.'],['mormor','Großmutter (Mutter der Mutter)','Min mormor bor i Lund.']],
 drill:[['mc','Anna är från Sverige. ___ talar svenska.',['Hon','Han','Den','De'],'Anna ist eine Frau → hon.'],
  ['mc','Johan bor i Malmö. ___ är svensk.',['Han','Hon','Det','Vi'],'Johan ist ein Mann → han.'],
  ['mc','Lars och Eva? ___ bor i Göteborg.',['De','Vi','Han','Ni'],'Mehrere Personen, über die man spricht → de.'],
  ['mc','Varifrån kommer ni? – ___ kommer från Polen.',['Vi','Ni','De','Jag'],'Auf ni (ihr) antwortet man mit vi (wir).'],
  ['mc','Jag ___ tysk.',['är','vara','ärer','varar'],'Präsens von vara ist immer är.'],
  ['mc','De ___ Mia och Leo.',['heter','heta','hetar','het'],'heta → heter, für alle Personen gleich.'],
  ['l','Vad heter ___? – Jag heter Erik.','Frage an eine Person',['du'],''],
  ['l','Karin och jag? ___ är från Leipzig.','wir',['Vi'],''],
  ['l','Hon ___ från Danmark.','(vara)',['är'],'vara → är'],
  ['l','Han ___ Lars.','(heta)',['heter'],'heta → heter'],
  ['l','___ heter du? – Erik.','wie / was',['Vad'],'Nach dem Namen fragt man mit vad.'],
  ['l','Det är Lisa. ___ är svensk.','sie (eine Frau)',['Hon'],'']],
 check:[['g','Personalpronomen han/hon','Erik är från Norge. ___ talar norska.',['Han','Hon','Den','De']],
  ['g','Personalpronomen Mehrzahl','Lisa och Juan? ___ studerar i Uppsala.',['De','Vi','Hon','Ni']],
  ['g','vara im Präsens','Vi ___ från Tyskland.',['är','vara','varar','ärer']],
  ['g','ni – vi','Varifrån kommer ni? – ___ kommer från Spanien.',['Vi','Ni','Du','Han']],
  ['g','heta im Präsens','Hon ___ Karin.',['heter','heta','hetar','hetter']],
  ['g','Aussprache de','Wie spricht man de (sie, Mehrzahl) meist aus?',['„dom“','genau wie geschrieben: „de“','„di“','„dä“']],
  ['v','Fragewörter','Was heißt „vem“?',['wer','was','wo','wie']],
  ['v','Wortschatz Bindewörter','Was heißt „och“?',['und','aber','oder','auch']],
  ['v','Wortschatz Bindewörter','Was heißt „men“?',['aber','und','nur','nicht']],
  ['v','Wortschatz Familie','Was heißt „mormor“?',['Großmutter (Mutter der Mutter)','Großvater','Mutter','Tante']],
  ['v','Personalpronomen','„ihr“ heißt auf Schwedisch: ___',['ni','vi','de','du']]]},

{id:'bsv1-3',title:'Jag bor i Leipzig – Verben im Präsens',kann:'Ich kann sagen, wo ich wohne, welche Sprachen ich spreche und was ich mache.',grammar:'Präsens der schwachen Verben',field:'Wohnen, sprechen, verstehen',page:'S. 22',
 situation:'In der Kaffeepause erzählst du, wo du wohnst, was du machst und welche Sprachen du sprichst und verstehst',
 regel:'Das Präsens bildest du aus dem Infinitiv, und es ist für alle Personen gleich. 1. Konjugation: Verben auf -a bekommen ein -r: tala → talar. 2. Konjugation: Das -a fällt weg, dafür kommt -er: läsa → läser, heta → heter. 3. Konjugation: Kurze Verben, die nicht auf -a enden, bekommen nur -r: bo → bor, förstå → förstår. Zu welcher Gruppe ein Verb gehört, zeigt die Vokabelliste mit -r oder -er. Auch viele unregelmäßige Verben enden auf -er (komma → kommer), ein paar sind ganz eigen: veta → vet, göra → gör, ha → har.',
 bsp:[['Jag bor i Leipzig.','Ich wohne in Leipzig.'],['Hon talar svenska och tyska.','Sie spricht Schwedisch und Deutsch.'],['Vi förstår lite danska.','Wir verstehen ein bisschen Dänisch.'],['De studerar i Lund.','Sie studieren in Lund.'],['Vad gör du i Sverige?','Was machst du in Schweden?']],
 cards:[['tala, -r','sprechen','Jag talar lite svenska.'],['bo, -r','wohnen','Jag bor i Leipzig.'],['studera, -r','studieren','Hon studerar i Uppsala.'],['läsa, -er','lesen','Han läser en bok.'],['dricka, -er','trinken','Vi dricker kaffe.'],['komma, -er','kommen','Jag kommer från Tyskland.'],['förstå, -r','verstehen','Förstår du svenska?'],['kalla, -r','nennen','Man kallar älgen skogens konung.'],['gränsa, -r till','grenzen an','Sverige gränsar till Norge.'],['veta, vet','wissen (unregelmäßig)','Hur vet du det?'],['göra, gör','machen (unregelmäßig)','Vad gör du i Sverige?'],['ha, har','haben (unregelmäßig)','Jag har en bok.']],
 drill:[['l','Erik ___ i Malmö.','(bo)',['bor'],'3. Konjugation: bo → bor'],
  ['l','Jag ___ lite norska.','(förstå)',['förstår'],'3. Konjugation: förstå → förstår'],
  ['l','Vi ___ kaffe.','(dricka)',['dricker'],'dricka → dricker'],
  ['l','De ___ engelska och tyska.','(tala)',['talar'],'1. Konjugation: tala → talar'],
  ['l','Lisa ___ en bok.','(läsa)',['läser'],'2. Konjugation: läsa → läser'],
  ['l','Jag ___ i Lund.','(studera)',['studerar'],'1. Konjugation: studera → studerar'],
  ['l','Varifrån ___ du?','(komma)',['kommer'],'komma → kommer'],
  ['l','Vad ___ du i Sverige?','(göra)',['gör'],'göra ist unregelmäßig: gör'],
  ['mc','Hon ___ i Göteborg.',['bor','boer','boar','bo'],'bo gehört zur 3. Konjugation: nur -r.'],
  ['mc','Vi ___ svenska.',['talar','taler','tala','talr'],'tala gehört zur 1. Konjugation: -r.'],
  ['mc','Han ___ Johan.',['heter','hetar','heta','hetr'],'2. Konjugation: -a weg, -er dazu.'],
  ['mc','Jag ___ det inte.',['vet','veter','vetar','veta'],'veta ist unregelmäßig: vet.']],
 check:[['g','Präsens 3. Konjugation','Jag ___ i Leipzig.',['bor','boer','boar','bo']],
  ['g','Präsens 1. Konjugation','Hon ___ svenska och engelska.',['talar','taler','tala','talas']],
  ['g','Präsens mit -er','De ___ glögg.',['dricker','drickar','dricka','drickr']],
  ['g','Präsens 3. Konjugation','Vi ___ lite danska.',['förstår','förstårer','förståar','förstå']],
  ['g','Präsens mit -er','Varifrån ___ ni?',['kommer','kommar','komma','kommr']],
  ['g','Unregelmäßige Verben','Han ___ inte det.',['vet','veter','vetar','veta']],
  ['g','Präsens 1. Konjugation','Wie lautet das Präsens von studera?',['studerar','studerer','studera','studerr']],
  ['v','Wortschatz Verben','Was heißt „bo“?',['wohnen','bauen','bleiben','buchen']],
  ['v','Wortschatz Verben','Was heißt „förstå“?',['verstehen','vergessen','stehen','erzählen']],
  ['v','Wortschatz Verben','Was heißt „gränsa till“?',['grenzen an','gehen zu','gehören zu','grüßen']],
  ['v','Wortschatz Verben','Was heißt „göra“?',['machen','gehen','geben','haben']],
  ['v','Wortschatz Verben','„lesen“ heißt auf Schwedisch: ___',['läsa','lära','lösa','låsa']]]},

{id:'bsv1-4',title:'Länder, Sprachen, Nationalitäten',kann:'Ich kann sagen, woher ich komme, welche Sprachen ich spreche und welche Nationalität jemand hat.',grammar:'Nationalität mit Adjektiv',field:'Länder und Sprachen',page:'S. 25',
 situation:'Auf einem Sprachkurs in Schweden fragt dich jemand, woher du kommst und welche Sprachen du sprichst',
 dlg:['bsv-d2'],
 regel:'Sprachen enden fast immer auf -ska und werden kleingeschrieben: svenska, tyska, engelska. Die Nationalität sagt man meist mit dem Adjektiv, ohne Artikel und ebenfalls klein: Jag är tysk (Ich bin Deutsche/r), Lisa är svensk. Für Personen gibt es zusätzlich eigene Wörter, zum Beispiel en svensk (ein Schwede) und en svenska (eine Schwedin). Achtung: svenska kann also die Sprache oder eine Schwedin sein. Länder schreibt man groß: Sverige, Tyskland, Norge.',
 bsp:[['Jag kommer från Tyskland. Jag är tysk.','Ich komme aus Deutschland. Ich bin Deutscher.'],['Lisa är svensk. Hon talar svenska.','Lisa ist Schwedin. Sie spricht Schwedisch.'],['Talar du engelska? – Ja, lite.','Sprichst du Englisch? – Ja, ein bisschen.'],['I Finland talar man finska och svenska.','In Finnland spricht man Finnisch und Schwedisch.']],
 cards:[['Sverige','Schweden','Stockholm ligger i Sverige.'],['svenska','Schwedisch (Sprache); eine Schwedin','Jag talar lite svenska.'],['svensk','schwedisch; en svensk = ein Schwede','Lisa är svensk.'],['Tyskland','Deutschland','Jag kommer från Tyskland.'],['tyska','Deutsch (Sprache); eine Deutsche','Talar du tyska?'],['tysk','deutsch; en tysk = ein Deutscher','Jag är tysk.'],['Norge','Norwegen','Sara kommer från Norge.'],['norska','Norwegisch (Sprache)','Förstår du norska?'],['Danmark','Dänemark','Danmark gränsar till Tyskland.'],['danska','Dänisch (Sprache)','Jag talar inte danska.'],['Finland','Finnland','Helsingfors ligger i Finland.'],['finska','Finnisch (Sprache)','Finska är svårt.'],['engelska','Englisch (Sprache)','Vi talar engelska.'],['franska','Französisch (Sprache)','Hon talar franska.']],
 drill:[['mc','Jag kommer från Tyskland. Jag är ___.',['tysk','tyska','Tysk','Tyskland'],'Nationalität: Adjektiv, kleingeschrieben.'],
  ['mc','Lisa kommer från Sverige. Hon talar ___.',['svenska','svensk','Svenska','Sverige'],'Sprachen enden auf -ska und werden klein geschrieben.'],
  ['mc','I Norge talar man ___.',['norska','norsk','Norge','Norska'],''],
  ['mc','Han kommer från ___.',['Danmark','danska','dansk','Dänemark'],'Länder schreibt man groß: Danmark.'],
  ['mc','I Finland talar man finska och ___.',['svenska','svensk','tyska','norsk'],'Finnland hat zwei Amtssprachen: Finnisch und Schwedisch.'],
  ['l','Talar du ___?','Englisch',['engelska'],''],
  ['l','Jag är ___, från Leipzig.','deutsch',['tysk'],'Nationalität mit dem Adjektiv.'],
  ['l','Hon talar ___.','Französisch',['franska'],''],
  ['l','Erik kommer från ___.','Norwegen',['Norge'],''],
  ['l','Är du ___? – Nej, jag är tysk.','dänisch (Adjektiv)',['dansk'],'Adjektiv für die Nationalität: dansk.'],
  ['l','Varifrån kommer du? – Från ___.','Deutschland',['Tyskland'],'']],
 check:[['g','Nationalität als Adjektiv','Jag kommer från Tyskland. Jag är ___.',['tysk','tyska','Tysk','Tyskland']],
  ['g','Kleinschreibung bei Sprachen','Welche Schreibung ist richtig?',['Jag talar svenska.','Jag talar Svenska.','Jag talar Svensk.','Jag talar sverige.']],
  ['g','Nationalität als Adjektiv','Erik är från Norge. Han är ___.',['norsk','norska','Norge','Norsk']],
  ['g','svenska – Sprache oder Person','„svenska“ kann bedeuten:',['die Sprache oder eine Schwedin','nur die Sprache','nur das Land','einen Schweden']],
  ['g','Sprachen auf -ska','Lisa kommer från Sverige. Hon talar ___.',['svenska','svensk','Svenska','Sverige']],
  ['v','Wortschatz Länder','Was heißt „Tyskland“?',['Deutschland','Dänemark','Österreich','Schweiz']],
  ['v','Wortschatz Länder','Was heißt „Norge“?',['Norwegen','Russland','Finnland','Dänemark']],
  ['v','Wortschatz Sprachen','„Dänisch“ heißt auf Schwedisch: ___',['danska','dansk','Danmark','dänska']],
  ['v','Wortschatz Sprachen','Was heißt „finska“?',['Finnisch','Französisch','Finnland','Friesisch']],
  ['v','Wortschatz Sprachen','„Französisch“ heißt: ___',['franska','fransk','Frankrike','fransiska']],
  ['v','Wortschatz Sprachen','Was heißt „engelska“?',['Englisch','England','Engel','Ungarisch']]]},

{id:'bsv1-5',title:'en oder ett?',kann:'Ich kann Substantive mit dem richtigen unbestimmten Artikel benutzen und sie durch den oder det ersetzen.',grammar:'Substantive mit en und ett, den und det',field:'Tiere und Orte',page:'S. 22–23',
 situation:'Du erzählst jemandem von deiner Stadt und fragst nach Tieren in Schweden',
 regel:'Schwedisch hat zwei Geschlechter: Utrum mit dem Artikel en und Neutrum mit ett – en stad (eine Stadt), ett land (ein Land). Etwa drei Viertel aller Substantive sind en-Wörter, dazu fast alle Personen und Tiere. Eine sichere Regel gibt es nicht, also lernst du den Artikel immer gleich mit. Bei zusammengesetzten Wörtern entscheidet der letzte Teil: ett huvud + en stad → en huvudstad. Statt des Substantivs sagst du den (für en-Wörter) oder det (für ett-Wörter): Jag har en bok. Den är bra.',
 bsp:[['Leipzig är en stad.','Leipzig ist eine Stadt.'],['Sverige är ett land.','Schweden ist ein Land.'],['Jag har en bok. Den är bra.','Ich habe ein Buch. Es ist gut.'],['Norge är ett land. Det gränsar till Sverige.','Norwegen ist ein Land. Es grenzt an Schweden.'],['Där är en älg!','Da ist ein Elch!']],
 cards:[['en stad','eine Stadt','Leipzig är en stad i Tyskland.'],['ett land','ein Land','Sverige är ett land.'],['ett språk','eine Sprache','Svenska är ett språk.'],['en skog','ein Wald','Det är en stor skog.'],['ett djur','ein Tier','En älg är ett djur.'],['en älg','ein Elch','Där är en älg!'],['en björn','ein Bär','Är det en björn?'],['ett lodjur','ein Luchs','Ett lodjur bor i skogen.'],['en flicka','ein Mädchen','Ida är en flicka.'],['en huvudstad','eine Hauptstadt','Oslo är en huvudstad.'],['ett rum','ein Zimmer','Jag har ett rum på skolan.'],['en bok','ein Buch','Han läser en bok.'],['en folkhögskola','eine Volkshochschule (oft mit Internat)','Hon studerar på en folkhögskola.'],['en svenskkurs','ein Schwedischkurs','Jag går en svenskkurs.']],
 drill:[['mc','Leipzig är ___ stad.',['en','ett','den','det'],'stad ist ein en-Wort.'],
  ['mc','Sverige är ___ land.',['ett','en','det','den'],'land ist ein ett-Wort.'],
  ['mc','Svenska är ___ språk.',['ett','en','det','den'],'språk ist ein ett-Wort.'],
  ['mc','Jag har en bok. ___ är bra.',['Den','Det','Han','Hon'],'bok ist ein en-Wort → den.'],
  ['mc','Norge är ett land. ___ gränsar till Sverige.',['Det','Den','Han','Hon'],'land ist ein ett-Wort → det.'],
  ['mc','Där är en flicka. ___ heter Ida.',['Hon','Den','Det','Han'],'Für Personen immer han oder hon.'],
  ['mc','ett huvud + en stad = ___ huvudstad',['en','ett','den','det'],'Der letzte Teil bestimmt das Geschlecht.'],
  ['l','Det är ___ älg!','Artikel',['en'],'Fast alle Tiere sind en-Wörter – aber: ett djur, ett lodjur.'],
  ['l','Ett lodjur är ___ djur.','Artikel',['ett'],'djur ist ein ett-Wort.'],
  ['l','Jag går ___ svenskkurs.','Artikel',['en'],'Der letzte Teil (en kurs) entscheidet.'],
  ['l','Jag bor i ___ rum.','Artikel',['ett'],'rum ist ein ett-Wort.'],
  ['l','Det är en skog. ___ är stor.','den oder det?',['Den'],'skog ist ein en-Wort → den.']],
 check:[['g','en oder ett','Det är ___ björn.',['en','ett','den','det']],
  ['g','en oder ett','Ett lodjur är ___ djur.',['ett','en','det','den']],
  ['g','Zusammengesetzte Wörter','Oslo är ___ huvudstad.',['en','ett','det','den']],
  ['g','den oder det','Jag har ett rum. ___ är litet.',['Det','Den','Han','Hon']],
  ['g','den oder det','Uppsala är en stad. ___ ligger i Sverige.',['Den','Det','Han','Hon']],
  ['g','en-Wörter','Wie viele Substantive sind ungefähr en-Wörter?',['etwa drei Viertel','etwa die Hälfte','etwa ein Viertel','alle']],
  ['v','Wortschatz Tiere','Was heißt „en älg“?',['ein Elch','ein Bär','ein Luchs','ein Hirsch']],
  ['v','Wortschatz Tiere','Was heißt „ett lodjur“?',['ein Luchs','ein Wolf','ein Elch','ein Fuchs']],
  ['v','Wortschatz Natur','Was heißt „en skog“?',['ein Wald','ein See','eine Stadt','ein Berg']],
  ['v','Wortschatz','„eine Sprache“ heißt: ___',['ett språk','en språk','ett språket','en språke']],
  ['v','Wortschatz Personen','Was heißt „en flicka“?',['ein Mädchen','eine Frau','eine Freundin','ein Junge']],
  ['v','Wortschatz','Was heißt „ett rum“?',['ein Zimmer','eine Wohnung','ein Haus','eine Tür']]]},

{id:'bsv1-6',title:'Sveriges huvudstad – der Genitiv',kann:'Ich kann sagen, wem etwas gehört oder wozu etwas gehört.',grammar:'Genitiv mit -s',field:'Schweden und Skandinavien',page:'S. 17 und 23',
 situation:'Ihr macht zusammen ein kleines Skandinavien-Quiz: Hauptstädte, Sprachen, Tiere und Traditionen',
 dlg:['bsv-d3'],
 regel:'Der Genitiv ist einfach: Du hängst ein -s an, ohne Apostroph – Annas bok (Annas Buch), Sveriges huvudstad (Schwedens Hauptstadt). Das geht auch bei normalen Substantiven: skogens konung (der König des Waldes, wörtlich „des Waldes König“). Das Wort mit -s steht immer vorn. Endet ein Name schon auf -s, -x oder -z, kommt kein weiteres -s dazu: Lars bok, Max rum. Das Wort danach hat keinen Artikel: Sveriges huvudstad, nicht „Sveriges en huvudstad“.',
 bsp:[['Stockholm är Sveriges huvudstad.','Stockholm ist Schwedens Hauptstadt.'],['Oslo är Norges huvudstad.','Oslo ist Norwegens Hauptstadt.'],['Älgen är skogens konung.','Der Elch ist der König des Waldes.'],['Lars mormor bor i Lund.','Lars’ Großmutter wohnt in Lund.'],['Det är Annas kaffe.','Das ist Annas Kaffee.']],
 cards:[['en konung','ein König (gehoben)','Älgen är skogens konung.'],['en kung','ein König (normal)','Sverige har en kung.'],['Köpenhamn','Kopenhagen','Köpenhamn är Danmarks huvudstad.'],['Helsingfors','Helsinki','Helsingfors är Finlands huvudstad.'],['Dalarna','Dalarna (Provinz in Mittelschweden)','Dalahästen kommer från Dalarna.'],['en dalahäst','ein Dalapferd','Jag har en dalahäst.'],['en glögg','ein Glögg (schwedischer Glühwein)','I december dricker man glögg.'],['kaffe','Kaffee','Vi dricker kaffe.'],['en statsminister','ein(e) Ministerpräsident(in)','Sveriges statsminister bor i Stockholm.'],['en författare','ein(e) Schriftsteller(in)','Hon är författare.'],['förstås','natürlich','Ja, förstås!'],['man','man','I Sverige talar man svenska.'],['en lösning','eine Lösung','Det är en bra lösning.'],['om','über','En bok om Sverige.']],
 drill:[['mc','Stockholm är ___ huvudstad.',['Sveriges','Sverige','Sverige’s','Sveriges en'],'Genitiv: -s ohne Apostroph, danach kein Artikel.'],
  ['mc','Oslo är ___ huvudstad.',['Norges','Norge','Norge’s','Norgens'],''],
  ['mc','Det är ___ bok. (Lars)',['Lars','Larss','Lars’s','Lars’'],'Name auf -s: kein zusätzliches -s und kein Apostroph.'],
  ['mc','Älgen är ___ konung.',['skogens','skogen','skog’s','skogs’'],'Das Wort mit -s steht vorn: skogens konung.'],
  ['mc','Det är Annas ___.',['kaffe','ett kaffe','kaffet','en kaffe'],'Nach dem Genitiv steht kein Artikel.'],
  ['l','Köpenhamn är ___ huvudstad.','Dänemarks',['Danmarks'],''],
  ['l','Helsingfors är ___ huvudstad.','Finnlands',['Finlands'],''],
  ['l','Det är ___ glögg.','(Erik)',['Eriks'],'Erik → Eriks'],
  ['l','___ mormor bor i Lund.','(Johan)',['Johans'],'Johan → Johans'],
  ['l','___ statsminister bor i Stockholm.','(Sverige)',['Sveriges'],'Sverige → Sveriges'],
  ['mc','Det är ___ rum. (Max)',['Max','Maxs','Max’s','Maxes'],'Name auf -x: kein weiteres -s.']],
 check:[['g','Genitiv mit -s','Berlin är ___ huvudstad.',['Tysklands','Tyskland','Tyskland’s','Tysklands en']],
  ['g','Genitiv bei Namen auf -s','Det är ___ bok. (Lars)',['Lars','Larss','Lars’s','Lars’']],
  ['g','Genitiv ohne Apostroph','Welche Form ist richtig?',['Annas kaffe','Anna’s kaffe','Annas ett kaffe','kaffe Annas']],
  ['g','Genitiv-Wortstellung','„skogens konung“ heißt wörtlich:',['des Waldes König','der Wald ist König','ein König im Wald','der Wald des Königs']],
  ['g','Genitiv mit -s','Köpenhamn är ___ huvudstad.',['Danmarks','Danmark','Danmark’s','Danskas']],
  ['v','Wortschatz Skandinavien','Was heißt „Helsingfors“?',['Helsinki','Helsingborg','Kopenhagen','Oslo']],
  ['v','Wortschatz Schweden','Was ist „glögg“?',['schwedischer Glühwein','schwedischer Kuchen','ein Weihnachtslied','ein Tier']],
  ['v','Wortschatz','Was heißt „förstås“?',['natürlich','vielleicht','niemals','vorher']],
  ['v','Wortschatz Berufe','Was heißt „en författare“?',['ein(e) Schriftsteller(in)','ein(e) Lehrer(in)','ein(e) Fahrer(in)','ein(e) Verkäufer(in)']],
  ['v','Wortschatz Schweden','Woher kommt das Dalapferd (dalahäst)?',['aus Dalarna','aus Stockholm','aus Norwegen','aus Lappland']],
  ['v','kung oder konung','„König“ im normalen Sprachgebrauch heißt: ___',['kung','konung','kunga','köning']],
  ['v','man – das Pronomen','Was heißt „I Sverige talar man svenska“?',['In Schweden spricht man Schwedisch.','In Schweden spricht ein Mann Schwedisch.','Schweden spricht nur Schwedisch.','Man spricht über Schweden.']]]},

{id:'bsv1-7',title:'Varifrån kommer du? – Fragen stellen',kann:'Ich kann Fragen mit und ohne Fragewort stellen und Sätze in der richtigen Reihenfolge bauen.',grammar:'Fragewörter und Wortfolge',field:'Fragen stellen',page:'S. 24',
 situation:'Du lernst auf der Volkshochschule deine Zimmernachbarin kennen und stellst ihr viele Fragen: Name, Herkunft, Wohnort, Sprachen',
 dlg:['bsv-d1'],
 regel:'Fragen mit Fragewort beginnen wie im Deutschen mit dem Fragewort, dann folgen Verb und Subjekt: Varifrån kommer du? Ja/Nein-Fragen beginnen mit dem Verb: Talar du svenska? In Aussagesätzen steht zuerst das Subjekt, dann das Verb: Jag bor i Leipzig. „Welche/r/s“ richtet sich nach dem Substantiv: vilken bei en-Wörtern (vilken stad), vilket bei ett-Wörtern (vilket land) und vilka in der Mehrzahl (Vilka är ni? = Wer seid ihr?). Dazu kommen vad (was), vem (wer), var (wo), varifrån (woher) und hur (wie).',
 bsp:[['Varifrån kommer du?','Woher kommst du?'],['Talar du svenska?','Sprichst du Schwedisch?'],['Vilken stad bor du i?','In welcher Stadt wohnst du?'],['Vilket land kommer du från?','Aus welchem Land kommst du?'],['Vilka är ni?','Wer seid ihr?']],
 cards:[['vilken','welche/r (bei en-Wörtern)','Vilken stad bor du i?'],['vilket','welches (bei ett-Wörtern)','Vilket land kommer du från?'],['vilka','welche (Mehrzahl); wer (Mehrzahl)','Vilka språk talar du?'],['varifrån','woher','Varifrån kommer du?'],['var','wo','Var bor du?'],['hur','wie','Hur vet du det?'],['från','aus, von','Jag kommer från Leipzig.'],['i','in','Hon bor i Malmö.'],['på','auf, in, an','Jag bor på rum fyra.'],['också','auch','Jag talar också engelska.'],['bara','nur','Jag talar bara tyska.'],['lite','ein bisschen, wenig','Jag förstår lite svenska.'],['bra','gut','Det är bra!'],['inte','nicht','Jag talar inte danska.']],
 drill:[['mc','___ land kommer du från?',['Vilket','Vilken','Vilka','Vem'],'land ist ein ett-Wort → vilket.'],
  ['mc','___ stad bor du i?',['Vilken','Vilket','Vilka','Var'],'stad ist ein en-Wort → vilken.'],
  ['mc','___ är ni?',['Vilka','Vilken','Vilket','Vad'],'Mehrere Personen: vilka.'],
  ['mc','___ du svenska?',['Talar','Tala','Talare','Du talar'],'Ja/Nein-Frage: Das Verb steht vorn.'],
  ['mc','Varifrån ___?',['kommer du','du kommer','komma du','du komma'],'Nach dem Fragewort: erst Verb, dann Subjekt.'],
  ['mc','___ bor du? – I Leipzig.',['Var','Vad','Vem','Hur'],'Nach dem Ort fragt man mit var.'],
  ['mc','___ heter du? – Micha.',['Vad','Vem','Var','Vilka'],'Nach dem Namen fragt man mit vad.'],
  ['mc','___ är det? – Det är Lisa.',['Vem','Vad','Var','Hur'],'Nach einer Person fragt man mit vem.'],
  ['l','___ vet du det?','wie',['Hur'],''],
  ['l','Jag talar ___ danska.','nicht',['inte'],'inte steht hinter dem Verb.'],
  ['l','Hon kommer ___ Polen.','aus',['från'],''],
  ['l','Jag förstår ___ svenska.','ein bisschen',['lite'],'']],
 check:[['g','vilken, vilket, vilka','___ land bor du i?',['Vilket','Vilken','Vilka','Vem']],
  ['g','vilken, vilket, vilka','___ stad kommer du från?',['Vilken','Vilket','Vilka','Vem']],
  ['g','vilken, vilket, vilka','___ är ni? – Vi är Anna och Erik.',['Vilka','Vilken','Vilket','Var']],
  ['g','Wortfolge in Fragen','Varifrån ___?',['kommer du','du kommer','komma du','du komma']],
  ['g','Ja/Nein-Fragen','___ svenska?',['Talar du','Du talar','Tala du','Talar']],
  ['g','Wortfolge in Aussagesätzen','Welcher Aussagesatz ist richtig?',['Jag bor i Leipzig.','Bor jag i Leipzig.','I jag bor Leipzig.','Jag i Leipzig bor.']],
  ['v','Fragewörter','Was heißt „varifrån“?',['woher','wohin','wo','warum']],
  ['v','Fragewörter','Was heißt „hur“?',['wie','wer','was','wo']],
  ['v','Wortschatz','Was heißt „också“?',['auch','oft','nur','schon']],
  ['v','Wortschatz','Was heißt „bara“?',['nur','bar','gut','sehr']],
  ['v','Fragewörter','„wo“ heißt auf Schwedisch: ___',['var','vad','vem','hur']],
  ['v','Wortschatz','Was heißt „inte“?',['nicht','nichts','nie','noch']]]}
]}],
dialogs:[
 {id:'bsv-d1',title:'Första dagen på kursen',sp:{Elin:'w',Tobias:'m',Sara:'w'},lines:[
  ['Elin','Hej! Jag heter Elin. Vad heter du?','Hallo! Ich heiße Elin. Wie heißt du?'],
  ['Tobias','Hej, Elin! Jag heter Tobias.','Hallo, Elin! Ich heiße Tobias.'],
  ['Elin','Varifrån kommer du, Tobias?','Woher kommst du, Tobias?'],
  ['Tobias','Från Tyskland, från Leipzig. Och du?','Aus Deutschland, aus Leipzig. Und du?'],
  ['Elin','Jag är svensk. Jag bor i Uppsala.','Ich bin Schwedin. Ich wohne in Uppsala.'],
  ['Tobias','Bor du här på skolan?','Wohnst du hier an der Schule?'],
  ['Elin','Ja, i rum fyra.','Ja, in Zimmer vier.'],
  ['Tobias','Jag bor i rum sex.','Ich wohne in Zimmer sechs.',1],
  ['Sara','God morgon! Vilka är ni?','Guten Morgen! Wer seid ihr?'],
  ['Elin','Hej! Vi är Elin och Tobias.','Hallo! Wir sind Elin und Tobias.'],
  ['Sara','Jag heter Sara. Jag kommer från Norge.','Ich heiße Sara. Ich komme aus Norwegen.'],
  ['Tobias','Talar du svenska, Sara?','Sprichst du Schwedisch, Sara?'],
  ['Sara','Ja, och norska förstås. Förstår du norska?','Ja, und natürlich Norwegisch. Verstehst du Norwegisch?'],
  ['Tobias','Nej, bara lite.','Nein, nur ein bisschen.'],
  ['Sara','Det gör inget! Vi ses!','Macht nichts! Wir sehen uns!'],
  ['Elin','Hej då!','Tschüs!']]},
 {id:'bsv-d2',title:'På bryggan',sp:{Johan:'m',Micha:'m'},lines:[
  ['Johan','Tjena!','Hallo!'],
  ['Micha','Hej!','Hallo!'],
  ['Johan','Jag heter Johan. Vem är du?','Ich heiße Johan. Wer bist du?'],
  ['Micha','Jag heter Micha. Jag är tysk.','Ich heiße Micha. Ich bin Deutscher.'],
  ['Johan','Aha! Varifrån i Tyskland?','Aha! Woher in Deutschland?'],
  ['Micha','Från Leipzig. Vi har en stor sjö där.','Aus Leipzig. Wir haben dort einen großen See.'],
  ['Johan','Och du seglar, va?','Und du segelst, oder?'],
  ['Micha','Ja! Och du? Seglar du också?','Ja! Und du? Segelst du auch?'],
  ['Johan','Ja, förstås! Talar du svenska?','Ja, natürlich! Sprichst du Schwedisch?'],
  ['Micha','Lite. Jag går en svenskkurs.','Ein bisschen. Ich mache einen Schwedischkurs.'],
  ['Johan','Du talar bra!','Du sprichst gut!'],
  ['Micha','Tack! Hej då, Johan!','Danke! Tschüs, Johan!'],
  ['Johan','Ha det bra! Vi ses!','Mach’s gut! Wir sehen uns!']]},
 {id:'bsv-d3',title:'Ett litet Skandinavienquiz',sp:{Karin:'w',Erik:'m'},lines:[
  ['Karin','Vilken stad är Norges huvudstad?','Welche Stadt ist Norwegens Hauptstadt?'],
  ['Erik','Det är Oslo.','Das ist Oslo.'],
  ['Karin','Rätt! Och Danmarks huvudstad?','Richtig! Und Dänemarks Hauptstadt?'],
  ['Erik','Köpenhamn, förstås.','Kopenhagen, natürlich.'],
  ['Karin','Vilket djur är stort och bor i skogen?','Welches Tier ist groß und lebt im Wald?'],
  ['Erik','En älg!','Ein Elch!'],
  ['Karin','Rätt igen! Vilka språk talar man i Finland?','Wieder richtig! Welche Sprachen spricht man in Finnland?'],
  ['Erik','Finska och svenska.','Finnisch und Schwedisch.'],
  ['Karin','Bra! Du vet mycket.','Gut! Du weißt viel.'],
  ['Erik','Tack! Jag läser en bok om Skandinavien.','Danke! Ich lese ein Buch über Skandinavien.']]}
]};

const bookSlug=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const bookUnits=()=>BOOK_SV.lessons.flatMap(L=>[...L.units.map(u=>({...u,lesson:L})),{...L.test,lesson:L,test:true}]);
const bookTpl=uidv=>bookUnits().find(u=>u.id===uidv);
// Für Übung und Check: feste Aufgaben aus dem Buchkurs statt KI (geht offline, passt genau zur Lektion)
function bookUnit(cid,uidv){if(cid!==BOOK_SV.id)return null;const t=bookTpl(uidv);if(!t)return null;
 const mkCheck=list=>list.map(([art,thema,q,opts])=>({lvl:'A1',art:art==='v'?'wortschatz':'grammatik',thema,q,opts:opts.slice(),a:0}));
 if(t.test){const pool=t.lesson.units.flatMap(u=>shuffle(mkCheck(u.check)).slice(0,2));return {check:shuffle(pool).slice(0,12)}}
 const aufgaben=shuffle(t.drill.slice()).slice(0,8).map(x=>x[0]==='mc'?{typ:'mc',frage:x[1],opts:x[2].slice(),a:0,erkl:x[3]||''}:{typ:'luecke',frage:x[1],hinweis:x[2],loesungen:[x[3].slice()],erkl:x[4]||''});
 return {drill:{regel:t.regel,beispiele:t.bsp.slice(0,3).map(b=>b[0]),aufgaben},check:shuffle(mkCheck(t.check)).slice(0,10)}}

// Kurs, Etappen-Sets und Dialoge ins Profil legen bzw. auf den neuesten Stand bringen – Fortschritt bleibt
function ensureBook(){try{
 const p=curProf();if(p&&p.kid)return;const L=BOOK_SV.lang;
 const wants=activeLang()===L||studyLangs().includes(L);if(!wants)return;
 db.courses=db.courses||[];db.dialogs=db.dialogs||[];let changed=false;
 if(!(db.deleted[BOOK_SV.id]>0)){
  let c=db.courses.find(x=>x.id===BOOK_SV.id);
  if(!c){c={id:BOOK_SV.id,book:true,title:BOOK_SV.title,lang:L,from:'0',to:'A1',goal:BOOK_SV.goal,min:20,created:now(),upd:now(),units:[],bv:0};db.courses.push(c);changed=true}
  if(c.bv!==BOOK_SV.v||c.units.length!==bookUnits().length||c.units.some(u=>u.kind!=='exam'&&(!u.setId||!getSet(u.setId)))){
   const tpl=bookUnits();const old=new Map(c.units.map(u=>[u.id,u]));
   c.units=tpl.map((t,i)=>{let u=old.get(t.id);
    if(t.test){u=u||{id:t.id,status:'locked',score:null};Object.assign(u,{n:i+1,kind:'exam',ltest:true,chapter:t.lesson.title,title:t.title,kann:`Ich beherrsche ${t.lesson.title.split('·')[0].trim()}.`,grammar:'',field:'',lvl:'A1'});return u}
    u=u||{id:t.id,status:'locked',setId:null,lessonRead:false,drillOk:false,talked:false,score:null};
    Object.assign(u,{n:i+1,kind:'lesson',chapter:t.lesson.title,title:t.title,kann:t.kann,grammar:t.grammar,field:t.field,situation:t.situation,lvl:'A1',page:t.page,
     lesson:{regel:t.regel,bsp:t.bsp.map(([b,de])=>({b,de}))}});
    const sid='bsv-set-'+t.id;let s=getSet(sid);
    if(!s&&!(db.deleted[sid]>0)){s={id:sid,title:`${i+1}. ${t.title}`,l1:L,l2:'de-DE',best:null,upd:now(),cards:[],course:c.id,unit:t.id};db.sets.push(s)}
    if(s){s.title=`${i+1}. ${t.title}`;const have=new Map(s.cards.map(k=>[k.id,k]));
     t.cards.forEach(([w,d,ex])=>{const id='bsv-'+bookSlug(w),k=have.get(id);if(k)Object.assign(k,{t:w,d,ex});else s.cards.push({...blank(),id,t:w,d,ex})});s.upd=now();u.setId=s.id}
    return u});
   // Erste nicht geschaffte Etappe öffnen, wenn alles davor geschafft ist (auch für neu angehängte Lektionen)
   const firstOpen=c.units.findIndex(u=>u.status!=='done');if(firstOpen>=0&&c.units.slice(0,firstOpen).every(u=>u.status==='done')&&c.units[firstOpen].status==='locked')c.units[firstOpen].status='open';
   c.bv=BOOK_SV.v;c.title=BOOK_SV.title;c.to='A1';c.book=true;c.upd=now();changed=true}}
 BOOK_SV.dialogs.forEach(T=>{if(db.deleted[T.id]>0)return;let d=db.dialogs.find(x=>x.id===T.id);
  if(d&&(d.edited||d.bv===BOOK_SV.v))return;
  const lines=T.lines.map(([sp,t,de,br])=>br?{sp,t,de,br:true}:{sp,t,de});
  if(!d){d={id:T.id,sp:{}};db.dialogs.push(d)}
  Object.assign(d,{title:T.title,lang:L,lines,book:true,bv:BOOK_SV.v,upd:now()});
  Object.entries(T.sp).forEach(([n,g])=>{d.sp[n]=d.sp[n]||{g}});changed=true});
 if(changed){db.fresh=false;save()}}catch(e){console.warn('Buchkurs',e)}}

// Zusätze in der Lektion einer Buch-Etappe: Seite im Buch, eigene Dialoge, Buchdialog per Foto
function bookExtras(c,u){if(!c||!c.book)return '';const t=bookTpl(u.id);if(!t)return '';let h='';
 if(t.page)h+=`<p class="hint">📖 Im Buch: ${esc(t.page)}</p>`;
 const ds=(t.dlg||[]).map(id=>(db.dialogs||[]).find(d=>d.id===id)).filter(Boolean);
 const own=u.dlgBook&&(db.dialogs||[]).find(d=>d.id===u.dlgBook);
 if(ds.length||t.bookDlg)h+=`<div class="btn-row">${ds.map(d=>`<button class="btn sm" data-act="bk-dlg" data-id="${d.id}">${ICON.dlg} Dialog: ${esc(d.title)}</button>`).join('')}
  ${t.bookDlg?(own?`<button class="btn sm" data-act="bk-dlg" data-id="${own.id}">${ICON.dlg} Buchdialog</button>`:aiOK()?`<button class="btn sm" data-act="bk-photo" ${learnOffline()?'disabled':''}>${ICON.cam} Buchdialog (${esc(t.bookDlg.page)}) abfotografieren</button>`:''):''}</div>`;
 return h}
Object.assign(acts,{
 'bk-dlg':b=>{const c=getCourse(view.id),u=unitOf(c,view.uid);dlgOpen(b.dataset.id,c&&u?{id:c.id,uid:u.id}:null)},
 'bk-photo':()=>{const c=getCourse(view.id),u=unitOf(c,view.uid),t=u&&bookTpl(u.id);if(!t||!t.bookDlg)return;
  go('dialog',{G:{mode:'edit',id:null,lang:c.lang,title:t.bookDlg.title,text:'',extra:{},busy:false,err:'',ret:{id:c.id,uid:u.id},link:{id:c.id,uid:u.id}}});
  setTimeout(()=>{try{dlgPick.click()}catch(e){}},60)}
});
ensureBook();
