// Teilabschnitte (Kapitel) der Epochen – ein wachsender Baum.
// id, ue = übergeordnet (Epochen-id oder Kapitel-id), n = Titel, d = Zeitraum,
// t = Text (Absätze), k = Widerlegt & umstritten [Verbreitete Annahme, Forschungsbefund],
// q = Belege aus der Fachliteratur der Datenbank ("Autor Jahr", wird verlinkt)
var KAPITEL = [
// ---------- Ur- und Frühgeschichte ----------
{ id: "altsteinzeit", ue: "urgeschichte", n: "Altsteinzeit: Jäger und Sammler", d: "ca. 2,6 Mio. – 10.000 v. Chr.",
  t: [
    "Die Altsteinzeit umfasst mehr als 99 Prozent der Menschheitsgeschichte. Mehrere Menschenarten lebten in dieser Zeit nebeneinander und nacheinander: Homo erectus verließ als erste Afrika, in Europa entwickelten sich die Neandertaler, und vor rund 300.000 Jahren erscheint in Afrika der anatomisch moderne Mensch, Homo sapiens. Gemeinsam ist allen die Lebensweise in kleinen, beweglichen Gruppen, die sich von der Jagd, vom Fischfang und vom Sammeln wilder Pflanzen ernährten.",
    "Werkzeuge sind die wichtigste Quelle dieser Zeit. Aus einfachen Geröllgeräten wurden Faustkeile und später fein retuschierte Klingen. Feuer, Kleidung aus Fellen und Zelte ermöglichten das Überleben auch in den Kaltzeiten, in denen weite Teile Nordeuropas vergletschert waren.",
    "Mit dem Homo sapiens in Europa beginnt vor gut 40.000 Jahren eine Blüte von Kunst und Musik. Auf der Schwäbischen Alb fanden Archäologen Elfenbeinfiguren und Flöten aus Vogelknochen und Mammutelfenbein, die zu den ältesten Musikinstrumenten der Welt gehören. Höhlenbilder wie in Chauvet und Lascaux zeigen Tiere mit großer Beobachtungsgabe.",
    "Das Bild der Neandertaler hat sich grundlegend gewandelt. Neue genetische und archäologische Befunde zeigen, dass sie im Verhalten kaum weniger komplex waren als ihre Zeitgenossen in Afrika [[Roebroeks & Soressi 2016]]. In Georgien jagten Neandertaler und moderne Menschen mit weitgehend gleichen Taktiken [[Adler u. a. 2006]].",
    "Die frühesten bekannten modernen Menschen Europas, gefunden in der Bacho-Kiro-Höhle in Bulgarien und rund 45.000 Jahre alt, hatten wenige Generationen zuvor Neandertaler unter ihren Vorfahren; Vermischung war wohl häufig [[Hajdinjak u. a. 2021]]."
  ],
  k: [
    ["Steinzeitmenschen waren primitive Höhlenbewohner.", "Höhlen dienten vor allem als Rast- und Kultplätze; gewohnt wurde oft in Zelten und Hütten im Freien. Kunst, Musik und Bestattungen zeigen ein reiches geistiges Leben."],
    ["Neandertaler und moderne Menschen hatten nichts miteinander zu tun.", "Genetische Studien zeigen, dass sich beide Gruppen vermischt haben: Menschen außerhalb Afrikas tragen etwa ein bis zwei Prozent Neandertaler-Erbgut."]
  ],
  q: ["Conard 2009", "Praxmarer 2019", "Roebroeks & Soressi 2016", "Adler u. a. 2006", "Hajdinjak u. a. 2021"] },
{ id: "jungsteinzeit", ue: "urgeschichte", n: "Jungsteinzeit: Die ersten Bauern", d: "ca. 9500 – 2200 v. Chr.",
  t: [
    "Nach dem Ende der letzten Eiszeit begannen Menschen im Fruchtbaren Halbmond, wilde Getreide wie Emmer und Gerste anzubauen und Schafe, Ziegen und Rinder zu halten. Diese Neolithische Revolution vollzog sich nicht über Nacht, sondern über Jahrtausende, und sie geschah unabhängig voneinander an mehreren Orten der Welt, etwa auch in China, Mittelamerika und Neuguinea.",
    "Die Sesshaftigkeit veränderte alles: Es entstanden Dörfer, Vorräte und Besitz, Keramik und geschliffene Steinbeile. Göbekli Tepe in Anatolien zeigt, dass Menschen schon vor dem Ackerbau gewaltige Kultanlagen errichteten – vielleicht war gemeinsames Ritual sogar ein Antrieb für die neue Lebensweise.",
    "Nach Mitteleuropa kam die bäuerliche Lebensweise um 5500 v. Chr. mit den Bandkeramikern. Erbgutanalysen zeigen, dass sie überwiegend von Bauern aus Anatolien abstammten, die sich mit den einheimischen Jägern und Sammlern nur langsam vermischten. Um 2500 v. Chr. brachten Einwanderer aus der Steppe ein weiteres Erbe – möglicherweise auch indoeuropäische Sprachen.",
    "Die Landwirtschaft entstand nicht in einem einzigen Kerngebiet. Im Fruchtbaren Halbmond wurden Pflanzen und Tiere etwa gleichzeitig und an vielen Orten domestiziert, teils mehrfach bei derselben Art; ihre Bewirtschaftung reicht mindestens 11.500 Jahre zurück [[Zeder 2011]]. Alte DNA zeigt, dass die frühen Bauern Europas direkt von neolithischen Bauern der Ägäis und Anatoliens abstammen [[Hofmanová u. a. 2016]].",
    "Der Ackerbau brachte kein stetiges Wachstum: In Mittel- und Nordwesteuropa folgte auf einen Bevölkerungsboom nach seiner Einführung jeweils ein regionaler Zusammenbruch, ohne dass ein Zusammenhang mit dem Klima nachweisbar ist [[Shennan u. a. 2013]]."
  ],
  k: [
    ["Mit dem Ackerbau wurde das Leben besser.", "Frühe Bauern waren oft kleiner und kränker als Jäger und Sammler: einseitige Ernährung, mehr harte Arbeit und Seuchen durch dichtes Zusammenleben. Der Vorteil lag in der größeren Zahl der Menschen, nicht im besseren Leben des Einzelnen."],
    ["Die Landwirtschaft verbreitete sich, weil Jäger und Sammler sie übernahmen.", "In Europa breitete sie sich vor allem durch zuwandernde Bauern aus, wie alte DNA belegt; die einheimischen Gruppen wurden erst allmählich einbezogen."]
  ],
  q: ["Lazaridis 2016", "Marchi 2022", "Matranga 2024", "Haak 2015", "Zeder 2011", "Hofmanová u. a. 2016", "Shennan u. a. 2013"] },
{ id: "metallzeiten", ue: "urgeschichte", n: "Kupfer-, Bronze- und Eisenzeit in Europa", d: "ca. 4500 v. Chr. – Christi Geburt",
  t: [
    "Mit der Verarbeitung von Kupfer begann in Europa eine neue Zeit. Die Gletschermumie Ötzi trug um 3300 v. Chr. ein Beil mit Kupferklinge. Ab etwa 2200 v. Chr. setzte sich Bronze durch, eine Legierung aus Kupfer und Zinn. Da Zinn selten war, entstanden weitreichende Handelsnetze, und mit ihnen eine Oberschicht, die Metall und Handel kontrollierte – sichtbar in reich ausgestatteten Fürstengräbern.",
    "Ein herausragender Fund ist die Himmelsscheibe von Nebra (um 1600 v. Chr.), die älteste bekannte konkrete Darstellung astronomischer Erscheinungen. Ab etwa 800 v. Chr. folgte die Eisenzeit: Eisenerz war fast überall verfügbar, Werkzeuge und Waffen wurden billiger. In Mitteleuropa entstanden die Kulturen der Hallstatt- und der Latènezeit, die man oft mit den Kelten verbindet – mit befestigten Städten (Oppida), Münzen und Kunsthandwerk, bis Rom große Teile davon eroberte.",
    "Die Bronze ist älter als gedacht: Im serbischen Pločnik fand sich Zinnbronzefolie aus der Mitte des 5. Jahrtausends v. Chr., rund 1500 Jahre früher als die bis dahin ältesten Zinnbronzen im Nahen Osten [[Radivojević u. a. 2013]]. Die Forschung zur Herkunft von Kupfer und Zinn achtet inzwischen auch auf Recycling; das Horten von Bronze erscheint als typisch europäisches Phänomen [[Radivojević u. a. 2018]].",
    "Reiche Frauengräber der Eisenzeit wurden lange von männlich geprägten Vorurteilen gedeutet. Bettina Arnold zeigt, dass sie auf soziale und wirtschaftliche Macht von Frauen hinweisen und sich die Geschlechterverhältnisse am Übergang von der Hallstatt- zur Latènezeit wandelten [[Arnold 1995]]."
  ],
  k: [
    ["Die Kelten waren ein einheitliches Volk.", "„Kelten“ ist eine Sammelbezeichnung antiker Autoren und moderner Forschung für viele Gruppen mit ähnlicher Kultur und verwandten Sprachen, nicht für ein Volk oder einen Staat."]
  ],
  q: ["Radivojević u. a. 2013", "Radivojević u. a. 2018", "Arnold 1995"] },
// ---------- Frühe Hochkulturen ----------
{ id: "mesopotamien", ue: "hochkulturen", n: "Mesopotamien: Städte, Schrift, Gesetze", d: "ca. 3500 – 539 v. Chr.",
  t: [
    "Im „Zweistromland“ zwischen Euphrat und Tigris entstanden die ersten Städte der Welt. Uruk zählte um 3000 v. Chr. wohl mehrere zehntausend Einwohner. Bewässerungskanäle machten die trockene Ebene fruchtbar und erforderten Organisation: Tempel und Paläste verwalteten Felder, Vorräte und Arbeitskräfte.",
    "Aus dieser Verwaltung entstand die Schrift. Zunächst waren es Zählmarken und Bildzeichen auf Tontafeln, aus denen sich die Keilschrift entwickelte. Sie wurde für Sumerisch, Akkadisch und viele weitere Sprachen genutzt und hielt Wirtschaftsnotizen ebenso fest wie Briefe, Gebete und Dichtung wie das Gilgamesch-Epos.",
    "Politisch wechselten sich Stadtstaaten und Großreiche ab: das Reich von Akkad, Babylon unter Hammurapi, dessen Gesetzesstele heute im Louvre steht, später die Assyrer und das Neubabylonische Reich. 539 v. Chr. eroberte der Perserkönig Kyros Babylon.",
    "Die ersten Städte entstanden in einer sich wandelnden Umwelt. Als sich der nacheiszeitliche Meeresspiegelanstieg verlangsamte, entstanden am Persischen Golf reiche Feuchtgebiete; hohe Grundwasserstände förderten frühe Bewässerung, und mit zunehmender Trockenheit wuchs der Druck zur Zentralisierung [[Kennett & Kennett 2006]].",
    "Der Codex Hammurabi war nur ein Teil einer reichen Rechtskultur. Schrift und Recht entwickelten sich gemeinsam und schufen Prinzipien von Autorität, Präzedenz und Dokumentation [[Charpin & Todd 2010]]. Der Codex stand in einer Tradition von Schreibern, die ihr juristisches Können an überlieferten Fällen zeigten, und wirkte bis ins biblische und hethitische Recht [[Barmash 2020]]."
  ],
  k: [
    ["Die Schrift wurde erfunden, um Literatur aufzuschreiben.", "Die frühesten Texte sind fast ausschließlich Verwaltungsaufzeichnungen über Getreide, Vieh und Arbeitskräfte; Literatur kam erst Jahrhunderte später hinzu."],
    ["Der Codex Hammurapi war ein Gesetzbuch, nach dem Richter urteilten.", "Ob die Stele als geltendes Recht angewandt wurde, ist umstritten; viele Forscher sehen in ihr eher eine Darstellung des gerechten Königs."]
  ],
  q: ["Kelley 2024", "Matthews 2018", "Kennett & Kennett 2006", "Charpin & Todd 2010", "Barmash 2020"] },
{ id: "altes-aegypten", ue: "hochkulturen", n: "Das Alte Ägypten", d: "ca. 3100 – 30 v. Chr.",
  t: [
    "Die jährliche Nilflut brachte fruchtbaren Schlamm und machte Ägypten zum Getreidespeicher der Antike. Um 3100 v. Chr. wurde das Land unter einem König geeint; der Pharao galt als Garant der göttlichen Weltordnung (Maat). Die Geschichte gliedert man in das Alte, Mittlere und Neue Reich, getrennt von Zwischenzeiten mit zerfallender Zentralmacht.",
    "Im Alten Reich entstanden die Pyramiden von Gizeh, im Neuen Reich herrschten Pharaonen wie Hatschepsut, Echnaton und Ramses II. über ein Reich, das bis nach Syrien und Nubien reichte. Schreiber, Priester und Beamte trugen den Staat; Hieroglyphen, später die vereinfachte hieratische und demotische Schrift, hielten Wissen fest.",
    "Nach Perserherrschaft und der Eroberung durch Alexander regierten die griechischen Ptolemäer. Mit dem Tod Kleopatras VII. wurde Ägypten 30 v. Chr. römisch. Die Hieroglyphen konnten erst 1822 durch Jean-François Champollion mithilfe des Steins von Rosette wieder entziffert werden.",
    "Die Entstehung des ägyptischen Staates verlief nicht geradlinig. Neue Grabungen im Sudan und im Nildelta zeigen eine „synkopierte“ Entwicklung mit Phasen politischen Experimentierens zwischen etwa 4500 und 3000 v. Chr. [[Stevenson 2016]]. Eine Radiokarbon-Chronologie aus 211 Messungen datiert den Beginn des Neuen Reiches auf 1570 bis 1544 v. Chr. und die Regierung Djosers auf 2691 bis 2625 v. Chr., früher als manche historischen Schätzungen [[Bronk Ramsey u. a. 2010]].",
    "Juan Carlos Moreno García widerspricht dem Bild eines stabilen, konservativen und einzigartigen Pharaonenstaates: Ägypten glich anderen Gesellschaften der Bronze- und Eisenzeit, und die Macht des Königs war durch Provinzpotentaten und wohlhabende Nicht-Eliten begrenzt [[Moreno García 2020]]."
  ],
  k: [
    ["Die Pyramiden wurden von Sklaven gebaut.", "Ausgrabungen von Arbeitersiedlungen und Gräbern in Gizeh zeigen organisierte, versorgte Arbeitertrupps, die ehrenvoll bestattet wurden. Viele leisteten wohl Dienstpflicht, aber sie waren keine Sklaven im heutigen Sinn."],
    ["Ägypten war ein Jahrtausende lang unveränderter Staat.", "Staatlichkeit schwankte stark zwischen Zentralreich, Teilreichen und Fremdherrschaft; Kontrolle über Handel und Güterströme war entscheidend."]
  ],
  q: ["Moreno García 2023", "Stevenson 2016", "Bronk Ramsey u. a. 2010", "Moreno García 2020"] },
{ id: "bronzezeit-kollaps", ue: "hochkulturen", n: "Der Zusammenbruch um 1200 v. Chr.", d: "ca. 1250 – 1100 v. Chr.",
  t: [
    "In der späten Bronzezeit war der östliche Mittelmeerraum eng vernetzt: Ägypten, das Hethiterreich, Babylon, Assyrien, die mykenischen Paläste Griechenlands und Handelsstädte wie Ugarit tauschten Gesandte, Geschenke, Kupfer und Zinn. Innerhalb weniger Jahrzehnte um 1200 v. Chr. brach dieses System weitgehend zusammen. Das Hethiterreich verschwand, Ugarit wurde zerstört, die mykenischen Paläste gingen unter, Ägypten wehrte sich nur mühsam gegen die „Seevölker“.",
    "Die Ursachen sind bis heute umstritten. Pollen aus dem See Genezareth und Daten aus Zypern belegen eine lange Dürrephase; Texte berichten von Hungersnöten. Dazu kamen wohl Erdbeben, innere Konflikte, Wanderbewegungen und der Zerfall der Handelsnetze. Netzwerkmodelle legen nahe, dass erst das Zusammentreffen mehrerer Störungen das ganze System kippen ließ. Aus den Trümmern entstanden in der Eisenzeit neue Ordnungen – Phönizier, Israel, später die griechische Polis.",
    "Binnen weniger Jahrzehnte verschwanden Mykener, Hethiter und andere Reiche samt Schrift und Monumentalarchitektur. Eric Cline sieht dahinter mehrere verknüpfte Ausfälle, von Invasionen über Erdbeben und Dürre bis zum Abreißen der Handelswege; gerade die gegenseitige Abhängigkeit der „globalisierten“ Reiche beschleunigte den Zusammenbruch [[Cline 2014]].",
    "Pollen aus dem See Genezareth zeigen um 1250 bis 1100 v. Chr. die trockenste Phase der gesamten Bronze- und Eisenzeit [[Langgut u. a. 2013]]. Bernard Knapp und Sturt Manning warnen dennoch vor einfachen Klimaerklärungen und überpräzisen Chronologien; eine einzige Ursache für alle Veränderungen gibt es nicht [[Knapp & Manning 2015]]."
  ],
  k: [
    ["Die Seevölker haben die Reiche zerstört.", "Die Seevölker waren eher Symptom als alleinige Ursache. Die Forschung sieht ein Bündel von Faktoren aus Klima, Hunger, Erdbeben, Krieg und Systemzusammenbruch; ein einzelner Auslöser ist nicht nachweisbar."]
  ],
  q: ["Knapp 2015", "Kaniewski 2013", "Langgut 2013", "Cline 2014", "Langgut u. a. 2013", "Knapp & Manning 2015"] },
// ---------- Antike ----------
{ id: "griechenland-klassik", ue: "antike", n: "Griechenland: Polis, Demokratie und Philosophie", d: "ca. 800 – 338 v. Chr.",
  t: [
    "Nach den „Dunklen Jahrhunderten“ entstanden in Griechenland Hunderte unabhängiger Stadtstaaten (Poleis). Sie gründeten Kolonien von Spanien bis zum Schwarzen Meer, teilten Sprache, Götter und die Olympischen Spiele, waren politisch aber oft verfeindet. Sparta setzte auf ein Kriegerbürgertum, Athen auf Seehandel und Flotte.",
    "In Athen schufen die Reformen Solons und vor allem des Kleisthenes (508/507 v. Chr.) die Demokratie: Die männlichen Bürger entschieden in der Volksversammlung über Krieg, Gesetze und Finanzen; viele Ämter wurden ausgelost. Frauen, Fremde und Sklaven blieben ausgeschlossen. Nach den Siegen über die Perser erlebte Athen unter Perikles seine Blüte mit dem Parthenon, mit Tragödie und Komödie.",
    "Philosophen wie Sokrates, Platon und Aristoteles fragten nach Gerechtigkeit, Erkenntnis und der besten Staatsform; Historiker wie Herodot und Thukydides begründeten die Geschichtsschreibung. Der Peloponnesische Krieg (431–404 v. Chr.) schwächte die Poleis, 338 v. Chr. unterwarf sie Philipp II. von Makedonien.",
    "Warum war das demokratische Athen so erfolgreich? Josiah Ober sieht den Schlüssel darin, wie die Polis das Wissen ihrer Bürger sammelte und nutzte; der Nutzen der Beteiligung überwog ihre Kosten bei weitem [[Ober 2008]]. Die griechische Wirtschaft lässt sich heute als eigenständiges System mit Märkten, Geld, Kredit und Fernhandel untersuchen, mit der Polis als wichtigster Institution [[Bresson & Rendall 2015]].",
    "Die klare Dreiteilung in Bürger, Metöken und Sklaven ist zu einfach: Deborah Kamen unterscheidet im klassischen Athen zehn Statusgruppen, deren Grenzen durchlässiger waren, als die Athener selbst zugaben [[Kamen 2013]]."
  ],
  k: [
    ["Athen war eine Demokratie im heutigen Sinn.", "Nur ein kleiner Teil der Bevölkerung, die erwachsenen männlichen Bürger, hatte politische Rechte; Sklaverei war Grundlage der Wirtschaft. Zugleich war die direkte Beteiligung der Bürger viel stärker als in heutigen Demokratien."],
    ["Die antiken Statuen waren weiß.", "Farbreste und naturwissenschaftliche Analysen zeigen, dass Skulpturen und Tempel ursprünglich bunt bemalt waren."]
  ],
  q: ["Tridimas 2011", "Ober 2008", "Bresson & Rendall 2015", "Kamen 2013"] },
{ id: "hellenismus", ue: "antike", n: "Alexander und der Hellenismus", d: "336 – 30 v. Chr.",
  t: [
    "Alexander der Große eroberte in elf Jahren das Perserreich von Kleinasien bis an den Indus. Nach seinem Tod 323 v. Chr. teilten seine Generäle, die Diadochen, das Reich unter sich: Die Ptolemäer herrschten in Ägypten, die Seleukiden in Syrien und Mesopotamien, die Antigoniden in Makedonien.",
    "In den neuen Städten, allen voran Alexandria mit seiner berühmten Bibliothek, verbanden sich griechische und orientalische Kultur. Griechisch wurde zur gemeinsamen Sprache (Koine) des östlichen Mittelmeers. Gelehrte wie Euklid, Archimedes und Eratosthenes – der den Erdumfang erstaunlich genau berechnete – machten die Epoche zu einer Blütezeit der Wissenschaft. Sie endete, als Rom die Königreiche nacheinander eroberte, zuletzt Ägypten 30 v. Chr.",
    "Aus Sicht der Besiegten hing der Widerstand gegen Alexander von früheren Beziehungen zu Makedonien oder Persien und von der Lage vor Ort ab; seine übermäßige Gewalt erwies sich als wirkungslos und kontraproduktiv [[Heckel 2020]]. Nach seinem Tod legten die Diadochen kleinere Siedlungen zu großen Städten zusammen; aus der zersplitterten Welt der Polis wurde ein urbanes Städtenetz, an dessen Entstehung lokale Akteure aktiv mitwirkten [[Boehm 2018]].",
    "Die Reiche der Ptolemäer und Seleukiden waren nicht durch ethnische Konflikte geschwächt, wie oft angenommen. Sie integrierten ihre vielfältigen Bevölkerungen mindestens so erfolgreich wie später Rom, weil sie lokale Eliten in Verwaltung und Heer einbanden [[Fischer-Bovet 2015]]."
  ],
  k: [
    ["Alexander wollte die Völker bewusst verschmelzen.", "Ob hinter Massenhochzeiten und persischem Hofzeremoniell ein Versöhnungsprogramm stand oder vor allem Machtpolitik, ist in der Forschung umstritten."]
  ],
  q: ["Heckel 2020", "Boehm 2018", "Fischer-Bovet 2015"] },
{ id: "roemische-republik", ue: "antike", n: "Die Römische Republik", d: "509 – 27 v. Chr.",
  t: [
    "Nach der Vertreibung der Könige regierten in Rom jährlich gewählte Beamte, allen voran zwei Konsuln, beraten vom Senat, in dem die erfahrenen Amtsträger saßen. Die Volksversammlungen wählten Beamte und beschlossen Gesetze, doch die Stimmen der Wohlhabenden zählten mehr. In den Ständekämpfen erstritten die Plebejer Zugang zu Ämtern und eigene Volkstribune.",
    "Rom unterwarf Italien und besiegte in den Punischen Kriegen Karthago. Bis 133 v. Chr. beherrschte es den ganzen Mittelmeerraum. Der Reichtum aus den Provinzen verschärfte die sozialen Gegensätze; die Reformversuche der Gracchen endeten in Gewalt. Ehrgeizige Feldherren wie Marius, Sulla, Pompeius und Caesar stützten sich auf ihre Heere. In den Bürgerkriegen zerbrach die Republik; Caesars Adoptivsohn Octavian beendete sie als Augustus.",
    "Die Republik hinterließ Begriffe und Institutionen, die bis heute fortwirken: Senat, Veto, Diktatur, Republik selbst, und ein Rechtsdenken, auf dem das europäische Recht aufbaut.",
    "War die Römische Republik eine Demokratie? Seit den 1980er-Jahren wurde die Rolle des souveränen Volkes stark betont. Karl-Joachim Hölkeskamp hält dagegen an einer überwiegend aristokratischen Ordnung fest, geprägt von Senatsadel, Wettbewerb und symbolischer Politik [[Hölkeskamp 2010]]. Henrik Mouritsen untersucht, wie die Volksversammlungen tatsächlich funktionierten und wie das System schließlich der Monarchie wich [[Mouritsen 2017]].",
    "Die verbreitete Annahme, die freie Bevölkerung Italiens sei im letzten Jahrhundert der Republik geschrumpft, hält Luuk de Ligt für unhaltbar; das frühkaiserzeitliche Italien hatte wohl etwa sechs Millionen Einwohner [[de Ligt 2012]]."
  ],
  k: [
    ["Die Republik war eine Demokratie.", "Die Forschung streitet darüber. Eine Richtung betont die Macht der Volksversammlungen, die herrschende Lehre sieht eine von der Nobilität, einer kleinen Elite von Familien, dominierte politische Kultur."]
  ],
  q: ["Hölkeskamp 2010", "Mouritsen 2017", "Hölkeskamp 2010", "de Ligt 2012"] },
{ id: "kaiserzeit", ue: "antike", n: "Die Römische Kaiserzeit", d: "27 v. Chr. – 284 n. Chr.",
  t: [
    "Augustus wahrte die Formen der Republik, hielt aber die entscheidende Macht über Heer, Provinzen und Finanzen in seiner Hand. Unter ihm und seinen Nachfolgern erlebte das Reich rund zwei Jahrhunderte relativen Friedens, die Pax Romana. Straßen, Städte mit Bädern, Amphitheatern und Wasserleitungen, ein einheitliches Münz- und Rechtssystem verbanden Britannien und Syrien, Nordafrika und den Rhein.",
    "Im 2. Jahrhundert erreichte das Reich unter Trajan seine größte Ausdehnung. 212 erhielten fast alle freien Bewohner das Bürgerrecht. Doch Seuchen wie die Antoninische Pest, Druck an den Grenzen und rasch wechselnde Soldatenkaiser stürzten das Reich im 3. Jahrhundert in eine tiefe Krise. Klimadaten zeigen, dass die günstigen Bedingungen der frühen Kaiserzeit zu dieser Zeit endeten.",
    "Im Prinzipat erreichte das Reich seine größte Ausdehnung. Peter Garnsey und Richard Saller fragen, wie das riesige Gebiet trotz großer Ungleichheit und hoher Sterblichkeit zusammengehalten wurde und wie weit sich Roms Untertanen seiner Herrschaft widersetzten [[Garnsey & Saller 2014]]. Das Konzept der „Romanisierung“ beschreibt nach Jane Webster gut, wie Provinzeliten römische Symbole übernahmen, nicht aber die Mehrheit der Bevölkerung; sie spricht von „Kreolisierung“, bei der Identitäten nach der Eroberung „von unten“ ausgehandelt wurden [[Webster 2001]].",
    "Die Wirtschaft der Kaiserzeit lässt sich sogar im Grönlandeis ablesen: Die europäischen Bleiemissionen aus dem Silberbergbau erreichten unter dem Römischen Reich ihr Maximum und brachen zeitgleich mit zwei großen Seuchen im 2. und 3. Jahrhundert ein; zugleich sank der Silbergehalt der Münzen [[McConnell u. a. 2018]]."
  ],
  k: [
    ["Die Römer waren dekadent und verfielen moralisch.", "Diese Deutung stammt aus der antiken Moralkritik und wurde lange übernommen; heute erklärt die Forschung Krisen mit Militär, Finanzen, Seuchen, Klima und Grenzdruck."]
  ],
  q: ["McCormick 2012", "Zonneveld 2024", "Garnsey & Saller 2014", "Webster 2001", "McConnell u. a. 2018"] },
{ id: "spaetantike", ue: "antike", n: "Spätantike und Völkerwanderung", d: "284 – ca. 600",
  t: [
    "Diokletian und Konstantin stabilisierten das Reich durch Reformen: mehr Kaiser zugleich, eine größere Verwaltung, neue Steuern, ein neues Hauptstadtzentrum in Konstantinopel. Das Christentum wurde vom verfolgten Glauben zur Staatsreligion.",
    "Ab 375 drangen Goten, Vandalen, Franken und andere Gruppen ins Reich ein, oft als Verbündete, die Land und Sold verlangten. 410 plünderten Westgoten Rom, 476 setzte der Heerführer Odoaker den letzten weströmischen Kaiser ab. Im Osten bestand das Reich als Byzanz fast tausend Jahre weiter.",
    "Ob Westrom „unterging“ oder sich in eine neue Welt germanischer Königreiche „verwandelte“, ist eine der großen Debatten der Geschichtswissenschaft. Neuere Forschung nimmt Klima und Seuchen hinzu, warnt aber davor, sie als alleinige Ursache zu sehen.",
    "Wie Rom unterging, ist eine der großen Forschungsdebatten. Walter Pohl unterscheidet drei Positionen: Das Paradigma der „Transformation der römischen Welt“ betont die lange Integration der Barbaren in Heer und Provinzen; eine „hyper-romanistische“ Sicht, vertreten von Walter Goffart, bestreitet die Bedeutung barbarischer Ethnizität; Peter Heather und Bryan Ward-Perkins vertreten dagegen eine neue Katastrophenthese, nach der barbarische Siege das „Ende der Zivilisation“ brachten [[Pohl 2008]]. Guy Halsall verbindet historische und archäologische Quellen und zeigt, dass das Reich und seine Nachbarn untrennbar verflochten waren; neue Königreiche konnten nur mit der aktiven Beteiligung lokaler Gemeinschaften entstehen [[Halsall 2007]].",
    "Auch die Justinianische Pest (ca. 541–750) gilt oft als Wendepunkt mit zig Millionen Toten. Eine interdisziplinäre Prüfung von Gesetzen, Münzen, Papyri, Pollen, alter DNA und Gräbern findet dafür jedoch keine klaren Belege; die Daten deuten eher auf Kontinuität über die Pestzeit hinweg [[Mordechai u. a. 2019]]."
  ],
  k: [
    ["Rom fiel 476 plötzlich.", "476 ist ein symbolisches Datum. Für die Zeitgenossen änderte sich wenig; der Wandel vollzog sich über Generationen, und römische Verwaltung, Recht und Kirche bestanden fort."],
    ["Klima und Pest haben Rom zu Fall gebracht.", "Klimaveränderungen und Seuchen waren wichtige Faktoren, doch Kritiker betonen, dass Quellen und Klimadaten oft überinterpretiert werden; politische und militärische Ursachen bleiben zentral."]
  ],
  q: ["Haldon 2018", "McCormick 2012", "Pohl 2008", "Halsall 2007", "Mordechai u. a. 2019"] },
// ---------- Frühmittelalter ----------
{ id: "frankenreich", ue: "fruehmittelalter", n: "Merowinger und Karolinger", d: "ca. 480 – 911",
  t: [
    "Unter den Merowingern, allen voran Chlodwig, wurden die Franken zur stärksten Macht im westlichen Europa. Mit seiner Taufe auf den katholischen Glauben gewann Chlodwig die Unterstützung der romanischen Bevölkerung und der Bischöfe. Später lag die tatsächliche Macht bei den Hausmeiern; einer von ihnen, Pippin, ließ sich 751 mit päpstlicher Zustimmung zum König erheben.",
    "Sein Sohn Karl der Große dehnte das Reich durch Kriege gegen Sachsen, Langobarden und Awaren aus und wurde 800 in Rom zum Kaiser gekrönt. Er regierte über Grafen und Königsboten, förderte Kirche und Klosterschulen und ließ Texte sammeln und abschreiben – die neue Schrift, die karolingische Minuskel, liegt unseren heutigen Kleinbuchstaben zugrunde.",
    "Unter Karls Enkeln zerfiel das Reich. Aus dem Westteil entstand Frankreich, aus dem Ostteil das spätere Heilige Römische Reich.",
    "Das Bild der „barbarischen“ Merowinger ist überholt. Yitzhak Hen zeigt, dass das merowingische Gallien eine eindeutig christliche Gesellschaft war, die in Normen und Kultur die römische Zivilisation fortsetzte [[Hen 1995]]. Das negative Bild stammt von Autoren am karolingischen Hof, die die Vorgänger bewusst als unfähig darstellten, um die eigene Dynastie zu verherrlichen [[Bouchard 2006]].",
    "Karl der Große zwang den eroberten Gebieten kein fertiges Herrschaftsmodell auf, sondern lernte von ihnen; die Grundprobleme seines Reiches waren die Delegation von Macht und der Umgang mit Vielfalt [[Davis 2015]]."
  ],
  k: [
    ["Karl der Große war der „Vater Europas“ mit einem Plan für Europa.", "Das Bild ist eine spätere, oft politische Deutung. Karls Reich war ein christliches Herrschaftsgebiet, das aus Eroberungen erwuchs und flexibel, nach den Verhältnissen der einzelnen Regionen, regiert wurde."],
    ["Im Frühmittelalter ging das antike Wissen verloren.", "Klöster und Hofschulen bewahrten und kopierten viele antike Texte; die meisten erhaltenen Werke lateinischer Klassiker verdanken wir karolingischen Abschriften."]
  ],
  q: ["McKitterick 2008", "Davis 2015", "Fried 2013", "Hen 1995", "Bouchard 2006"] },
{ id: "islam-expansion", ue: "fruehmittelalter", n: "Aufstieg des Islam und der Kalifate", d: "622 – ca. 1050",
  t: [
    "Nach Mohammeds Tod 632 eroberten arabische Heere in wenigen Jahrzehnten Syrien, Ägypten, Mesopotamien und das Perserreich, bis 711 auch Nordafrika und große Teile Spaniens. Die Kalifen der Umayyaden regierten von Damaskus aus, ab 750 die Abbasiden von Bagdad.",
    "Bagdad wurde zu einem Zentrum der Gelehrsamkeit. Griechische, persische und indische Werke wurden ins Arabische übersetzt und weiterentwickelt: Algebra, Astronomie, Medizin und Philosophie. Von dort gelangte manches später über Spanien und Sizilien nach Europa. Ab dem 10. Jahrhundert zerfiel die politische Einheit; rivalisierende Kalifate in Córdoba und Kairo entstanden.",
    "Mohammed, um 570 in Mekka geboren, verkündete dort ab etwa 610 Offenbarungen, die später im Koran gesammelt wurden. 622 wanderte er mit seinen Anhängern nach Medina aus – die Hidschra, mit der die islamische Zeitrechnung beginnt. Bis zu seinem Tod 632 vereinte er große Teile Arabiens. Unter seinen Nachfolgern, den Kalifen, kam es bald zum Streit über die rechtmäßige Führung, aus dem die Spaltung in Sunniten und Schiiten hervorging.",
    "Die rasche Expansion erklärt sich auch durch die Erschöpfung der beiden Großmächte Byzanz und Persien nach jahrzehntelangen Kriegen gegeneinander. 732 stoppte ein fränkisches Heer unter Karl Martell einen arabischen Vorstoß bei Tours und Poitiers; im Osten scheiterten die Araber 717/18 vor Konstantinopel. Im Osten reichte das Kalifat bis an den Indus und nach Zentralasien.",
    "Die arabische Identität ist jünger als oft angenommen. Peter Webb zeigt, dass das Bild der Araber als uralte Beduinen irreführt: Erst Muslime der ersten Jahrhunderte schufen den Kern dieser Identität, um ihre Gemeinschaft und den Aufstieg des Islam zu erklären [[Webb 2016]].",
    "Christen wurden unter den frühen Kalifen nie systematisch verfolgt und blieben jahrhundertelang die größte Bevölkerungsgruppe des Nahen Ostens; einzelne Gewaltausbrüche trugen dennoch zur Ausbreitung des Islam bei [[Sahner 2018]]. Die Begriffe „goldenes Zeitalter“ und „Niedergang“ für die Abbasiden bedürfen einer neuen Lesart, getrennt von den Mythen aus Tausendundeiner Nacht [[El-Hibri 2021]]."
  ],
  k: [
    ["Der Islam wurde mit dem Schwert verbreitet.", "Die Eroberungen waren militärisch, doch Übertritte zum Islam erfolgten in den eroberten Gebieten meist allmählich über Jahrhunderte; Christen und Juden lebten als Schutzbefohlene mit eigenen Abgaben weiter."],
    ["Die Schlacht bei Tours und Poitiers 732 rettete das christliche Abendland.", "Diese Deutung wurde besonders im 18. und 19. Jahrhundert gepflegt. Viele Historiker sehen in dem Zug eher einen großen Beutezug; interne Konflikte und Aufstände bremsten die Expansion mindestens ebenso."]
  ],
  q: ["Kennedy 2022", "Webb 2016", "Sahner 2018", "El-Hibri 2021"] },
{ id: "wikinger", ue: "fruehmittelalter", n: "Die Wikinger", d: "ca. 793 – 1066",
  t: [
    "Mit dem Überfall auf das Kloster Lindisfarne 793 beginnt die Wikingerzeit. Skandinavische Seefahrer plünderten Küsten und Flusstäler, sie handelten aber ebenso mit Pelzen, Sklaven und Silber, gründeten Städte wie Dublin und siedelten in England, der Normandie, auf Island und Grönland. Um das Jahr 1000 erreichten sie Nordamerika (L’Anse aux Meadows).",
    "Im Osten befuhren Waräger die russischen Flüsse bis Byzanz und Bagdad und trugen zur Entstehung der Kiewer Rus bei. Mit der Christianisierung Skandinaviens und der Bildung von Königreichen in Dänemark, Norwegen und Schweden endete die Wikingerzeit.",
    "Grundlage der Fahrten war das Langschiff: schmal, mit geringem Tiefgang, unter Segel und Rudern schnell und fähig, sowohl das offene Meer zu überqueren als auch Flüsse hinaufzufahren. 845 plünderten Wikinger Paris und Hamburg; in England eroberte das „Große Heer“ ab 865 weite Teile des Landes, in denen später das Danelag mit skandinavischem Recht galt. 911 überließ der westfränkische König dem Anführer Rollo das Gebiet um Rouen – der Ursprung der Normandie.",
    "Die skandinavische Gesellschaft kannte freie Bauern, Häuptlinge und Unfreie. Auf dem Thing, der Versammlung freier Männer, wurde Recht gesprochen; Island richtete 930 mit dem Althing eine landesweite Versammlung ein. Runensteine, Schatzfunde mit arabischen Silbermünzen und Handelsorte wie Haithabu bei Schleswig oder Birka in Schweden zeigen weite Handelsnetze.",
    "Warum begann die Wikingerzeit? James Barrett hält keine der gängigen Einzelursachen für ausreichend und vermutet einen Überschuss junger Männer, die durch Beute ihre Heiratschancen verbessern wollten [[Barrett 2008]]. Wetzsteine aus Ribe zeigen, dass schon im 8. Jahrhundert ein Fernhandel mit Waren aus dem hohen Norden bestand; Bündnisse und Konflikte zwischen Händlern, Königen und Wikingern erklären, wo die Raubzüge stattfanden [[Baug u. a. 2018]].",
    "Auch die ersten Städte Skandinaviens entstanden durch Kaufleute: Fernhändler förderten Proto-Städte eigener Art, sogenannte Knotenpunkte, weitgehend aus eigenem Antrieb [[Sindbæk 2007]]."
  ],
  k: [
    ["Wikinger trugen Hörnerhelme.", "Kein einziger Wikingerhelm mit Hörnern ist gefunden worden. Das Bild stammt aus dem 19. Jahrhundert, besonders aus Kostümen für Wagners „Ring des Nibelungen“ (1876)."],
    ["Die Wikinger waren ein einheitliches Volk von Kriegern.", "„Wiking“ bezeichnete eher eine Tätigkeit – die Fahrt auf Raub oder Handel – als ein Volk. Die meisten Skandinavier blieben Bauern, und neuere DNA-Studien zeigen, dass auch Menschen anderer Herkunft zu Wikingergruppen gehörten."]
  ],
  q: ["Barrett 2008", "Baug u. a. 2018", "Sindbæk 2007"] },
// ---------- Hochmittelalter ----------
{ id: "kaiser-papst", ue: "hochmittelalter", n: "Kaiser und Papst: Der Investiturstreit", d: "1075 – 1122",
  t: [
    "Im 11. Jahrhundert wollte eine Reformbewegung die Kirche von weltlichem Einfluss befreien. Papst Gregor VII. bestritt dem König das Recht, Bischöfe einzusetzen, und beanspruchte sogar, Kaiser absetzen zu können. König Heinrich IV. erklärte den Papst daraufhin für abgesetzt, Gregor bannte den König.",
    "1077 zog Heinrich nach Canossa und erreichte durch Buße die Lösung vom Bann – ein Ereignis, dessen Bedeutung bis heute verschieden gedeutet wird. Erst das Wormser Konkordat von 1122 brachte einen Kompromiss: Der Kaiser verzichtete auf die Investitur mit Ring und Stab, behielt aber Einfluss auf die weltlichen Güter der Bischöfe. Der Konflikt trug dazu bei, geistliche und weltliche Sphäre zu unterscheiden – eine Wurzel der westlichen Trennung von Kirche und Staat.",
    "Ein „Investiturverbot“ Gregors VII. von 1075 hat es nach neuerer Forschung so nicht gegeben: Die Lateransynode legte fest, dass Wahl, Bestätigung und Weihe nicht durch äußere Eingriffe unterbrochen werden dürften, und Gregor war bereit, Heinrich IV. Aufsichtsrechte zu lassen. Der Konflikt entzündete sich an der Weigerung des Königs, auf die freie Auswahl der Bischöfe zu verzichten [[Ronzani 2026]].",
    "Gregors Glaube an die Gerechtigkeit (iustitia) bereitete das Zeitalter einer starken päpstlichen Monarchie vor [[Cowdrey 1998]]. In Canossa 1077 spielten Frauen eine wichtige Vermittlerrolle, darunter Mathilde von Tuszien, Adelheid von Turin und Kaiserin Agnes; die moderne Forschung hat sie lange übersehen [[Creber 2018]]."
  ],
  k: [
    ["Der Gang nach Canossa war eine Demütigung des Königs.", "Neuere Forschung betont, dass Heinrich mit der Buße politisch geschickt handelte und seine Lage verbesserte; zudem wird bezweifelt, dass Canossa vor allem um die Laieninvestitur ging."]
  ],
  q: ["Miller 2009", "Ronzani 2026", "Cowdrey 1998", "Creber 2018"] },
{ id: "kreuzzuege", ue: "hochmittelalter", n: "Die Kreuzzüge", d: "1095 – 1291",
  t: [
    "1095 rief Papst Urban II. in Clermont zur Befreiung Jerusalems auf. Der Erste Kreuzzug eroberte 1099 die Stadt unter einem Massaker an Muslimen und Juden; auf dem Weg dorthin hatten Kreuzfahrer bereits jüdische Gemeinden im Rheinland ermordet. Es entstanden Kreuzfahrerstaaten in Syrien und Palästina.",
    "Saladin eroberte Jerusalem 1187 zurück. Spätere Kreuzzüge blieben weitgehend erfolglos; der Vierte plünderte 1204 sogar das christliche Konstantinopel. Mit dem Fall Akkons 1291 endete die Kreuzfahrerherrschaft im Heiligen Land. Kreuzzüge richteten sich auch gegen „Ketzer“ in Südfrankreich, gegen Heiden im Baltikum und gegen Muslime in Spanien.",
    "Die Kreuzzugspredigt hatte eine dunkle Kehrseite: Zwischen Dezember 1095 und Juli 1096 ereignete sich der erste Pogrom der westeuropäischen Geschichte. Nach ersten Ausschreitungen in Frankreich, etwa in Rouen, traf die Gewalt am 3. Mai 1096 die jüdische Gemeinde in Speyer, wo sich ein Heer unter Graf Emich von Leiningen sammelte; es folgten Worms, Mainz und weitere Gemeinden am Rhein. Klagelieder für die Ermordeten werden bis heute in Synagogen vorgetragen [[Riley-Smith 1984]].",
    "Die Kreuzzüge gehörten zu den größten militärischen Mobilisierungen des Mittelalters. Eine Studie findet, dass Gebiete mit vielen Kreuzfahrern danach mehr politische Stabilität, Urbanisierung, Handel und Kapitalbildung erlebten – die Kreuzzüge hätten so die Staatsbildung in Europa beschleunigt [[Blaydes 2016]]. Andrew Jotischky zeigt, wie die Idee des heiligen Krieges aus der unruhigen Gesellschaft des 11. Jahrhunderts entstand, warum Jerusalem so zentral war und warum Kreuzzüge trotz militärischer Fehlschläge bis ins 15. Jahrhundert populär blieben [[Jotischky 2017]]."
  ],
  k: [
    ["Die Kreuzfahrer zogen nur aus religiösen Gründen.", "Frömmigkeit und Sündenvergebung waren wichtig, aber auch Familientraditionen, Eroberungshoffnungen und Vorbilder aus Sizilien, England und Spanien spielten eine Rolle."],
    ["Die Kreuzzüge brachten den Orient nach Europa.", "Der kulturelle Austausch lief vor allem über Spanien, Sizilien und den Handel italienischer Städte; die Kreuzzüge waren dafür nicht der Hauptweg."]
  ],
  q: ["Kjær 2019", "Riley-Smith 1984", "Blaydes 2016", "Jotischky 2017"] },
{ id: "stadt-landesausbau", ue: "hochmittelalter", n: "Landesausbau, Städte und Handel", d: "ca. 1050 – 1300",
  t: [
    "Zwischen dem 11. und 13. Jahrhundert wuchs Europas Bevölkerung stark. Wälder wurden gerodet, Sümpfe trockengelegt, im Osten des Reiches siedelten Bauern aus dem Westen. Neue Techniken wie der Räderpflug, die Dreifelderwirtschaft und Wassermühlen steigerten die Erträge.",
    "Überall entstanden Städte mit Märkten, Mauern und eigenem Recht. Bürger schlossen sich zu Gemeinden (Kommunen) zusammen, wählten Räte und Bürgermeister, Handwerker organisierten sich in Zünften, Kaufleute in Gilden. Fernhandel verband Flandern, Italien und die Champagne-Messen; Universitäten in Bologna, Paris und Oxford bildeten Juristen, Ärzte und Theologen aus.",
    "Die Ostsiedlung brachte vom 12. bis 14. Jahrhundert Bauern, Handwerker und Kaufleute aus dem Westen des Reiches in Gebiete östlich von Elbe und Saale, nach Schlesien, Böhmen, Polen und ins Baltikum. Oft riefen slawische Fürsten selbst Siedler ins Land, um ihre Gebiete wirtschaftlich zu erschließen. Viele neue Städte erhielten das Recht von Magdeburg oder Lübeck als Vorbild.",
    "Das Stadtrecht machte Bürger persönlich frei – daher der später geprägte Spruch „Stadtluft macht frei“: Wer ein Jahr und einen Tag in einer Stadt lebte, konnte von seinem früheren Herrn nicht mehr zurückgefordert werden. Die städtische Gesellschaft war dennoch ungleich: Ratsfamilien, Kaufleute und Handwerksmeister hatten Rechte, Gesellen, Mägde, Arme und Juden standen am Rand. In vielen Städten kam es im 14. Jahrhundert zu Konflikten zwischen Zünften und Patriziat um die Beteiligung am Rat.",
    "Robert Lopez sprach von einer „kommerziellen Revolution“ des Mittelalters zwischen 950 und 1350: Ausgangspunkt waren ummauerte Städte und das offene Land, Kaufleute und Handwerker stiegen auf [[Lopez 1976]]. Nach dem Jahr 1000 entstanden in ganz Europa neue Städte, die zu Zentren religiöser, politischer und wirtschaftlicher Aktivität wurden [[Lilley 2002]].",
    "Das Rückgrat der Landwirtschaft bildeten offene Flursysteme, die sich unter sehr verschiedenen Bedingungen fanden; seit dem Spätmittelalter verlagerten sie sich nach Nordosten, dem Getreidemarkt folgend [[Renes 2010]]."
  ],
  k: [
    ["Im Mittelalter glaubte man, die Erde sei eine Scheibe.", "Gebildete wussten seit der Antike, dass die Erde eine Kugel ist; der Mythos von der „flachen Erde des Mittelalters“ wurde im 19. Jahrhundert verbreitet."],
    ["Im Mittelalter wurde kaum gewaschen und die Städte versanken im Schmutz.", "Städte erließen Ordnungen gegen Unrat, unterhielten Brunnen und Badestuben; Badehäuser waren verbreitete Treffpunkte. Hygieneprobleme gab es, doch das Bild des durchweg schmutzigen Mittelalters ist überzeichnet."]
  ],
  q: ["De ruysscher 2023", "Buringh 2021", "Ljungqvist 2020", "Lopez 1976", "Lilley 2002", "Renes 2010"] },
// ---------- Spätmittelalter ----------
{ id: "schwarzer-tod", ue: "spaetmittelalter", n: "Der Schwarze Tod", d: "1347 – 1353",
  t: [
    "1347 erreichte die Pest über die Häfen des Schwarzen Meeres Sizilien und breitete sich in wenigen Jahren über ganz Europa aus. Erbgutanalysen von Opfern aus Pestgräbern haben bestätigt, dass das Bakterium Yersinia pestis die Seuche verursachte. Etwa ein Drittel bis die Hälfte der Bevölkerung starb; danach kehrte die Pest bis ins 18. Jahrhundert immer wieder.",
    "Die Folgen waren tiefgreifend: Arbeitskräfte wurden knapp, Löhne stiegen, Grundherren verloren Einkünfte, viele Dörfer verödeten. Zugleich lösten Angst und Schuldsuche Gewalt aus. In vielen Städten wurden jüdische Gemeinden ermordet, angeblich wegen Brunnenvergiftung.",
    "Neue Forschung verbindet den Ausbruch mit dem Klima: Nach vulkanisch bedingten Kältejahren und Hungersnöten importierten italienische Seestädte 1347 Getreide vom Schwarzen Meer – und mit ihm die Pest.",
    "Woher kam die Pest? Alte DNA aus Gräbern am Issyk-Kul im heutigen Kirgisistan, deren Inschriften für 1338/39 eine „Pestilenz“ nennen, zeigt einen Stamm des Erregers Yersinia pestis, der als Ausgangspunkt der großen Pandemie gilt; er entstand wohl in Zentraleurasien [[Spyrou u. a. 2022]].",
    "Kurzfristig wirkte die Pest zerstörerisch, danach stiegen Löhne und Einkommen; langfristig wird sie mit dem Ende der Leibeigenschaft in Westeuropa und dem Aufstieg Nordwesteuropas verbunden [[Jedwab u. a. 2022]]. Die Obrigkeiten reagierten mit Lohn- und Preisgesetzen, die weniger wirtschaftlicher Logik folgten als der Furcht vor den Ansprüchen der Unterschichten, im selben Klima der Angst wie Geißlerzüge und Judenverfolgungen [[Cohn 2006]]."
  ],
  k: [
    ["Die Pest löste die Judenpogrome aus.", "Viele Pogrome von 1348/49 fanden statt, bevor die Pest den jeweiligen Ort erreichte. Antrieb waren alte Feindbilder, Angst und oft auch das Interesse, Schulden loszuwerden; wo Herrschaft zersplittert war, waren Juden besonders schutzlos."],
    ["Ob es wirklich die Pest war, ist ungeklärt.", "Diese These wurde lange vertreten, ist aber durch alte DNA aus Pestgräbern in ganz Europa widerlegt."]
  ],
  q: ["Bos 2011", "Spyrou 2016", "Bauch 2025", "Bergdolt 2019", "Finley 2018", "Spyrou u. a. 2022", "Jedwab u. a. 2022", "Cohn 2006"] },
{ id: "renaissance-humanismus", ue: "spaetmittelalter", n: "Renaissance, Humanismus und Buchdruck", d: "ca. 1350 – 1530",
  t: [
    "In den reichen Städten Italiens – Florenz, Venedig, Rom – wandten sich Gelehrte wie Petrarca den antiken Texten zu. Dieser Humanismus stellte Bildung, Sprache und den Menschen in den Mittelpunkt. Künstler wie Brunelleschi, Leonardo da Vinci und Michelangelo entwickelten Zentralperspektive, Anatomiestudien und neue Bauformen nach antikem Vorbild; Mäzene wie die Medici förderten sie.",
    "Um 1450 entwickelte Johannes Gutenberg in Mainz den Druck mit beweglichen Metalllettern. Bis 1500 arbeiteten Druckereien in über 200 europäischen Städten. Bücher wurden billiger, Wissen und Streitschriften verbreiteten sich schneller als je zuvor – eine Voraussetzung für Reformation und wissenschaftliche Revolution.",
    "Der Humanismus entstand im 14. Jahrhundert unter den besonderen Bedingungen Italiens als Kultur der Eliten und verbreitete sich nach und nach im übrigen Europa. Im 15. und 16. Jahrhundert prägte er Kunst und Volkskultur und wirkte stark auf die protestantische wie die katholische Reformation [[Nauert 2006]].",
    "Die Wirkung des Buchdrucks lässt sich messen: Europäische Städte, die im 15. Jahrhundert eine Druckerpresse erhielten, wuchsen zwischen 1500 und 1600 um 60 Prozent schneller als vergleichbare Städte [[Dittmar 2011]]. Städte mit einer Druckerei vor 1500 wurden zudem mit deutlich höherer Wahrscheinlichkeit bis 1600 protestantisch – der Buchdruck war eine wesentliche Bedingung für die Ausbreitung der Reformation [[Rubin 2014]]."
  ],
  k: [
    ["Die Renaissance beendete ein „finsteres“ Mittelalter.", "Der Gegensatz stammt von den Humanisten selbst und aus dem 19. Jahrhundert. Das Mittelalter kannte eigene Erneuerungen (karolingische Renaissance, Universitäten, Gotik); die Übergänge waren fließend."]
  ],
  q: ["Boerner 2021", "Nauert 2006", "Dittmar 2011", "Rubin 2014"] }
,
// ---------- Frühe Neuzeit ----------
{ id: "entdeckungen", ue: "fruehe-neuzeit", n: "Entdeckungen, Eroberungen, Kolonialreiche", d: "ca. 1415 – 1800",
  t: [
    "Portugiesische Seefahrer tasteten sich im 15. Jahrhundert an der Küste Afrikas entlang; 1498 erreichte Vasco da Gama Indien. Kolumbus landete 1492 im Auftrag Spaniens in der Karibik. Binnen weniger Jahrzehnte eroberten spanische Konquistadoren die Reiche der Azteken und Inka. Eingeschleppte Krankheiten wie Pocken, Gewalt und Zwangsarbeit ließen die indigene Bevölkerung Amerikas dramatisch schrumpfen.",
    "Es entstand ein erstes weltumspannendes Handelssystem: Silber aus Potosí floss nach Europa und China, Gewürze aus Asien nach Europa. Auf Zuckerrohrplantagen in Amerika mussten Millionen aus Afrika verschleppte Menschen arbeiten – über zwölf Millionen wurden bis ins 19. Jahrhundert über den Atlantik verschifft. Nach Spanien und Portugal bauten die Niederlande, England und Frankreich Kolonialreiche und Handelskompanien auf.",
    "Die Folgen der europäischen Ankunft in Amerika waren katastrophal: Eingeschleppte Krankheiten töteten im folgenden Jahrhundert rund 90 Prozent der etwa 60 Millionen Einwohner. Auf dem aufgegebenen Land wuchs Wald nach, der so viel Kohlenstoff band, dass die globalen Temperaturen leicht sanken [[Koch u. a. 2019]].",
    "In Europa stärkte der Atlantikhandel dort, wo die Monarchie schon begrenzt war, die Kaufleute gegenüber der Krone; sie setzten den Schutz von Eigentumsrechten durch, eine Grundlage späteren Wachstums [[Acemoğlu u. a. 2005]]. In Afrika hinterließ der Sklavenhandel dauerhafte Schäden: Je mehr Menschen aus einem Gebiet verschleppt wurden, desto geringer ist dort heute die Wirtschaftsleistung [[Nunn 2008]]."
  ],
  k: [
    ["Kolumbus wollte beweisen, dass die Erde rund ist.", "Die Kugelgestalt war unter Gebildeten unbestritten. Strittig war die Größe der Erde – Kolumbus unterschätzte sie erheblich und hätte Asien ohne den unbekannten Kontinent nie erreicht."]
  ],
  q: ["Koch u. a. 2019", "Acemoğlu u. a. 2005", "Nunn 2008"] },
{ id: "reformation", ue: "fruehe-neuzeit", n: "Reformation und Glaubensspaltung", d: "1517 – 1555",
  t: [
    "Martin Luthers 95 Thesen gegen den Ablasshandel von 1517 lösten eine Bewegung aus, die die westliche Christenheit spaltete. Luther lehrte, der Mensch werde nicht durch gute Werke, sondern allein durch Gottes Gnade im Glauben gerettet, und die Bibel sei die einzige Richtschnur. Er verweigerte 1521 in Worms den Widerruf und übersetzte die Bibel ins Deutsche.",
    "Flugschriften trugen die neuen Ideen in Windeseile durch das Reich; Städte mit Druckereien wurden deutlich häufiger evangelisch. Neben Luther wirkten Zwingli in Zürich und Calvin in Genf. Fürsten und Städte führten die Reformation ein und zogen Kirchengut ein. Der Bauernkrieg 1525 berief sich ebenfalls auf das Evangelium, wurde aber blutig niedergeschlagen. Der Augsburger Religionsfriede 1555 erkannte die lutherische Konfession an: Der Landesherr bestimmte die Religion seiner Untertanen.",
    "Der Buchdruck förderte die Reformation messbar: Städte mit einer Druckerpresse vor 1500 wurden bis 1600 mit deutlich höherer Wahrscheinlichkeit protestantisch [[Rubin 2014]]. Max Webers These, der Protestantismus habe das Wirtschaftswachstum begünstigt, bestätigt sich dagegen nicht: Für 272 Städte des Reiches zwischen 1300 und 1900 findet sich kein Effekt [[Cantoni 2014]].",
    "Auch die Theologie war anfangs weniger einheitlich als die spätere Geschichtsschreibung behauptete. Die erste Generation der Reformatoren verband eher eine gemeinsame „Rhetorik des Dissenses“; feste Rechtfertigungslehren entstanden erst später, als mehrere konkurrierende Orthodoxien [[Fink 2010]]."
  ],
  k: [
    ["Luther schlug die Thesen an die Tür der Schlosskirche.", "Ob der Thesenanschlag stattfand, ist seit den 1960er-Jahren umstritten; sicher ist, dass Luther die Thesen am 31. Oktober 1517 an Erzbischof Albrecht von Mainz schickte."],
    ["Die Reformation setzte sich vor allem durch Luthers Persönlichkeit durch.", "Wirtschaftshistorische Studien zeigen die große Rolle des Buchdrucks: Städte, die früh eine Druckerpresse hatten, wurden deutlich wahrscheinlicher protestantisch."]
  ],
  q: ["Rubin 2014", "Boerner 2021", "Schilling 2012", "Roper 2016", "Cantoni 2014", "Fink 2010"] },
{ id: "dreissigjaehriger-krieg", ue: "fruehe-neuzeit", n: "Der Dreißigjährige Krieg", d: "1618 – 1648",
  t: [
    "Mit dem Prager Fenstersturz 1618 begann ein Aufstand böhmischer Protestanten gegen die katholischen Habsburger. Daraus wurde ein europäischer Krieg, in den Dänemark, Schweden und Frankreich eingriffen – zunehmend weniger um Religion als um Macht im Reich und in Europa.",
    "Söldnerheere lebten aus dem Land, Seuchen und Hunger folgten ihnen. In manchen Regionen Deutschlands starb mehr als die Hälfte der Bevölkerung. Die Westfälischen Friedensverträge von Münster und Osnabrück 1648 erkannten neben Katholiken und Lutheranern auch die Reformierten an, stärkten die Reichsstände und sicherten dem Reich eine Friedensordnung bis 1806.",
    "Nach Peter H. Wilson tötete der Krieg vielleicht ein Viertel aller Deutschen; manche Städte und Regionen erholten sich nie. Außer England waren alle großen Mächte Europas beteiligt. Jede Seite begann mit rationalen Kriegszielen, doch der Krieg geriet außer Kontrolle: Große Schlachten wichen marodierenden Banden hungernder Soldaten, die Seuchen und Mord verbreiteten. Gerade die Verflechtung religiöser und politischer Motive machte es so schwer, ihn zu beenden [[Wilson 2009]].",
    "Geoffrey Parker ordnet den Krieg in eine weltweite „Allgemeine Krise“ des 17. Jahrhunderts ein: Nie zuvor oder danach brachen so viele Staaten gleichzeitig zusammen; zwischen 1611 und 1669 herrschte in jedem Jahr Krieg zwischen europäischen Staaten, und mehr als die Hälfte der 25 großen Bauernaufstände in Deutschland und der Schweiz fiel in die Jahre 1626 bis 1650 [[Parker 2008]]. Regionale Studien mahnen zugleich zur Vorsicht: Für Böhmen wurden die Bevölkerungsverluste wohl überschätzt, weil ungenaue Quellen und Abwanderung als Kriegstote gezählt wurden [[Cerman 1994]]."
  ],
  k: [
    ["Der Westfälische Friede schuf das moderne System souveräner Staaten.", "Diese Deutung ist ein Mythos des 19. und 20. Jahrhunderts. Die Verträge ordneten vor allem das Heilige Römische Reich und bestätigten dessen Verfassung; von „Souveränität“ ist darin kaum die Rede."]
  ],
  q: ["Westphal 2020", "Osiander 2001", "Wilson 2009", "Parker 2008", "Cerman 1994"] },
{ id: "absolutismus-aufklaerung", ue: "fruehe-neuzeit", n: "Absolutismus und Aufklärung", d: "ca. 1650 – 1789",
  t: [
    "Fürsten wie Ludwig XIV. bauten stehende Heere und eine Beamtenschaft auf und beanspruchten, ohne Mitwirkung der Stände zu regieren. Prachtvolle Residenzen wie Versailles inszenierten ihre Macht. In England dagegen setzte das Parlament 1688/89 seine Rechte gegenüber der Krone durch.",
    "Zugleich veränderte die wissenschaftliche Revolution das Weltbild: Kopernikus, Galilei und Newton erklärten die Natur mit Beobachtung, Experiment und Mathematik. Daran knüpfte die Aufklärung an. Locke, Montesquieu, Voltaire, Rousseau und Kant forderten Vernunft, Toleranz, Gewaltenteilung und Menschenrechte. Manche Herrscher, etwa Friedrich II. von Preußen oder Joseph II., übernahmen Ideen davon als „aufgeklärte Absolutisten“, ohne ihre Macht zu teilen.",
    "Der Absolutismus war weniger allmächtig, als der Begriff nahelegt. William Beik zeigt am Beispiel des Languedoc, dass Ludwig XIV. die Adligen, die Richelieu und Mazarin noch zu schaffen gemacht hatten, nicht einfach unterwarf, sondern in ein Bündnis von Krone und regionaler Aristokratie einband, das die alte Gesellschaftsordnung stützte [[Beik 1985]].",
    "Mit der Aufklärung entstand eine neue Öffentlichkeit: Eine wachsende Druckkultur schuf neue Lesepublika, Salons, Kaffeehäuser und Freimaurerlogen förderten neue Formen der Geselligkeit, und Regierungen mussten die Macht der öffentlichen Meinung zunehmend anerkennen [[Melton 2001]]. In Paris bildeten die von Frauen geführten Salons das Zentrum der Gelehrtenrepublik; das gemeinsame Projekt der Enzyklopädie stärkte das Gemeinschaftsgefühl der Philosophen [[Goodman 1989]]."
  ],
  k: [
    ["Absolute Herrscher regierten unbeschränkt.", "Auch „absolute“ Monarchen waren auf Adel, Kirche, Gerichte und Steuerbewilligung angewiesen; der Begriff beschreibt eher einen Anspruch als die Wirklichkeit."],
    ["Die Aufklärung war eine einheitliche Bewegung.", "Die Forschung streitet etwa über die These einer „radikalen Aufklärung“, die moderne Werte vor allem auf Spinoza zurückführt; viele Historiker betonen die Vielfalt aufklärerischer Strömungen."]
  ],
  q: ["Eigenauer 2019", "Burke 1992", "Blanning 2015", "Beik 1985", "Melton 2001", "Goodman 1989"] },
// ---------- Zeitalter der Revolutionen ----------
{ id: "franzoesische-revolution", ue: "revolutionen", n: "Die Französische Revolution", d: "1789 – 1799",
  t: [
    "Frankreich war 1789 hoch verschuldet. Um neue Steuern durchzusetzen, berief der König die Generalstände ein. Die Abgeordneten des Dritten Standes erklärten sich zur Nationalversammlung; am 14. Juli stürmten Pariser Bürger die Bastille. Im August wurden die Vorrechte des Adels abgeschafft und die Erklärung der Menschen- und Bürgerrechte verkündet.",
    "Die Revolution radikalisierte sich: Krieg gegen die europäischen Monarchien, 1792 die Republik, 1793 die Hinrichtung Ludwigs XVI. Unter den Jakobinern um Robespierre starben in der Terrorherrschaft Zehntausende. Nach seinem Sturz regierte das Direktorium, bis Napoleon 1799 die Macht übernahm. Die Ideen von Freiheit, Gleichheit und Volkssouveränität wirkten weit über Frankreich hinaus.",
    "Am Anfang stand eine Finanzkrise: Die Schuldenlast des Ancien Régime zwang zur Einberufung der Generalstände, und finanzielle Zwänge trieben die Revolution später in Geldexperimente, die mit den Assignaten in einer Hyperinflation endeten [[Sargent 1995]]. Keith Michael Baker fragt, wie die Revolution überhaupt denkbar wurde: Im Streit zwischen Anhängern und Kritikern der absoluten Monarchie entstand die „öffentliche Meinung“ als neue politische Autorität, und Spannungen in Begriffen wie Repräsentation und Souveränität trieben die revolutionäre Dynamik an [[Baker 1990]].",
    "Ihr Erbe prägt die Gegenwart: Rationalität in öffentlichen Angelegenheiten, verantwortliche Regierung, das Dezimalsystem und die Idee der Menschenrechte gehen auf die Revolution zurück [[Doyle 2001]]."
  ],
  k: [
    ["Marie Antoinette sagte: „Sollen sie doch Kuchen essen.“", "Der Satz ist für sie nicht belegt; eine ähnliche Anekdote findet sich bereits bei Rousseau, als Marie Antoinette noch ein Kind war."],
    ["Die Revolution hatte eine einzige Ursache.", "Die Forschung sieht ein Zusammenwirken von Finanzkrise, Widersprüchen im Staat, Privilegien, Missernten und einer neuen öffentlichen Meinung."]
  ],
  q: ["Bossenga 2007", "Sargent 1995", "Baker 1990", "Doyle 2001"] },
{ id: "industrialisierung", ue: "revolutionen", n: "Die Industrialisierung", d: "ca. 1760 – 1914",
  t: [
    "In England verbanden sich ab etwa 1760 Kohle, Eisen, Baumwolle und neue Maschinen wie Spinnmaschine und Dampfmaschine zu einem neuen Wirtschaftssystem: der Fabrik. Erstmals wuchs die Wirtschaft dauerhaft schneller als die Bevölkerung. Eisenbahnen ab den 1820er-Jahren verkürzten Entfernungen und schufen Märkte. Deutschland, Belgien, die USA und später Japan folgten.",
    "Die Städte wuchsen rasant, oft mit elenden Wohnverhältnissen, Kinderarbeit und langen Arbeitstagen. Aus dieser „Sozialen Frage“ entstanden Gewerkschaften, Arbeiterparteien, kirchliche Sozialarbeit und, in Deutschland unter Bismarck, die ersten staatlichen Sozialversicherungen. Global öffnete die Industrialisierung eine Kluft im Wohlstand zwischen Europa und weiten Teilen Asiens und Afrikas.",
    "Profitierten die Arbeiter von der Industriellen Revolution? Neue Schätzungen von Charles Feinstein kommen zu einem ernüchternden Ergebnis: Rechnet man Arbeitslosigkeit, Familiengröße und die Kosten der Verstädterung ein, stieg der Lebensstandard einer durchschnittlichen britischen Arbeiterfamilie zwischen den 1780er- und den 1850er-Jahren um weniger als 15 Prozent [[Feinstein 1998]]. Nicholas Crafts betont, dass das Urteil von der Gewichtung der Faktoren abhängt; am schlechtesten stand es um die hohe Sterblichkeit in den Städten [[Crafts 1997]].",
    "Kohle war ein Motor des Wandels: Vor 1750 spielte die Nähe zu Kohlefeldern für das Wachstum europäischer Städte keine Rolle, danach wuchsen Städte in der Nähe von Kohlevorkommen deutlich schneller als andere [[Fernihough 2020]]."
  ],
  k: [
    ["Die Industrialisierung machte die Arbeiter ärmer.", "Für die Zeit bis etwa 1850 ist das umstritten. Neuere Daten zeigen, dass die Reallöhne in den Industrieregionen Nordenglands deutlich stiegen, während sie im agrarischen Süden sanken; die Lebensbedingungen in den Städten blieben aber oft schlecht."],
    ["Europa war schon lange vor 1800 reicher als China.", "Neue Berechnungen zeigen, dass ein dauerhafter Wohlstandsvorsprung Nordwesteuropas erst um 1800 entstand."]
  ],
  q: ["Kelly 2022", "Goldstone 2021", "Broadberry 2021", "Feinstein 1998", "Crafts 1997", "Fernihough 2020"] },
{ id: "nationalstaaten", ue: "revolutionen", n: "1848 und die Nationalstaaten", d: "1815 – 1871",
  t: [
    "Nach Napoleons Niederlage stellte der Wiener Kongress die alte Ordnung weitgehend wieder her. Doch liberale und nationale Bewegungen forderten Verfassungen, Pressefreiheit und Einheit. 1848 erhoben sich Menschen in Paris, Wien, Berlin, Mailand und Budapest. In der Frankfurter Paulskirche tagte das erste gesamtdeutsche Parlament und beschloss eine Verfassung mit Grundrechten; der preußische König lehnte die Kaiserkrone jedoch ab, und die Revolution scheiterte.",
    "Die nationale Einheit kam später „von oben“: Italien wurde 1861 Königreich, Deutschland 1871 nach drei Kriegen unter preußischer Führung Kaiserreich. Nationalismus wurde zur prägenden Kraft – einigend nach innen, oft ausgrenzend gegen Minderheiten und Nachbarn.",
    "Die Revolutionen von 1848 erfassten Europa vom Atlantik bis zur Ukraine und brachten Millionen Menschen ins politische Leben. Die neuen Regierungen unterlagen bald der Gegenrevolution, doch nationale, soziale und feministische Forderungen wirkten bis 1914 und darüber hinaus nach [[Sperber 2005]]. Eine quantitative Studie über 27 Länder zeigt, dass vor allem akute wirtschaftliche Not – die Ernährungskrisen von 1845 bis 1847 und der folgende Einbruch der Industrie – die Aufstände auslöste [[Berger 2001]].",
    "In Italien destabilisierte eine Reihe von Krisen die Staaten der Restauration und führte 1860/61 zur Gründung eines Nationalstaats, der von Beginn an von Spannungen geprägt war [[Riall 2002]]."
  ],
  k: [
    ["Die Revolution von 1848 war folgenlos.", "Sie scheiterte politisch, doch ihre Grundrechte wurden Vorbild für die Weimarer Verfassung und das Grundgesetz; viele Reformen wie die Bauernbefreiung blieben bestehen."]
  ],
  q: ["Burkhardt 2019", "Steinberg 2011", "Sperber 2005", "Berger 2001", "Riall 2002"] },
{ id: "imperialismus", ue: "revolutionen", n: "Imperialismus", d: "ca. 1880 – 1914",
  t: [
    "In den Jahrzehnten vor dem Ersten Weltkrieg teilten die europäischen Mächte fast ganz Afrika und große Teile Asiens unter sich auf. Auf der Berliner Konferenz 1884/85 legten sie Regeln für die Inbesitznahme fest – ohne afrikanische Beteiligung. Antriebe waren Rohstoffe, Märkte, Prestige, strategische Konkurrenz und ein rassistisches Sendungsbewusstsein.",
    "Koloniale Herrschaft war oft gewaltsam: Im Kongo-Freistaat des belgischen Königs starben Millionen Menschen durch Zwangsarbeit und Terror. Im heutigen Namibia verübten deutsche Truppen 1904 bis 1908 einen Völkermord an den Herero und Nama. Widerstand gab es überall, etwa im Maji-Maji-Krieg in Deutsch-Ostafrika.",
    "Das Tempo der Aufteilung Afrikas war atemberaubend: 1870 stand kaum ein Zehntel des Kontinents unter europäischer Kontrolle, 1914 waren nur noch Äthiopien und Liberia unabhängig. In rund 20 Jahren teilten die Mächte Afrika weitgehend ohne Beteiligung seiner Bewohner auf; verstehen lässt sich das nur, wenn man afrikanische Geschichte ebenso betrachtet wie europäische Diplomatie [[Chamberlain 2014]].",
    "Die Folgen reichen bis heute. Im Kongo-Freistaat König Leopolds II. beuteten private Konzessionsgesellschaften Kautschuk mit Gewalt und über eingesetzte Häuptlinge aus. Gebiete innerhalb der früheren Konzessionen haben bis heute schlechtere Bildung, weniger Wohlstand und schlechtere Gesundheit; ihre Dorfvorsteher sind häufiger erblich und stellen weniger öffentliche Güter bereit [[Lowes 2021]]. Umstritten ist, ob der Völkermord an Herero und Nama 1904–1908 in Deutsch-Südwestafrika direkt zum Holocaust führte: Birthe Kundrus sieht strukturelle Parallelen – Rassenkrieg, Eskalation, Entmenschlichung –, aber keine direkte Kontinuität [[Kundrus 2005]]."
  ],
  k: [
    ["Kolonien waren für Deutschland ein Randthema.", "Die deutsche Kolonialherrschaft war kurz, aber folgenreich; der Völkermord an Herero und Nama wurde 2021 von der Bundesregierung politisch als solcher anerkannt."]
  ],
  q: ["Häußler 2021", "Chamberlain 2014", "Lowes 2021", "Kundrus 2005"] },
// ---------- Zeitalter der Weltkriege ----------
{ id: "erster-weltkrieg", ue: "weltkriege", n: "Der Erste Weltkrieg", d: "1914 – 1918",
  t: [
    "Nach dem Attentat von Sarajevo im Juni 1914 führte die Julikrise in wenigen Wochen zum Krieg zwischen den Mittelmächten und der Entente. Der erwartete kurze Krieg erstarrte im Westen zum Stellungskrieg; Schlachten wie Verdun und an der Somme kosteten Hunderttausende das Leben. Maschinengewehr, Artillerie, Giftgas, U-Boote und Flugzeuge machten ihn zum ersten industriellen Massenkrieg.",
    "Die Heimatfront litt unter Hunger und Mangel. 1917 traten die USA in den Krieg ein, in Russland stürzten Revolutionen den Zaren. Im November 1918 brach das Kaiserreich zusammen. Rund 17 Millionen Menschen starben; vier Kaiserreiche zerfielen, und die Friedensverträge von 1919 hinterließen eine instabile Ordnung.",
    "Der Erste Weltkrieg war der erste große industrialisierte Krieg und brachte den „totalen Krieg“ hervor: Der Stillstand an der Westfront übte gewaltigen Druck auf die Gesellschaften aus, und die Grenze zwischen Front und Heimat, Militär und Zivilbevölkerung löste sich zunehmend auf [[Chickering 2000]].",
    "Am Ende des Krieges stand eine Pandemie. Die „Spanische Grippe“ verlief 1918 bis 1920 in drei Wellen und forderte nach neueren Schätzungen rund 50 Millionen Tote – vielleicht noch deutlich mehr [[Johnson 2002]]. Neue Archivfunde deuten darauf hin, dass sie im Winter 1917/18 in China begann und sich entlang der militärischen Versorgungswege zur Westfront weltweit verbreitete [[Humphries 2014]]."
  ],
  k: [
    ["Deutschland trug die alleinige Schuld am Krieg.", "Die Debatte reicht von Fritz Fischers These deutscher Kriegsziele bis zu Deutungen, nach denen mehrere Mächte wie „Schlafwandler“ in den Krieg schlitterten. Unbestritten ist eine erhebliche Verantwortung der deutschen und österreichischen Führung in der Julikrise."],
    ["Das deutsche Heer war „im Felde unbesiegt“ und wurde von der Heimat erdolcht.", "Die „Dolchstoßlegende“ ist widerlegt: Die militärische Führung selbst verlangte im Herbst 1918 Waffenstillstandsverhandlungen, weil der Krieg verloren war."]
  ],
  q: ["Neilson 2014", "Chickering 2000", "Johnson 2002", "Humphries 2014"] },
{ id: "weimarer-republik", ue: "weltkriege", n: "Die Weimarer Republik", d: "1918/19 – 1933",
  t: [
    "Aus der Novemberrevolution ging die erste deutsche Demokratie hervor, mit Frauenwahlrecht und einer modernen Verfassung. Sie hatte von Anfang an schwere Lasten zu tragen: die Niederlage, den als Diktat empfundenen Versailler Vertrag, Putschversuche von links und rechts, politische Morde und 1923 die Hyperinflation.",
    "Nach einigen stabileren Jahren unter Außenminister Stresemann traf die Weltwirtschaftskrise ab 1929 Deutschland besonders hart. Die Arbeitslosigkeit stieg auf rund sechs Millionen, Präsidialkabinette regierten mit Notverordnungen und harter Sparpolitik. Die NSDAP wuchs von einer Splitterpartei zur stärksten Kraft; am 30. Januar 1933 ernannte Reichspräsident Hindenburg Hitler zum Reichskanzler.",
    "Die Hyperinflation von 1923 gilt im Gedächtnis als eine Wurzel von Hitlers Aufstieg. Viele Historiker hielten die Inflationspolitik der frühen 1920er-Jahre dennoch für nützlich, weil sie Wachstum förderte und Reparationen verringerte. Niall Ferguson widerspricht: Die Inflation sei eine vermeidbare Katastrophe gewesen; 1920 hätte es Alternativen zur Stabilisierung der Währung gegeben, die an langfristigen Schwächen der politischen Institutionen scheiterten [[Ferguson 1995]].",
    "Für den Aufstieg der NSDAP nennt die Forschung mehrere Faktoren. Eine Auswertung von vier Wahlen zwischen 1930 und 1933 in tausend Bezirken zeigt: Wo die Sparpolitik in der Weltwirtschaftskrise härter ausfiel, war die Not größer und der Stimmenanteil der NSDAP höher [[Galofré-Vilà 2021]]. Überraschend ist ein zweiter Befund: In Städten mit dichtem Vereinsleben traten Menschen schneller in die NSDAP ein – soziale Netzwerke halfen der Partei, sich auszubreiten [[Satyanath 2017]]."
  ],
  k: [
    ["Vor allem Arbeitslose wählten Hitler.", "Statistische Analysen zeigen: Arbeitslose wandten sich eher der KPD zu. Die NSDAP gewann besonders unter selbstständigen Mittelständlern, Bauern und Protestanten."],
    ["Hitler wurde demokratisch zum Kanzler gewählt.", "Die NSDAP erhielt in freien Wahlen nie eine Mehrheit. Hitler wurde vom Reichspräsidenten ernannt, nachdem konservative Eliten glaubten, ihn „einrahmen“ zu können."]
  ],
  q: ["King 2008", "Galofré-Vilà 2021", "Ferguson 1995", "Satyanath 2017"] },
{ id: "ns-holocaust", ue: "weltkriege", n: "NS-Diktatur und Holocaust", d: "1933 – 1945",
  t: [
    "Innerhalb weniger Monate nach 1933 beseitigten die Nationalsozialisten Grundrechte, Parteien, Gewerkschaften und freie Presse. Politische Gegner kamen in Konzentrationslager. Jüdinnen und Juden wurden durch Gesetze wie die Nürnberger Gesetze 1935 schrittweise entrechtet, ausgeplündert und bei den Novemberpogromen 1938 offen angegriffen.",
    "Mit dem Krieg im Osten ging das Regime zum Massenmord über. Einsatzgruppen erschossen ab 1941 Hunderttausende Juden; in Vernichtungslagern wie Auschwitz-Birkenau, Treblinka und Sobibor wurden Menschen industriell ermordet. Rund sechs Millionen europäische Juden fielen dem Holocaust zum Opfer, dazu Hunderttausende Sinti und Roma, Menschen mit Behinderungen, sowjetische Kriegsgefangene und viele andere.",
    "Widerstand kam aus verschiedenen Richtungen – von Arbeitern, Kirchenleuten, Studierenden wie der Weißen Rose und Offizieren des 20. Juli 1944 –, blieb aber eine Minderheit.",
    "Was befähigte Millionen Deutsche, den Mord an den Juden zu begehen oder hinzunehmen? Thomas Kühne nennt neben Judenhass und Zwang den Wunsch nach einer geeinten „Volksgemeinschaft“: Die Nationalsozialisten nutzten Bedürfnisse nach Zugehörigkeit und Solidarität, um eine Täternation zu formen [[Kühne 2010]]. Das Bild einer sich vollständig „selbst überwachenden“ Gesellschaft relativiert Katrina Hubbard-Hall: Neben Denunzianten arbeitete die Gestapo regelmäßig mit bezahlten Informanten [[Hubbard-Hall 2009]].",
    "Täter waren nicht nur Deutsche. Im Sommer 1941 ermordeten Einwohner des polnischen Städtchens Jedwabne 1.600 jüdische Nachbarn, bis auf sieben alle Juden des Ortes. Die deutsche Armee erzwang das Massaker nicht, und die Täter kannten ihre Opfer persönlich als Schulkameraden, Händler und Nachbarn [[Gross 2001]]."
  ],
  k: [
    ["Die Wannseekonferenz beschloss den Holocaust.", "Der Massenmord hatte 1942 längst begonnen. Die Konferenz diente der Koordination zwischen den Behörden; die Forschung verbindet sie mit einer Grundsatzentscheidung Hitlers im Dezember 1941."],
    ["Die Wehrmacht blieb „sauber“, nur SS und Polizei begingen die Verbrechen.", "Die Forschung hat die Beteiligung der Wehrmacht an Massenmorden, am Hungertod sowjetischer Kriegsgefangener und am Vernichtungskrieg umfassend belegt."]
  ],
  q: ["Gerlach 1998", "Wolf 2015", "Kershaw 1998", "Longerich 2015", "Kühne 2010", "Hubbard-Hall 2009", "Gross 2001"] },
{ id: "zweiter-weltkrieg", ue: "weltkriege", n: "Der Zweite Weltkrieg", d: "1939 – 1945",
  t: [
    "Mit dem Überfall auf Polen am 1. September 1939 begann Deutschland den Zweiten Weltkrieg; die Sowjetunion besetzte nach dem Hitler-Stalin-Pakt Ostpolen. Nach schnellen Siegen über Polen, Dänemark, Norwegen, die Benelux-Staaten und Frankreich scheiterte Deutschland 1940 in der Luftschlacht um England.",
    "Der Angriff auf die Sowjetunion im Juni 1941 war als Vernichtungskrieg geplant. Japan griff im Dezember 1941 Pearl Harbor an und machte den Krieg global. Nach den Wendepunkten von Stalingrad, El Alamein und Midway drängten die Alliierten die Achsenmächte zurück. Am 8. Mai 1945 kapitulierte die Wehrmacht bedingungslos, im August nach den Atombombenabwürfen auf Hiroshima und Nagasaki auch Japan. Über 60 Millionen Menschen starben, die Mehrheit von ihnen Zivilisten.",
    "Die globale Geschichtsschreibung fasst den Krieg weiter: Andrew Buchanan deutet den eigentlichen Weltkrieg von 1941 bis 1945 als Höhepunkt eines Zyklus regionaler Kriege und Revolutionen von der japanischen Invasion der Mandschurei 1931 bis zum Koreakrieg 1953; sein wichtigstes Ergebnis sei die amerikanische Hegemonie gewesen [[Buchanan 2022]].",
    "Der Überfall auf die Sowjetunion war der größte und verlustreichste Feldzug der Militärgeschichte. David Stahel zeigt, dass der Verschleiß der Panzergruppen schon im Sommer 1941 die gesamte Invasion untergrub [[Stahel 2009]]. Die deutsche Wirtschaft war 1939 weniger krisenhaft, als ihre Gegner annahmen; Hitler wollte sie früh für den „totalen Krieg“ mobilisieren, scheiterte aber an der schlechten Organisation des NS-Staates [[Overy 1994]]."
  ],
  k: [
    ["Die Bombardierung deutscher Städte entschied den Krieg.", "Ihre militärische Wirkung ist bis heute umstritten. Entscheidend waren die Kämpfe an der Ostfront, wo der Großteil der deutschen Verluste entstand, sowie die alliierte Überlegenheit an Material."]
  ],
  q: ["Buchanan 2022", "Stahel 2009", "Overy 1994"] },
// ---------- Kalter Krieg ----------
{ id: "blockbildung", ue: "kalter-krieg", n: "Die Teilung der Welt", d: "1945 – 1962",
  t: [
    "Die Siegermächte des Zweiten Weltkriegs zerfielen rasch in zwei Lager. Die USA setzten auf Eindämmung des Kommunismus und halfen Westeuropa mit dem Marshallplan beim Wiederaufbau; die Sowjetunion errichtete in Ostmitteleuropa kommunistische Regime. Ein „Eiserner Vorhang“ teilte Europa.",
    "Militärbündnisse – NATO 1949 und Warschauer Pakt 1955 – standen sich gegenüber, beide Seiten rüsteten mit Atomwaffen auf. Heiß wurde der Kalte Krieg in Stellvertreterkriegen wie in Korea. In der Kubakrise 1962 stand die Welt am Rand eines Atomkriegs; danach suchten beide Seiten Wege, Krisen zu entschärfen.",
    "Deutschland wurde zum Brennpunkt: Als die Westmächte 1948 in ihren Zonen eine Währungsreform durchführten, sperrte die Sowjetunion die Zufahrtswege nach West-Berlin. Fast ein Jahr lang versorgten amerikanische und britische Flugzeuge die Stadt über die Luftbrücke, bis die Blockade im Mai 1949 endete.",
    "In Asien siegten 1949 die Kommunisten unter Mao Zedong im chinesischen Bürgerkrieg. Der Koreakrieg (1950–1953) kostete Millionen Menschen das Leben und endete mit einem Waffenstillstand, der die Halbinsel bis heute teilt. In Osteuropa schlug die Sowjetunion Aufstände nieder, in der DDR am 17. Juni 1953 und in Ungarn 1956. Seit 1957 der erste Satellit Sputnik startete, wurde der Wettlauf auch im Weltraum ausgetragen.",
    "Nach der Kubakrise richteten Washington und Moskau 1963 einen direkten Fernschreibdraht ein („heißer Draht“) und schlossen einen Vertrag über das Verbot oberirdischer Atomtests. Das „Gleichgewicht des Schreckens“ – die Gewissheit gegenseitiger Vernichtung im Atomkrieg – trug dazu bei, dass die Supermächte nie direkt gegeneinander kämpften.",
    "Der Marshallplan war nicht nur ein Akt der Großzügigkeit: Weil die USA die Sowjetunion nicht ernsthaft einbeziehen wollten, sah Moskau seine Sicherheit bedroht und verschärfte seinen Griff auf Osteuropa, was die Teilung Europas verfestigte [[Cox & Kennedy-Pipe 2005]]. Der Koreakrieg militarisierte den Konflikt und zementierte die Teilungen Koreas, Deutschlands und Chinas für Generationen [[Stueck 2002]].",
    "Die Supermächte trugen den Kalten Krieg auch in die „Dritte Welt“, von Iran über Angola bis Nicaragua; die Ressentiments gegen diese Interventionen prägen viele Konflikte bis heute [[Westad 2005]]."
  ],
  k: [
    ["Der Kalte Krieg hielt Ost und West vollständig getrennt.", "Handel über den Eisernen Vorhang gab es durchgehend, wenn auch stark eingeschränkt; er wurde bis 1989 allmählich leichter."],
    ["Der Kalte Krieg blieb „kalt“.", "Für Europa und Nordamerika weitgehend zutreffend; in Korea, Vietnam, Afghanistan, Angola und anderen Ländern forderten mit dem Ost-West-Konflikt verbundene Kriege Millionen Tote."]
  ],
  q: ["Campos 2024", "Cox & Kennedy-Pipe 2005", "Stueck 2002", "Westad 2005"] },
{ id: "dekolonisation", ue: "kalter-krieg", n: "Dekolonisation", d: "1945 – 1975",
  t: [
    "Nach 1945 lösten sich die europäischen Kolonialreiche auf. Indien und Pakistan wurden 1947 unabhängig, Indonesien 1949; 1960 erlangten 17 afrikanische Staaten die Unabhängigkeit. Manchmal verlief der Übergang verhandelt, oft blutig – wie im Algerienkrieg gegen Frankreich oder in den Kriegen um Indochina.",
    "Die neuen Staaten suchten auf der Konferenz von Bandung 1955 einen eigenen Weg zwischen den Blöcken. Zugleich verflocht sich der Ost-West-Konflikt mit dem Nord-Süd-Gegensatz: Beide Supermächte umwarben die „Dritte Welt“ mit Hilfe und Waffen.",
    "In Asien hatte der Zweite Weltkrieg die Kolonialherrschaft erschüttert: Japan hatte Briten, Franzosen und Niederländer zeitweise vertrieben, und nach 1945 ließ sich die alte Ordnung nicht wiederherstellen. Die Teilung Britisch-Indiens 1947 in Indien und Pakistan war von Gewalt und Vertreibungen begleitet, bei denen Hunderttausende starben und Millionen Menschen flohen. In Vietnam besiegte die Viet Minh die französische Armee 1954 bei Điện Biên Phủ.",
    "In Afrika wurde Ghana 1957 unter Kwame Nkrumah als erste Kolonie südlich der Sahara unabhängig. Im Kongo führte der überstürzte Abzug Belgiens 1960 in eine Krise, in der Ministerpräsident Patrice Lumumba ermordet wurde. Portugal hielt seine Kolonien Angola und Mosambik in langen Kriegen bis 1974/75; erst die Nelkenrevolution in Lissabon beendete diese Herrschaft.",
    "Die Grenzen der neuen Staaten folgten oft kolonialen Verwaltungsgrenzen. Wirtschaftlich blieben viele Länder von Rohstoffexporten abhängig – Kritiker sprachen von „Neokolonialismus“. 1960 erklärte die UN-Generalversammlung das Recht aller Völker auf Unabhängigkeit; mit den neuen Mitgliedern veränderten sich die Mehrheiten in den Vereinten Nationen grundlegend.",
    "Das Ende der Imperien war kein zwangsläufiger Übergang zu Nationalstaaten. Antikoloniale Politiker wie Nkrumah, Williams und Nyerere entwarfen Alternativen zur internationalen Hierarchie, etwa regionale Föderationen und eine Neue Weltwirtschaftsordnung [[Getachew 2019]]. Martin Thomas verknüpft die Dekolonisation mit der Beschleunigung der Globalisierung, mit Migration und neuen Bündnissen, aber auch mit Teilungen und Kriegen [[Thomas 2024]].",
    "Eine Folge blieb lange verborgen: Weiße Siedler und Geschäftsleute zogen ihr Kapital in Steueroasen ab, die in den 1950er- und 1960er-Jahren expandierten und später Entwicklungsländern Steuereinnahmen entzogen [[Ogle 2020]]."
  ],
  k: [
    ["Die Kolonialmächte gaben ihre Kolonien freiwillig auf.", "Unabhängigkeit wurde meist durch Bewegungen in den Kolonien erkämpft, mal gewaltfrei wie in Indien, mal in langen Kriegen."],
    ["Die Grenzen Afrikas wurden 1884/85 auf der Berliner Konferenz gezogen.", "Die Konferenz regelte vor allem Verfahrensregeln für Gebietsansprüche und den Kongo; die meisten Grenzen entstanden erst in späteren Verträgen zwischen den Kolonialmächten und durch Eroberung vor Ort."]
  ],
  q: ["Parker 2006", "Jansen 2013", "Getachew 2019", "Thomas 2024", "Ogle 2020"] },
{ id: "zwei-deutsche-staaten", ue: "kalter-krieg", n: "Zwei deutsche Staaten", d: "1949 – 1990",
  t: [
    "1949 entstanden aus den Besatzungszonen die Bundesrepublik und die DDR. Die Bundesrepublik wurde unter Adenauer eine parlamentarische Demokratie mit sozialer Marktwirtschaft und band sich an den Westen; das „Wirtschaftswunder“ brachte breiten Wohlstand. Die DDR war eine Diktatur der SED mit Planwirtschaft und Staatssicherheit.",
    "Bis 1961 flohen rund drei Millionen Menschen aus der DDR in den Westen; dann ließ die SED die Mauer bauen. Willy Brandts Ostpolitik ab 1969 setzte auf „Wandel durch Annäherung“. In beiden Staaten blieb der Umgang mit der NS-Vergangenheit lange schwierig; im Westen brachten die Auschwitz-Prozesse und die Bewegung von 1968 eine Wende.",
    "Das „Wirtschaftswunder“ wird oft mit Ludwig Erhards Reformen und dem Marshallplan erklärt. Tamás Vonyó betont dagegen Kriegsfolgen: Die industrielle Basis war durch den Krieg gewachsen, Millionen Vertriebene brachten Arbeitskräfte, und die westdeutsche Marktwirtschaft war in Wahrheit eine Wirtschaft regulierter Märkte und staatlicher Eingriffe [[Vonyó 2018]].",
    "In den 1950er-Jahren verließ jeder sechste Ostdeutsche die DDR; diese Abwanderung zwang Ulbricht und Chruschtschow zum Mauerbau am 13. August 1961. Paradoxerweise wurde der DDR später ihre internationale Anerkennung zum Verhängnis, weil sie eine Menschenrechtsbewegung freisetzte [[Major 2009]]. Die Überwachung durch die Stasi wirkte lange nach: Wo mehr Spitzel tätig waren, ist das Vertrauen in Mitmenschen und Institutionen bis heute geringer, Einkommen sind niedriger und Arbeitslosigkeit höher [[Lichter 2020]]."
  ],
  k: [
    ["Die Teilung ist ein „natürliches Experiment“ zu den Folgen des Kommunismus.", "Ost und West unterschieden sich schon vor 1945; zudem floh bis 1961 eine Auswahl der Bevölkerung in den Westen. Vergleiche müssen das berücksichtigen."]
  ],
  q: ["Becker 2020", "Vonyó 2018", "Major 2009", "Lichter 2020"] },
{ id: "umbruch-1989", ue: "kalter-krieg", n: "Der Umbruch 1989–1991", d: "1985 – 1991",
  t: [
    "Michail Gorbatschow versuchte ab 1985, die Sowjetunion mit Offenheit und Umbau zu reformieren, und verzichtete darauf, die Satellitenstaaten mit Gewalt zu halten. In Polen erzwang die Solidarność 1989 halbfreie Wahlen, Ungarn öffnete die Grenze nach Österreich.",
    "In der DDR flohen Tausende über Ungarn und die Prager Botschaft; zugleich wuchsen die Montagsdemonstrationen in Leipzig, am 9. Oktober auf rund 70.000 Menschen. Am 9. November 1989 öffnete sich die Mauer. Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei, und Ende 1991 löste sich die Sowjetunion auf.",
    "Gorbatschows Reformen hießen Glasnost (Offenheit) und Perestroika (Umbau). Mit dem Abzug aus Afghanistan, Abrüstungsverträgen wie dem INF-Vertrag 1987 und der Absage an die Breschnew-Doktrin, die das Eingreifen in sozialistische Bruderstaaten erlaubt hatte, veränderte er die Weltpolitik. Im eigenen Land verschärfte sich aber die Wirtschaftskrise, und die Nationalitäten der Sowjetunion – zuerst die baltischen Staaten – forderten Unabhängigkeit.",
    "Die Revolutionen von 1989 verliefen meist friedlich: In der Tschechoslowakei brachte die „Samtene Revolution“ den Dissidenten Václav Havel ins Präsidentenamt, in Bulgarien trat die Parteiführung zurück. Nur in Rumänien endete der Umbruch blutig; Diktator Nicolae Ceaușescu wurde im Dezember 1989 hingerichtet.",
    "Die deutsche Einheit wurde 1990 außenpolitisch im Zwei-plus-Vier-Vertrag mit den vier Siegermächten abgesichert; das vereinte Deutschland blieb in der NATO und erkannte die Oder-Neiße-Grenze zu Polen endgültig an. Nach einem gescheiterten Putsch kommunistischer Hardliner im August 1991 lösten Russland, die Ukraine und Belarus im Dezember die Sowjetunion auf.",
    "Die Öffnung der Berliner Mauer am 9. November 1989 war kein geplantes Zugeständnis, sondern ein Versehen: ein nachlässig formuliertes Papier und eine missglückte Pressekonferenz, verbunden mit dem Mut gewöhnlicher Menschen [[Sarotte 2014]]. Osteuropa war schon vorher kein isolierter Raum; „1989“ markierte eine Entscheidung lokaler Eliten darüber, welche Form die Globalisierung annehmen sollte [[Mark u. a. 2019]].",
    "Philipp Ther widerspricht der Annahme, die „Schocktherapie“ sei Grundlage des späteren Wachstums gewesen; entscheidend seien Humankapital und eine „Transformation von unten“. Die neoliberalen Reformen veränderten auch Westeuropa, besonders das vereinte Deutschland [[Ther & Hughes-Kreutzmüller 2016]]."
  ],
  k: [
    ["Der Mauerfall war geplant.", "Die Öffnung am 9. November geschah ungeplant: Günter Schabowski verlas eine neue Reiseregelung missverständlich als sofort gültig, worauf Tausende an die Grenzübergänge strömten."],
    ["Die DDR brach vor allem wirtschaftlich zusammen.", "Wirtschaftlicher Niedergang spielte eine Rolle, doch entscheidend war der Massenprotest, der die Angst überwand und die Legitimität des Regimes zerstörte."],
    ["Dem Westen wurde 1990 vertraglich zugesagt, die NATO nicht nach Osten zu erweitern.", "Ein solches Versprechen steht in keinem Vertrag. Akten belegen aber mündliche Äußerungen westlicher Politiker in diese Richtung während der Verhandlungen 1990; wie verbindlich sie waren und worauf sie sich bezogen, ist in der Forschung umstritten."]
  ],
  q: ["Lohmann 1994", "Kowalczuk 2022", "Taubman 2017", "Sarotte 2014", "Mark u. a. 2019", "Ther & Hughes-Kreutzmüller 2016"] },
// ---------- Zeitgeschichte seit 1991 ----------
{ id: "globalisierung", ue: "gegenwart", n: "Globalisierung und digitale Revolution", d: "seit 1991",
  t: [
    "Nach dem Ende des Kalten Krieges wuchs der Welthandel rasant. China trat 2001 der Welthandelsorganisation bei und wurde zur „Werkbank der Welt“; Hunderte Millionen Menschen in Asien entkamen der extremen Armut. In Industrieländern verloren dagegen manche Regionen Industriearbeitsplätze dauerhaft.",
    "Das Internet, ab den 2000er-Jahren Smartphones und soziale Medien, veränderten Arbeit, Kommunikation und Politik. Digitale Medien erleichtern Information und Beteiligung, gehen aber auch mit Desinformation und Polarisierung einher. Die Finanzkrise 2008 und die Corona-Pandemie zeigten, wie eng und verwundbar die Welt verflochten ist.",
    "Grundlage des Wachstums waren sinkende Transportkosten – vor allem durch den Standardcontainer –, der Abbau von Zöllen und die Öffnung früher abgeschotteter Volkswirtschaften in Osteuropa, China und Indien. Produktionsketten verteilten sich über viele Länder: Ein Smartphone oder Auto entsteht heute aus Teilen von Dutzenden Zulieferern auf mehreren Kontinenten.",
    "Die Finanzkrise ab 2007/08 begann mit dem Zusammenbruch des US-Immobilienmarkts und weitete sich nach der Pleite der Bank Lehman Brothers zur weltweiten Wirtschaftskrise aus; Staaten retteten Banken mit Milliardensummen. In Europa folgte die Staatsschuldenkrise im Euroraum. Die Corona-Pandemie ab 2020 unterbrach Lieferketten, und viele Staaten begannen, wichtige Produktion wieder näher an sich zu holen.",
    "Zu den großen Fragen der Gegenwart gehört der Klimawandel: Die Erwärmung der Erde durch Treibhausgase aus Kohle, Öl und Gas ist wissenschaftlich gut belegt. Mit dem Pariser Abkommen von 2015 vereinbarten fast alle Staaten, die Erwärmung auf deutlich unter zwei Grad zu begrenzen; die Umsetzung bleibt umstritten. Daneben verändern künstliche Intelligenz und die Macht großer Digitalkonzerne Wirtschaft und Öffentlichkeit.",
    "Zwischen 1988 und 2008 verschob sich die weltweite Einkommensverteilung: Durch den Aufstieg Chinas entstand eine globale Mittelklasse; die größten Gewinner waren Menschen um den Median und das oberste Prozent, die schwächsten Zuwächse hatten Unter- und Mittelschichten reicher Länder [[Lakner & Milanovic 2015]]. In den USA führte die chinesische Importkonkurrenz zu Arbeitslosigkeit und niedrigeren Löhnen und erklärt ein Viertel des Rückgangs der Industriebeschäftigung [[Autor u. a. 2013]].",
    "Die digitale Revolution schuf neue Ungleichheiten. Die Kluft beim Besitz von Geräten dürfte sich schließen, die Unterschiede bei Kompetenzen und Nutzung werden dagegen eher wachsen [[van Dijk & Hacker 2003]]."
  ],
  k: [
    ["Vom Freihandel profitieren alle.", "Gesamtwirtschaftlich gibt es Gewinne, doch die Verluste konzentrierten sich auf bestimmte Regionen und Branchen. Dort stiegen Arbeitslosigkeit und die Zustimmung zu nationalistischen und rechtsradikalen Parteien."],
    ["Die Globalisierung ist ein Phänomen erst seit 1990.", "Wirtschaftshistoriker sprechen von einer „ersten Globalisierung“ vor 1914, als Handel, Kapitalverkehr und Auswanderung schon ähnlich groß waren; der Erste Weltkrieg und die Weltwirtschaftskrise kehrten diesen Trend für Jahrzehnte um."]
  ],
  q: ["Autor 2016", "Colantone 2018", "Lorenz-Spreen 2022", "Lakner & Milanovic 2015", "Autor u. a. 2013", "van Dijk & Hacker 2003"] },
{ id: "europa-integration", ue: "gegenwart", n: "Die Europäische Union", d: "seit 1992",
  t: [
    "Mit dem Vertrag von Maastricht 1992 wurde aus der Wirtschaftsgemeinschaft die Europäische Union mit gemeinsamer Außenpolitik und dem Ziel einer Währungsunion. 2002 kam das Euro-Bargeld, 2004 und 2007 traten zwölf Staaten aus Mittel- und Osteuropa bei.",
    "Krisen prüften den Zusammenhalt: die Eurokrise ab 2010, die Fluchtbewegung 2015, der Austritt Großbritanniens 2020. Der russische Angriff auf die Ukraine 2022 zwang die EU zu einer gemeinsamen Sicherheits- und Rüstungspolitik in bislang unbekanntem Ausmaß.",
    "Die Wurzeln reichen weiter zurück: 1951 gründeten Frankreich, die Bundesrepublik, Italien und die Benelux-Staaten die Europäische Gemeinschaft für Kohle und Stahl (Montanunion), 1957 folgten mit den Römischen Verträgen die Europäische Wirtschaftsgemeinschaft und Euratom. Der Gedanke dahinter: Wer Kohle und Stahl gemeinsam verwaltet, kann gegeneinander keinen Krieg mehr führen. Durch die Beitritte Dänemarks, Irlands und Großbritanniens (1973), Griechenlands (1981) sowie Spaniens und Portugals (1986) wuchs die Gemeinschaft auf zwölf Mitglieder.",
    "Die Organe der EU verbinden zwischenstaatliche und überstaatliche Elemente: Im Europäischen Rat und im Rat der EU verhandeln die Regierungen, die Kommission schlägt Gesetze vor und überwacht ihre Umsetzung, das seit 1979 direkt gewählte Europäische Parlament entscheidet in den meisten Bereichen gleichberechtigt mit, und der Europäische Gerichtshof sichert die einheitliche Auslegung des Rechts. Der Vertrag von Lissabon (in Kraft seit 2009) stärkte das Parlament und schuf das Amt eines Hohen Vertreters für die Außen- und Sicherheitspolitik.",
    "Der Schengen-Raum ohne Grenzkontrollen und der Binnenmarkt mit freiem Verkehr von Waren, Dienstleistungen, Kapital und Personen gehören zu den greifbarsten Ergebnissen. Zugleich wuchs die Kritik an einem „Demokratiedefizit“ und an der Ferne Brüssels; in vielen Ländern gewannen europaskeptische Parteien an Zuspruch. Ob die EU eher ein Bund von Staaten oder ein werdender Bundesstaat sein soll, ist bis heute offen.",
    "Seit Maastricht ist die europäische Integration politisiert: Wahlen und Referenden machten die Präferenzen der Bürger und die Frage der Identität entscheidend [[Hooghe & Marks 2009]]. Zugleich wuchs die Tätigkeit der EU ohne neue supranationale Institutionen, ein Muster, das als „neuer Intergouvernementalismus“ beschrieben wird [[Bickerton u. a. 2014]].",
    "Die Eurokrise war auch eine Legitimitätskrise: Die Politik, ab 2010 „nach Regeln zu regieren und nach Zahlen zu herrschen“, schwächte die Wirtschaft und erhöhte die politische Volatilität [[Schmidt 2020]]."
  ],
  k: [
    ["EU-Gesetze werden von nicht gewählten Brüsseler Beamten gemacht.", "Die Kommission hat das Vorschlagsrecht; beschlossen werden Gesetze in der Regel gemeinsam vom direkt gewählten Europäischen Parlament und vom Rat, in dem die gewählten Regierungen der Mitgliedstaaten vertreten sind."],
    ["Die europäische Einigung war vor allem ein Friedensprojekt.", "Frieden war ein zentrales Motiv, doch der Historiker Alan Milward betonte, dass die Integration vor allem den wirtschaftlichen Interessen der Nationalstaaten diente und diese eher stärkte als schwächte („The European Rescue of the Nation-State“, 1992)."]
  ],
  q: ["Genini 2025", "Hooghe & Marks 2009", "Bickerton u. a. 2014", "Schmidt 2020"] },
{ id: "neue-konflikte", ue: "gegenwart", n: "Neue Kriege und die Rückkehr der Großmächte", d: "seit 2001",
  t: [
    "Die Anschläge vom 11. September 2001 führten zu Kriegen in Afghanistan und im Irak. Der Arabische Frühling 2011 brachte Hoffnungen auf Demokratie, mündete aber vielerorts in Bürgerkriege wie in Syrien.",
    "Mit der Annexion der Krim 2014 und dem umfassenden Angriff auf die Ukraine 2022 kehrte der Eroberungskrieg nach Europa zurück. In Deutschland rief Bundeskanzler Scholz eine „Zeitenwende“ in der Sicherheitspolitik aus. Die Rivalität zwischen den USA und China prägt eine Weltordnung, in der mehrere Mächte um Einfluss ringen.",
    "Der „Krieg gegen den Terror“ veränderte die internationale Politik: Die Intervention in Afghanistan stürzte 2001 die Taliban, doch nach zwanzig Jahren zogen die USA und ihre Verbündeten 2021 ab, und die Taliban übernahmen erneut die Macht. Der Irakkrieg 2003 wurde mit angeblichen Massenvernichtungswaffen begründet, die nie gefunden wurden; im Chaos danach entstand unter anderem der „Islamische Staat“, der 2014 große Teile Iraks und Syriens beherrschte.",
    "Neben Kriegen zwischen Staaten prägen Bürgerkriege, Cyberangriffe, Desinformation und der Kampf um Rohstoffe und Lieferketten die Konflikte der Gegenwart. Die Politikwissenschaftlerin Mary Kaldor und in Deutschland Herfried Münkler beschrieben als „neue Kriege“ Konflikte, in denen nichtstaatliche Akteure, Warlords und Kriegsökonomien die Grenze zwischen Krieg und Kriminalität verwischen. Der Angriff der Hamas auf Israel am 7. Oktober 2023 und der folgende Krieg in Gaza zeigten zudem, wie regionale Konflikte die Weltpolitik erschüttern.",
    "Mary Kaldor beschreibt „neue Kriege“, in denen Krieg und Kriminalität verschwimmen und die eher gemeinsames Unternehmen der Kriegsparteien als Kräftemessen sind [[Kaldor 2013]]. Nach der Annexion der Krim 2014 wurde „hybride Kriegführung“ zum Schlagwort; Bettina Renz hält den Ansatz für nicht neu und das Konzept für irreführend in Bezug auf russische Fähigkeiten [[Renz 2016]].",
    "John Mearsheimer sieht die liberale internationale Ordnung nach dem Kalten Krieg als zum Scheitern verurteilt: Nationalismus, Souveränitätsansprüche und die Folgen der Hyperglobalisierung untergruben sie, und sie beschleunigte den Aufstieg Chinas zu einer multipolaren Welt [[Mearsheimer 2019]]."
  ],
  k: [
    ["Nach 1991 war die Geschichte „zu Ende“.", "Francis Fukuyamas These vom Sieg der liberalen Demokratie wurde vielfach missverstanden und von den Entwicklungen seit 2001 deutlich in Frage gestellt."],
    ["Die „neuen Kriege“ sind etwas völlig Neues.", "Der Politikwissenschaftler Stathis Kalyvas (2001) wies darauf hin, dass Plünderung, Kriegsökonomien und Gewalt gegen Zivilisten auch frühere Bürgerkriege prägten; neu sei vor allem die Wahrnehmung nach dem Ende des Kalten Krieges."]
  ],
  q: ["Mello 2024", "Kaldor 2013", "Renz 2016", "Mearsheimer 2019"] },
// ---------- Unterkapitel (zweite Ebene) ----------
{ id: "hanse", ue: "stadt-landesausbau", n: "Die Hanse", d: "ca. 1150 – 1669",
  t: [
    "Die Hanse war ein Zusammenschluss niederdeutscher Kaufleute und später von Städten, der den Handel im Nord- und Ostseeraum über Jahrhunderte bestimmte. Ausgangspunkt war Lübeck, 1143 gegründet und 1159 unter Heinrich dem Löwen neu gegründet. Von dort aus knüpften Kaufleute Verbindungen nach Gotland, Nowgorod, Bergen, London und Brügge, wo die Hanse Niederlassungen, die Kontore, unterhielt: den Peterhof in Nowgorod, die Deutsche Brücke in Bergen, den Stalhof in London und das Kontor in Brügge.",
    "Gehandelt wurden vor allem Massengüter: Getreide und Holz aus dem Osten, Pelze und Wachs aus Russland, Stockfisch aus Norwegen, Salz aus Lüneburg, Tuch aus Flandern und England. Das wichtigste Schiff war die Kogge. Im Krieg gegen den dänischen König Waldemar IV. setzten die Städte im Frieden von Stralsund 1370 ihre Vorrechte durch – der Höhepunkt ihrer Macht. Beraten wurde auf den Hansetagen, meist in Lübeck.",
    "Seit dem 15. Jahrhundert verlor die Hanse an Gewicht: Fürstenstaaten wie Dänemark, Schweden, Polen-Litauen und Moskau wurden stärker, niederländische Kaufleute machten Konkurrenz, und der Atlantikhandel verlagerte die Wirtschaftszentren. 1669 trat der letzte Hansetag zusammen. Lübeck, Hamburg und Bremen führen den Titel „Hansestadt“ bis heute.",
    "Der hansische Handel beruhte auf Netzwerken, Reputation und Vertrauen. Diese Einfachheit und Flexibilität half, das Gefälle zwischen West und Ost zu überbrücken, wurde um 1500 aber zur Grenze ihres Monopols [[Ewert & Selzer 2016]]. Die Hanse war keine politische Autorität, die ihre Mitglieder besteuern konnte; ihre Vereinbarungen mussten sich selbst durchsetzen [[Fink 2012]].",
    "Verständigung gelang oft ohne Übersetzung: Kaufleute sprachen ihre eigene Sprache und verstanden die verwandten Nachbarsprachen, eine Form der „Semikommunikation“ [[Braunmüller 1997]]."
  ],
  k: [
    ["Die Hanse war ein Städtebund mit fester Verfassung, Flotte und Mitgliederliste.", "Die Hanse besaß weder Gründungsurkunde noch stehendes Heer oder feste Mitgliedschaft; sie war ein lockeres, wandelbares Netzwerk von Kaufleuten und Städten, das nur zeitweise gemeinsam handelte."]
  ],
  q: ["Ewert & Selzer 2016", "Fink 2012", "Braunmüller 1997"] },
{ id: "westfaelischer-frieden", ue: "dreissigjaehriger-krieg", n: "Der Westfälische Frieden", d: "1643 – 1648",
  t: [
    "Ab 1643 verhandelten Gesandte fast aller europäischen Mächte in zwei westfälischen Städten: in Münster der Kaiser mit Frankreich, in Osnabrück mit Schweden und den protestantischen Reichsständen. Der Krieg ging während der Verhandlungen weiter. Am 24. Oktober 1648 wurden die Verträge unterzeichnet; schon im Januar 1648 hatten Spanien und die Niederlande in Münster einen eigenen Frieden geschlossen, der die Unabhängigkeit der Niederlande anerkannte.",
    "Der Frieden bestätigte den Augsburger Religionsfrieden und bezog nun auch die Reformierten ein. Für den Besitzstand der Konfessionen galt 1624 als Stichjahr. Die Reichsstände erhielten das Recht, Bündnisse untereinander und mit auswärtigen Mächten zu schließen, sofern sie sich nicht gegen Kaiser und Reich richteten. Frankreich gewann Rechte im Elsass, Schweden Vorpommern sowie Bremen und Verden; die Eidgenossenschaft schied faktisch aus dem Reich aus.",
    "Frankreich und Schweden wurden Garantiemächte des Friedens. Für das Heilige Römische Reich bedeutete der Frieden keine Auflösung: Es blieb bis 1806 ein Rechts- und Friedensverband, in dem Konflikte zunehmend vor den Reichsgerichten und auf dem Reichstag ausgetragen wurden.",
    "Die Internationalen Beziehungen sehen in 1648 den Beginn des souveränen Staatensystems. Andreas Osiander hält das für einen Mythos aus der Souveränitätsfixierung des 19. und 20. Jahrhunderts [[Osiander 2001]]. Benjamin Straumann liest die Verträge stattdessen als weltliche Verfassung des Reiches: Sie verpflichteten die Reichsstände zu proto-liberalen Religionsfreiheiten und hielten religiöse Argumente aus den Gerichten fern [[Straumann 2008]].",
    "Die Toleranz hatte Grenzen. Indem der Frieden die konfessionellen Rechte von Herrschern und Untertanen festschrieb, verfestigte er die konfessionelle Spaltung des Reiches [[Asch 2000]]."
  ],
  k: [
    ["Der Westfälische Frieden schuf das moderne System souveräner Staaten.", "Diese „Westfälische Ordnung“ ist vor allem eine Deutung der Politikwissenschaft des 20. Jahrhunderts; die Verträge selbst sprechen kaum von Souveränität, und das Reich blieb ein übergeordneter Verband (so etwa Andreas Osiander 2001)."]
  ],
  q: ["Osiander 2001", "Straumann 2008", "Asch 2000"] },
{ id: "wiener-kongress", ue: "nationalstaaten", n: "Der Wiener Kongress", d: "1814 – 1815",
  t: [
    "Nach dem Sieg über Napoleon berieten Monarchen und Diplomaten von September 1814 bis Juni 1815 in Wien über die Neuordnung Europas. Den Ton gaben die Großmächte Österreich, Russland, Preußen und Großbritannien an; der französische Außenminister Talleyrand erreichte, dass auch das besiegte Frankreich mitverhandeln konnte. Leiter war der österreichische Außenminister Klemens von Metternich.",
    "Leitideen waren Restauration, Legitimität und das Gleichgewicht der Mächte. Russland erhielt den größten Teil Polens, Preußen einen Teil Sachsens und das Rheinland, Österreich Venetien und die Lombardei. An die Stelle des 1806 aufgelösten Heiligen Römischen Reiches trat der Deutsche Bund, ein lockerer Bund souveräner Fürstentümer und freier Städte unter österreichischem Vorsitz. Die Schlussakte wurde am 9. Juni 1815 unterzeichnet, kurz vor Napoleons endgültiger Niederlage bei Waterloo.",
    "Die Wiener Ordnung bewahrte bis zum Krimkrieg 1853 den Frieden zwischen den Großmächten. Zugleich unterdrückte das „System Metternich“ liberale und nationale Bewegungen, etwa mit den Karlsbader Beschlüssen von 1819. Die Heilige Allianz von Russland, Österreich und Preußen wurde zum Sinnbild der Restauration.",
    "Der Wiener Kongress und das folgende „Kongresssystem“ bis 1822 waren der erste echte Versuch, eine internationale Ordnung für dauerhaften Frieden zu schaffen, zugleich aber auch ein Instrument der Gegenrevolution [[Jarrett 2013]]. Auch das Osmanische Reich spielte eine Rolle: Die Einbeziehung der russisch-osmanischen Streitfragen in Wien war ein osmanischer Vorschlag, den die Hohe Pforte am Ende selbst ablehnte [[Ozavci 2021]].",
    "In Wien wurde auch über die Abschaffung des Sklavenhandels verhandelt, verknüpft mit dem Kampf gegen die Barbareskenkorsaren; das zeigt die Ausdehnung humanitärer Normen und einer liberalen Ordnung über Europa hinaus [[Vick 2017]]."
  ],
  k: [
    ["Der Wiener Kongress war ein rückwärtsgewandtes Fürstentreffen voller Bälle („Der Kongress tanzt“).", "Der Historiker Paul W. Schroeder (1994) sah in ihm den Beginn einer neuen Praxis europäischer Diplomatie, die Konflikte durch Konferenzen und Ausgleich einhegte – bei aller Unterdrückung im Innern."]
  ],
  q: ["Jarrett 2013", "Ozavci 2021", "Vick 2017"] },
{ id: "algerienkrieg", ue: "dekolonisation", n: "Der Algerienkrieg", d: "1954 – 1962",
  t: [
    "Algerien war seit 1830 von Frankreich erobert worden und galt seit 1848 als Teil des französischen Staatsgebiets. Rund eine Million europäischstämmiger Siedler, die „Pieds-noirs“, lebten neben etwa neun Millionen muslimischen Algeriern, die politisch weitgehend benachteiligt waren. Am 1. November 1954 begann die Nationale Befreiungsfront (FLN) den bewaffneten Aufstand.",
    "Frankreich schickte Hunderttausende Soldaten; in der „Schlacht von Algier“ 1957 setzte die Armee systematisch Folter ein. Auch die FLN verübte Anschläge auf Zivilisten und ging gewaltsam gegen rivalisierende Algerier vor. Die Krise brachte 1958 Charles de Gaulle an die Macht und führte zur Fünften Republik. De Gaulle steuerte schließlich auf die Unabhängigkeit zu; Generäle putschten 1961 vergeblich, und die Untergrundorganisation OAS kämpfte mit Terror dagegen.",
    "Nach den Verträgen von Évian im März 1962 und einem Referendum wurde Algerien am 5. Juli 1962 unabhängig. Fast alle Pieds-noirs verließen das Land; Tausende Harkis – Algerier, die auf französischer Seite gekämpft hatten – wurden nach Kriegsende getötet. Die Zahl der Toten ist umstritten: Schätzungen reichen von rund 300.000 bis zu der in Algerien offiziell genannten Zahl von 1,5 Millionen.",
    "Frankreich erkannte erst 1999 offiziell an, dass es in Algerien einen Krieg geführt hatte. Militärisch waren die französischen Streitkräfte erfolgreich, doch auf der diplomatischen Bühne der Vereinten Nationen manövrierte die FLN Frankreich aus [[Alexander & Keiger 2002]]. Folter wurde in großem Umfang eingesetzt und mit dem Terrorismus der FLN gerechtfertigt, obwohl Terror weder die Hauptkampfform der Nationalisten noch das eigentliche Ziel der Armee war [[Branche 2007]].",
    "Nach 1962 kamen fast eine Million pieds-noirs und Zehntausende harkis nach Frankreich. Ihre Erinnerungsarbeit widerlegt die Vorstellung, der Algerienkrieg sei bis in die 1990er-Jahre „vergessen“ gewesen [[Eldridge 2016]]."
  ],
  k: [
    ["Frankreich führte in Algerien keinen Krieg, sondern nur „Ordnungsmaßnahmen“.", "Erst 1999 erkannte die französische Nationalversammlung offiziell an, dass es ein Krieg war; der Einsatz der Folter ist durch Zeugnisse und Forschung umfassend belegt."]
  ],
  q: ["Alexander & Keiger 2002", "Branche 2007", "Eldridge 2016"] },
{ id: "punische-kriege", ue: "roemische-republik", n: "Die Punischen Kriege", d: "264 – 146 v. Chr.",
  t: [
    "Drei Kriege entschieden den Kampf zwischen Rom und der phönizischen Handelsmacht Karthago um das westliche Mittelmeer. Im Ersten Punischen Krieg (264–241 v. Chr.) baute Rom erstmals eine große Flotte und gewann Sizilien, seine erste Provinz.",
    "Im Zweiten Punischen Krieg überquerte der karthagische Feldherr Hannibal 218 v. Chr. mit seinem Heer und Kriegselefanten die Alpen und vernichtete 216 v. Chr. bei Cannae ein römisches Heer. Rom gab dennoch nicht auf; Scipio trug den Krieg nach Afrika und siegte 202 v. Chr. bei Zama. Im Dritten Punischen Krieg zerstörte Rom Karthago 146 v. Chr. vollständig – im selben Jahr wie Korinth in Griechenland.",
    "Nach E. T. Salmon bereitete Karthago den Zweiten Punischen Krieg lange vor: Nach der Niederlage im ersten Krieg baute es in Spanien eine Basis auf, die als Sprungbrett für einen Rachekrieg gegen Rom dienen sollte [[Salmon 1960]]. Bei Cannae errangen die zahlenmäßig unterlegenen Karthager 216 v. Chr. einen Sieg, der mehr als 50.000 Tote hinterließ – wohl die blutigste Schlacht der Antike [[Daly 2005]].",
    "Warum verlor Hannibal trotzdem? Er wollte Roms italische Bundesgenossen zum Abfall bewegen, hatte damit aber selbst nach Cannae nur teilweise Erfolg: Viele Gemeinden in Süditalien blieben aus eigenen politischen und wirtschaftlichen Interessen bei Rom [[Fronda 2010]]."
  ],
  k: [
    ["Die Römer streuten Salz auf die Felder Karthagos.", "Davon berichtet keine antike Quelle; die Geschichte ist erst in der Neuzeit belegt."]
  ],
  q: ["Salmon 1960", "Daly 2005", "Fronda 2010"] },
{ id: "terreur", ue: "franzoesische-revolution", n: "Die Schreckensherrschaft", d: "1793 – 1794",
  t: [
    "Angesichts von Krieg nach außen, Aufständen im Innern wie in der Vendée und wirtschaftlicher Not übertrug der Nationalkonvent 1793 dem Wohlfahrtsausschuss weitreichende Vollmachten. Unter Maximilien de Robespierre wurde der Terror zum erklärten Mittel der Politik: Revolutionstribunale verurteilten „Verdächtige“ im Schnellverfahren.",
    "Rund 17.000 Menschen wurden offiziell hingerichtet, viele weitere starben in Gefängnissen oder bei der Niederschlagung von Aufständen. Im Juli 1794 (9. Thermidor) stürzten Abgeordnete, die selbst um ihr Leben fürchteten, Robespierre und ließen ihn hinrichten.",
    "Rechtliche Grundlage war das Gesetz über die Verdächtigen vom September 1793, das die Verhaftung aller erlaubte, die als Feinde der Revolution galten. Im Juni 1794 beschnitt das Gesetz vom 22. Prairial die Rechte der Angeklagten weiter; in den folgenden Wochen stieg die Zahl der Todesurteile in Paris stark an.",
    "Auch innerhalb der Revolution wurden Gegner beseitigt: Im Oktober 1793 wurden die Girondisten hingerichtet, im März 1794 die radikalen Hébertisten, im April Georges Danton und seine Anhänger, die eine Mäßigung gefordert hatten. Zugleich führte der Konvent die allgemeine Aushebung (levée en masse) ein, legte Höchstpreise fest und schaffte im Februar 1794 die Sklaverei in den Kolonien ab. Der Aufstand in der Vendée wurde in einem Bürgerkrieg mit Zehntausenden Toten niedergeschlagen.",
    "Nach dem Sturz Robespierres folgte die thermidorianische Reaktion: Der Jakobinerclub wurde geschlossen, und 1795 übernahm das Direktorium die Regierung. Seit dem 19. Jahrhundert streitet die Geschichtsschreibung darüber, ob der Terror vor allem eine Antwort auf Krieg und Bürgerkrieg war oder aus der politischen Kultur der Revolution selbst hervorging.",
    "Wie konnten die Ideale der Revolution in Terror umschlagen? Timothy Tackett zeigt, wie Misstrauen und Argwohn unter den Revolutionären eskalierten [[Tackett 2015]]. Marisa Linton betont Emotionen und Loyalitäten: Die Jakobiner mussten als „Männer der Tugend“ gelten, und im Jahr II bewiesen sie ihre Authentizität, indem sie Freunde denunzierten [[Linton 2013]].",
    "Auch das Naturrecht diente der Rechtfertigung: Mit dem Begriff des „Feindes des Menschengeschlechts“, der ohne gerichtliche Formalitäten hingerichtet werden durfte, wurden drei Viertel der Todesfälle legitimiert [[Edelstein 2009]]."
  ],
  k: [
    ["Die Guillotine wurde erfunden, um grausam zu töten.", "Sie wurde als vermeintlich schneller und für alle Stände gleicher Tod eingeführt – ein Gedanke der Gleichheit, der in der Schreckensherrschaft in Massenhinrichtungen umschlug."],
    ["Die Opfer der Schreckensherrschaft waren vor allem Adlige.", "Nach der klassischen Auswertung von Donald Greer (1935) stammte die große Mehrheit der Hingerichteten aus dem Dritten Stand, darunter viele Bauern und Handwerker; Adlige und Geistliche stellten zusammen nur etwa ein Siebtel."],
    ["Der Terror war nur eine Reaktion auf die äußeren Umstände.", "Diese „Umstände-These“ (etwa bei Albert Soboul) steht der Deutung von François Furet gegenüber, der den Terror aus der Logik der revolutionären Ideologie erklärte; die heutige Forschung verbindet meist beide Faktoren."]
  ],
  q: ["Tackett 2015", "Linton 2013", "Edelstein 2009"] },
{ id: "bauernkrieg", ue: "reformation", n: "Der Bauernkrieg", d: "1524 – 1525",
  t: [
    "In Süd- und Mitteldeutschland erhoben sich 1524/25 Bauern, Bergleute und Stadtbewohner gegen Abgaben, Frondienste und die Einschränkung alter Rechte. In den Zwölf Artikeln von Memmingen beriefen sie sich auf das Evangelium und forderten unter anderem die Abschaffung der Leibeigenschaft und die freie Wahl der Pfarrer.",
    "Luther, der sich zunächst vermittelnd geäußert hatte, verurteilte die Aufständischen bald in scharfer Form. Die Heere der Fürsten schlugen die Bauernhaufen 1525 vernichtend, etwa bei Frankenhausen, wo der Prediger Thomas Müntzer gefangen genommen wurde. Insgesamt kamen wohl 70.000 bis 75.000 Menschen ums Leben.",
    "Warum verschmolzen 1525 viele lokale Proteste zu einem großen Aufstand? Thomas Kaufmann sieht den Grund im Buchdruck: Rund 250 gedruckte Schriften aus der Zeit des Bauernkriegs verbanden die Aufstandsregionen, radikalisierten Positionen und machten die Zwölf Artikel zum gemeinsamen Programm – sie erschienen in Auflagen, die mit Luthers wichtigsten Schriften konkurrierten [[Kaufmann 2026]].",
    "Nach der Niederlage suchten einige der entschiedensten Anhänger sozialer und religiöser Reformen ihre Ziele in der Täuferbewegung zu verwirklichen; deren Gütergemeinschaft setzte den Volksradikalismus von 1525 fort [[Stayer 1991]]. Gerd Schwerhoff kritisiert ein „heroisches Narrativ“, das die Forschung seit dem Jubiläum 1975 in Ost und West gleichermaßen prägte: Es konzentriere sich auf das Programm eines vermeintlich revolutionären Kollektivs und vernachlässige die widersprüchliche, oft zufällige Dynamik der Ereignisse [[Schwerhoff 2023]]."
  ],
  k: [
    ["Der Bauernkrieg war ein reiner Aufstand armer Bauern.", "Beteiligt waren auch wohlhabende Bauern, Handwerker, Bergleute und Städte; es ging um Rechte, Gemeindeautonomie und Glauben, nicht nur um Armut."]
  ],
  q: ["Kaufmann 2026", "Stayer 1991", "Schwerhoff 2023"] },
{ id: "julikrise", ue: "erster-weltkrieg", n: "Die Julikrise 1914", d: "28. Juni – 4. August 1914",
  t: [
    "Nach der Ermordung des österreichischen Thronfolgers Franz Ferdinand in Sarajevo sicherte das Deutsche Reich Österreich-Ungarn Anfang Juli bedingungslose Unterstützung zu („Blankoscheck“). Wien stellte Serbien ein bewusst kaum annehmbares Ultimatum und erklärte am 28. Juli den Krieg.",
    "Russland machte mobil, um Serbien beizustehen; Deutschland erklärte Russland und Frankreich den Krieg und marschierte nach dem Schlieffen-Plan durch das neutrale Belgien – woraufhin Großbritannien am 4. August in den Krieg eintrat. Innerhalb von fünf Wochen war aus einem regionalen Konflikt ein europäischer Krieg geworden.",
    "Am 23. Juli übergab Österreich-Ungarn sein Ultimatum mit 48 Stunden Frist. Serbien nahm die meisten Forderungen an und lehnte vor allem die Mitwirkung österreichischer Beamter an Ermittlungen auf serbischem Boden ab – Kaiser Wilhelm II. meinte zunächst, damit entfalle jeder Kriegsgrund. Wien brach dennoch die Beziehungen ab. Britische Vorschläge für eine Vermittlungskonferenz scheiterten.",
    "Entscheidend wurden die Zwänge der Militärplanung: Der deutsche Schlieffen-Plan sah vor, zuerst Frankreich über Belgien schnell zu schlagen und dann gegen Russland zu ziehen. Eine russische Mobilmachung ließ den deutschen Generalstab deshalb auf sofortiges Handeln drängen. Am 1. August erklärte Deutschland Russland, am 3. August Frankreich den Krieg.",
    "Die Frage nach der Verantwortung ist eine der großen Debatten der Geschichtswissenschaft. Der Versailler Vertrag wies Deutschland und seinen Verbündeten die Verantwortung zu. 1961 löste Fritz Fischer mit „Griff nach der Weltmacht“ eine heftige Kontroverse aus, weil er der deutschen Führung weitreichende Kriegsziele und die Hauptverantwortung zuschrieb. Christopher Clark betonte 2012 in „Die Schlafwandler“ dagegen die geteilte Verantwortung aller Großmächte; auch diese Deutung blieb nicht unwidersprochen.",
    "Neben Berlin rücken Wien und St. Petersburg in den Blick. Für Österreich-Ungarn überzeugten die Balkankriege und der Tod Franz Ferdinands die Elite, dass nur ein Krieg gegen Serbien die südslawische Bedrohung beenden könne [[Williamson 1990]]. Sean McMeekin sieht russische Staatsmänner als treibende Kraft, die wegen ihrer Ziele im Osmanischen Reich und an den Meerengen einen allgemeinen Krieg wollten [[McMeekin 2011]].",
    "Auf deutscher Seite spielte Generalstabschef Helmuth von Moltke eine zentrale Rolle. Er war kein schwacher, widerwilliger Militär, sondern wünschte den Krieg „je eher, desto besser“ [[Mombauer 2001]]."
  ],
  k: [
    ["Der Krieg war unvermeidlich.", "Viele Historiker betonen, dass in der Julikrise bewusste Entscheidungen fielen und es Alternativen gab; umstritten bleibt, wie die Verantwortung zwischen den Mächten zu gewichten ist."],
    ["Deutschland trug die alleinige Schuld am Krieg.", "Artikel 231 des Versailler Vertrags wurde so gelesen; die Forschung sieht heute eine besondere Verantwortung Berlins und Wiens, ohne die Rolle Russlands, Frankreichs und Serbiens auszublenden."]
  ],
  q: ["Neilson 2014", "Williamson 1990", "McMeekin 2011", "Mombauer 2001"] },
{ id: "widerstand", ue: "ns-holocaust", n: "Widerstand gegen den Nationalsozialismus", d: "1933 – 1945",
  t: [
    "Widerstand gegen das NS-Regime kam aus vielen Richtungen: von Kommunisten und Sozialdemokraten, die früh verfolgt wurden, von Christen wie Dietrich Bonhoeffer, von Einzelnen wie Georg Elser, der 1939 ein Bombenattentat auf Hitler verübte, und von Studierenden der Weißen Rose um Hans und Sophie Scholl.",
    "Der bekannteste Umsturzversuch war das Attentat Claus Schenk Graf von Stauffenbergs am 20. Juli 1944. Es scheiterte, Hunderte Beteiligte und Verdächtige wurden hingerichtet. Dazu kamen unzählige Menschen, die Verfolgte versteckten oder retteten. Gemessen an der Bevölkerung blieb der Widerstand dennoch eine kleine Minderheit.",
    "Der Historiker Wolfgang Benz beschreibt den Widerstand als ein Kapitel „mit mehr Schatten als Licht“: Während Millionen Deutsche untätig blieben, als das Regime Recht brach und Mitbürger verfolgte und ermordete, riskierten nur Einzelne wie Georg Elser, Stauffenberg oder die Weiße Rose ihr Leben [[Benz 2019]]. Schon 1981 forderte Leonidas Hill, die Geschichte des Widerstands breiter zu fassen: Sie solle vor 1933 beginnen, den frühen Widerstand der Jahre 1933 bis 1938 und das Exil stärker gewichten und auch nonkonforme Jugendgruppen einbeziehen, deren Verhalten das Regime zu Recht als subversiv ansah [[Hill 1981]].",
    "Zum Widerstand im weiteren Sinn gehört die Rettung Verfolgter. Eine Studie zu den Niederlanden, die Daten zu 93 Prozent der niederländischen Juden auswertet, zeigt: Die Nähe zu Gemeinden einer religiösen Minderheit – katholisch in protestantischen, protestantisch in katholischen Gegenden – erhöhte die Chance, im Versteck zu überleben. Die lokale Zivilgesellschaft brachte Hilfsnetzwerke für bedrohte Nachbarn hervor [[Braun 2016]]."
  ],
  k: [
    ["Die Männer des 20. Juli waren von Anfang an Demokraten.", "Viele Verschwörer hatten das Regime anfangs mitgetragen, und manche strebten keine parlamentarische Demokratie an; ihr Handeln unter Einsatz des Lebens bleibt dennoch ein Akt des Widerstands."]
  ],
  q: ["Benz 2019", "Hill 1981", "Braun 2016"] }
];
if (typeof module !== "undefined") module.exports = KAPITEL;
