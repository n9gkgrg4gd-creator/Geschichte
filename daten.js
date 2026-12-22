// Wissensdatenbank Geschichte – alle Inhalte, geordnet nach Epochen.
// e = Ereignisse [Datum, Text], p = Köpfe & Funde [Name, Daten, Beschreibung], b = Begriffe [Begriff, Erklärung]
// Jahreszahlen: negative Werte = v. Chr. (nur für die Sortierung/Zeitleiste)
var EPOCHEN = [
{
  id: "urgeschichte", n: "Ur- und Frühgeschichte", d: "ca. 2,6 Mio. – ca. 3200 v. Chr.", von: -2600000, bis: -3200,
  ov: "Der weitaus längste Abschnitt der Menschheitsgeschichte – eine Zeit ohne schriftliche Quellen. Was wir wissen, stammt aus Bodenfunden: Werkzeuge, Knochen, Gräber, Siedlungsreste und Kunst. Gegliedert wird nach dem vorherrschenden Werkstoff in Alt-, Mittel- und Jungsteinzeit.",
  m: [
    "Altsteinzeit: Menschen leben als Jäger und Sammler in kleinen, umherziehenden Gruppen.",
    "Beherrschung des Feuers, Sprache, Bestattungen und erste Kunstwerke.",
    "Neolithische Revolution: Ackerbau, Viehzucht und feste Dörfer verändern die Lebensweise grundlegend.",
    "In Mitteleuropa reicht die schriftlose Zeit mit Bronze- und Eisenzeit noch bis in die Römerzeit."
  ],
  w: "Die Menschheit entsteht in Afrika und besiedelt nach und nach alle Kontinente; Australien vor rund 50.000–65.000 Jahren, Amerika spätestens vor etwa 15.000 Jahren.",
  e: [
    ["ca. 2,6 Mio. v. Chr.", "Älteste bekannte Steinwerkzeuge der Oldowan-Kultur in Ostafrika."],
    ["ca. 1,8 Mio. v. Chr.", "Homo erectus verlässt Afrika (Funde in Dmanisi, Georgien)."],
    ["ca. 300.000 v. Chr.", "Älteste Funde des Homo sapiens (Jebel Irhoud, Marokko)."],
    ["ca. 40.000 v. Chr.", "Die Neandertaler sterben aus; in Europa entstehen erste Figuren und Höhlenmalereien."],
    ["ca. 17.000 v. Chr.", "Höhlenmalereien von Lascaux (Frankreich)."],
    ["ca. 9600 v. Chr.", "Monumentale Kultanlage Göbekli Tepe (Anatolien) – noch vor dem Ackerbau."],
    ["ca. 9500 v. Chr.", "Beginn von Ackerbau und Viehzucht im Fruchtbaren Halbmond."],
    ["ca. 5500 v. Chr.", "Die Bandkeramiker bringen die bäuerliche Lebensweise nach Mitteleuropa."],
    ["ca. 3300 v. Chr.", "Lebenszeit von „Ötzi“, der Gletschermumie aus den Ötztaler Alpen."]
  ],
  p: [
    ["Homo erectus", "ca. 1,9 Mio. – 100.000 v. Chr.", "Erste Menschenart, die Afrika verließ; nutzte wahrscheinlich bereits das Feuer."],
    ["Neandertaler", "ca. 400.000 – 40.000 v. Chr.", "In Europa und Westasien heimisch; bestattete Tote. Ein Teil seines Erbguts lebt im heutigen Menschen fort."],
    ["Venus vom Hohle Fels", "ca. 40.000–35.000 v. Chr.", "Elfenbeinfigur von der Schwäbischen Alb, eine der ältesten Menschendarstellungen."],
    ["Göbekli Tepe", "ca. 9600–8000 v. Chr.", "Steinkreise mit Tierreliefs; zeigt, dass Jäger und Sammler Großbauten errichteten."],
    ["Ötzi", "ca. 3300 v. Chr.", "1991 gefundene Gletschermumie mit Kupferbeil und Kleidung – ein einzigartiger Einblick in die Kupferzeit."]
  ],
  b: [
    ["Paläolithikum", "Altsteinzeit; Zeit der Jäger und Sammler bis etwa 10.000 v. Chr."],
    ["Mesolithikum", "Mittelsteinzeit; Übergangszeit nach der letzten Eiszeit mit feinen Steinklingen (Mikrolithen)."],
    ["Neolithikum", "Jungsteinzeit; Zeit der ersten Bauern mit Keramik, geschliffenen Steinbeilen und Dörfern."],
    ["Neolithische Revolution", "Übergang zur sesshaften, produzierenden Lebensweise durch Ackerbau und Viehzucht."],
    ["Archäologie", "Wissenschaft, die aus materiellen Hinterlassenschaften Erkenntnisse über die Vergangenheit gewinnt."]
  ]
},
{
  id: "hochkulturen", n: "Frühe Hochkulturen", d: "ca. 3200 – ca. 800 v. Chr.", von: -3200, bis: -800,
  ov: "An großen Flüssen – Euphrat und Tigris, Nil, Indus, Gelber Fluss – entstehen die ersten Städte und Staaten. Mit der Schrift beginnt die Geschichte im engeren Sinn: Verwaltung, Gesetze und Mythen werden aufgezeichnet.",
  m: [
    "Bewässerungslandwirtschaft erzeugt Überschüsse und ermöglicht Arbeitsteilung.",
    "Herrscher mit religiöser Legitimation, Beamte, Priester und Schreiber.",
    "Erfindung von Schrift, Kalender, Mathematik und monumentaler Architektur.",
    "Bronze wird zum wichtigsten Werkstoff; Fernhandel verbindet die Reiche.",
    "Um 1200 v. Chr. brechen viele Reiche im östlichen Mittelmeerraum zusammen."
  ],
  w: "In Mitteleuropa herrscht die schriftlose Bronzezeit (Himmelsscheibe von Nebra, ca. 1600 v. Chr.); in Mittelamerika entsteht ab etwa 1200 v. Chr. die Kultur der Olmeken.",
  e: [
    ["ca. 3200 v. Chr.", "Keilschrift in Uruk (Sumer) – eine der ältesten Schriften der Welt."],
    ["ca. 3100 v. Chr.", "Vereinigung von Ober- und Unterägypten; Hieroglyphenschrift."],
    ["ca. 2580–2560 v. Chr.", "Bau der Cheops-Pyramide in Gizeh."],
    ["ca. 2600–1900 v. Chr.", "Blütezeit der Induskultur mit planmäßig angelegten Städten wie Mohenjo-Daro."],
    ["ca. 2330 v. Chr.", "Sargon von Akkad gründet das erste mesopotamische Großreich."],
    ["ca. 1754 v. Chr.", "Codex Hammurapi: eine der ältesten erhaltenen Gesetzessammlungen."],
    ["ca. 1600 v. Chr.", "Shang-Dynastie in China; Orakelknochen mit früher chinesischer Schrift."],
    ["1274 v. Chr.", "Schlacht bei Kadesch zwischen Ägypten und den Hethitern; um 1259 folgt ein Friedensvertrag."],
    ["ca. 1200 v. Chr.", "Zusammenbruch der Bronzezeit-Reiche im östlichen Mittelmeer („Seevölker“)."],
    ["ca. 1050 v. Chr.", "Phönizisches Alphabet – Vorläufer des griechischen und lateinischen Alphabets."]
  ],
  p: [
    ["Gilgamesch", "sagenhaft, ca. 2700 v. Chr.", "König von Uruk und Held des Gilgamesch-Epos, einer der ältesten Dichtungen."],
    ["Sargon von Akkad", "reg. ca. 2334–2279 v. Chr.", "Gründer des Akkadischen Reiches, gilt als erster Großreichsherrscher."],
    ["Hammurapi", "reg. ca. 1792–1750 v. Chr.", "König von Babylon; ließ seine Gesetze auf einer Stele veröffentlichen."],
    ["Hatschepsut", "reg. ca. 1479–1458 v. Chr.", "Eine der wenigen Frauen, die als Pharao herrschten; Handelsexpedition nach Punt."],
    ["Echnaton", "reg. ca. 1353–1336 v. Chr.", "Pharao, der den Sonnengott Aton zum alleinigen Gott erhob; Gemahl Nofretetes."],
    ["Ramses II.", "reg. ca. 1279–1213 v. Chr.", "Pharao mit gewaltiger Bautätigkeit (Abu Simbel); kämpfte bei Kadesch."]
  ],
  b: [
    ["Hochkultur", "Gesellschaft mit Städten, Staat, Schrift, Arbeitsteilung und monumentalen Bauten."],
    ["Keilschrift", "In Ton gedrückte Schrift Mesopotamiens, über 3000 Jahre in Gebrauch."],
    ["Pharao", "Titel des ägyptischen Königs, der als Sohn des Sonnengottes galt."],
    ["Zikkurat", "Stufentempel der mesopotamischen Städte."],
    ["Bronzezeit", "Epoche, in der Bronze (Kupfer und Zinn) der wichtigste Werkstoff für Waffen und Werkzeuge war."],
    ["Stadtstaat", "Unabhängiger Staat, der aus einer Stadt und ihrem Umland besteht – etwa Ur oder Uruk."]
  ]
},
{
  id: "antike", n: "Antike", d: "ca. 800 v. Chr. – ca. 500 n. Chr.", von: -800, bis: 500,
  ov: "Die griechisch-römische Welt rund um das Mittelmeer prägt Europa bis heute: Philosophie, Demokratie, Recht, Theater, Architektur und das Christentum stammen aus dieser Zeit. Sie endet mit dem Untergang des Weströmischen Reiches.",
  m: [
    "Griechenland: unabhängige Stadtstaaten (Poleis), in Athen entsteht die Demokratie.",
    "Hellenismus: Alexanders Feldzüge verbreiten die griechische Kultur bis nach Indien.",
    "Rom wächst von der Republik zum Weltreich und wird unter Augustus zur Monarchie.",
    "Römisches Recht, Straßen, Städte und Latein vereinheitlichen den Mittelmeerraum.",
    "Das Christentum wird im 4. Jahrhundert erst geduldet, dann Staatsreligion."
  ],
  w: "Achsenzeit: Konfuzius und Buddha lehren um 500 v. Chr.; Kaiser Qin Shihuangdi eint 221 v. Chr. China, die Han-Dynastie folgt; in Indien herrscht das Maurya-Reich unter Ashoka.",
  e: [
    ["776 v. Chr.", "Erste überlieferte Olympische Spiele."],
    ["753 v. Chr.", "Sagenhafte Gründung Roms durch Romulus."],
    ["508/507 v. Chr.", "Reformen des Kleisthenes legen den Grundstein der athenischen Demokratie."],
    ["490 / 480 v. Chr.", "Perserkriege: Siege der Griechen bei Marathon und Salamis."],
    ["431–404 v. Chr.", "Peloponnesischer Krieg zwischen Athen und Sparta."],
    ["334–323 v. Chr.", "Alexanderzug: Eroberung des Perserreiches; Beginn des Hellenismus."],
    ["264–146 v. Chr.", "Punische Kriege: Rom besiegt Karthago und beherrscht das westliche Mittelmeer."],
    ["44 v. Chr.", "Ermordung Gaius Julius Caesars an den Iden des März."],
    ["27 v. Chr.", "Augustus begründet das Prinzipat – Beginn der römischen Kaiserzeit."],
    ["9 n. Chr.", "Varusschlacht: Germanen unter Arminius vernichten drei römische Legionen."],
    ["313", "Mailänder Vereinbarung: Religionsfreiheit für die Christen."],
    ["375", "Einfall der Hunnen; traditioneller Beginn der Völkerwanderung."],
    ["395", "Endgültige Teilung des Römischen Reiches in West und Ost."],
    ["476", "Odoaker setzt den letzten weströmischen Kaiser Romulus Augustulus ab."]
  ],
  p: [
    ["Perikles", "ca. 490–429 v. Chr.", "Führender Staatsmann Athens; unter ihm Bau der Akropolis und Blüte der Demokratie."],
    ["Sokrates", "469–399 v. Chr.", "Philosoph, der durch Fragen nach dem Guten forschte; zum Tode verurteilt."],
    ["Aristoteles", "384–322 v. Chr.", "Universalgelehrter, Schüler Platons und Lehrer Alexanders; prägte Logik und Naturkunde."],
    ["Alexander der Große", "356–323 v. Chr.", "Makedonischer König, eroberte in elf Jahren ein Reich bis zum Indus."],
    ["Gaius Julius Caesar", "100–44 v. Chr.", "Feldherr und Politiker; eroberte Gallien und wurde Diktator auf Lebenszeit."],
    ["Augustus", "63 v. Chr. – 14 n. Chr.", "Erster römischer Kaiser; seine Herrschaft eröffnete die Pax Romana."],
    ["Konstantin der Große", "ca. 280–337", "Förderte das Christentum und gründete Konstantinopel als neue Hauptstadt."]
  ],
  b: [
    ["Polis", "Griechischer Stadtstaat mit Bürgerschaft, eigenen Gesetzen und Göttern."],
    ["Demokratie", "„Herrschaft des Volkes“; in Athen entschieden die männlichen Vollbürger in der Volksversammlung."],
    ["Hellenismus", "Zeit von Alexander bis zur römischen Eroberung Ägyptens 30 v. Chr.; Verschmelzung griechischer und orientalischer Kultur."],
    ["Res publica", "Römische Republik, geleitet von jährlich gewählten Beamten und dem Senat."],
    ["Pax Romana", "Rund 200 Jahre relativen Friedens im Römischen Reich ab Augustus."],
    ["Limes", "Befestigte Grenze des Römischen Reiches, in Deutschland zwischen Rhein und Donau."]
  ]
},
{
  id: "fruehmittelalter", n: "Frühmittelalter", d: "ca. 500 – 1050", von: 500, bis: 1050,
  ov: "Auf den Trümmern Westroms entstehen germanische Königreiche, allen voran das Frankenreich. Christentum und Kirche bewahren antikes Wissen. Gleichzeitig breitet sich der Islam rasant aus, und Byzanz führt das Römische Reich im Osten fort.",
  m: [
    "Germanische Reiche verbinden römische Traditionen mit eigenen Herrschaftsformen.",
    "Klöster sind Zentren von Bildung, Schrift und Landwirtschaft.",
    "Lehnswesen und Grundherrschaft ordnen Gesellschaft und Wirtschaft.",
    "Drei Kulturkreise: lateinisches Abendland, Byzanz und die islamische Welt.",
    "Wikinger, Araber und Ungarn bedrohen Europa von außen."
  ],
  w: "China erlebt unter der Tang-Dynastie (618–907) eine Blüte; Bagdad wird unter den Abbasiden zum Zentrum der Wissenschaft; die klassische Maya-Kultur endet um 900.",
  e: [
    ["um 500", "Taufe des Frankenkönigs Chlodwig; das Frankenreich wird katholisch."],
    ["527–565", "Kaiser Justinian erneuert Byzanz; Rechtssammlung Corpus iuris civilis, Bau der Hagia Sophia."],
    ["529", "Benedikt von Nursia gründet nach der Überlieferung das Kloster Montecassino."],
    ["622", "Hidschra: Mohammed zieht von Mekka nach Medina – Beginn der islamischen Zeitrechnung."],
    ["711", "Muslimische Heere erobern den größten Teil der Iberischen Halbinsel."],
    ["732", "Karl Martell siegt in der Schlacht bei Tours und Poitiers."],
    ["793", "Überfall auf das Kloster Lindisfarne – Beginn der Wikingerzeit."],
    ["800", "Papst Leo III. krönt Karl den Großen in Rom zum Kaiser."],
    ["843", "Vertrag von Verdun teilt das Frankenreich unter Karls Enkeln."],
    ["955", "Otto I. besiegt die Ungarn in der Schlacht auf dem Lechfeld."],
    ["962", "Kaiserkrönung Ottos I. – Beginn des späteren Heiligen Römischen Reiches."]
  ],
  p: [
    ["Chlodwig I.", "ca. 466–511", "Merowingerkönig, einte die Franken und nahm den katholischen Glauben an."],
    ["Justinian I.", "482–565", "Oströmischer Kaiser, eroberte Italien und Nordafrika zurück und ließ das Recht sammeln."],
    ["Mohammed", "ca. 570–632", "Prophet und Begründer des Islam; einte die Stämme Arabiens."],
    ["Karl der Große", "747/748–814", "Frankenkönig und Kaiser; förderte Bildung und Kirche (Karolingische Renaissance)."],
    ["Alfred der Große", "848/849–899", "König von Wessex, verteidigte England gegen die Wikinger."],
    ["Otto I.", "912–973", "Ostfränkischer König und Kaiser; stützte seine Herrschaft auf die Reichskirche."]
  ],
  b: [
    ["Lehnswesen", "Der Herr gibt Land (Lehen) und Schutz, der Vasall schuldet Treue und Kriegsdienst."],
    ["Grundherrschaft", "Herrschaft über Land und die darauf lebenden, oft unfreien Bauern."],
    ["Kloster", "Gemeinschaft von Mönchen oder Nonnen nach einer Regel, etwa „Ora et labora“."],
    ["Kalifat", "Islamische Herrschaftsform; der Kalif gilt als Nachfolger des Propheten."],
    ["Karolingische Renaissance", "Bildungsreform am Hof Karls des Großen; Kopieren antiker Texte, neue Schrift (karolingische Minuskel)."],
    ["Byzanz", "Das Oströmische Reich mit der Hauptstadt Konstantinopel, bestand bis 1453."]
  ]
},
{
  id: "hochmittelalter", n: "Hochmittelalter", d: "ca. 1050 – 1250", von: 1050, bis: 1250,
  ov: "Europa wächst: Die Bevölkerung nimmt zu, Wälder werden gerodet, Städte gegründet. Kaiser und Papst ringen um die Vorherrschaft, Ritter ziehen auf Kreuzzüge. Gotische Kathedralen und die ersten Universitäten entstehen.",
  m: [
    "Konflikt zwischen geistlicher und weltlicher Macht (Investiturstreit).",
    "Kreuzzüge in das Heilige Land, nach Spanien und gegen „Ketzer“.",
    "Aufblühen der Städte mit eigenem Recht, Märkten und Bürgertum.",
    "Höfische Kultur: Rittertum, Minnesang, Epen wie das Nibelungenlied.",
    "Scholastik und Universitäten verbinden Glauben und Vernunft."
  ],
  w: "Dschingis Khan begründet das Mongolische Reich, das größte zusammenhängende Landreich der Geschichte; in China blüht die Song-Dynastie mit Buchdruck und Papiergeld.",
  e: [
    ["1054", "Morgenländisches Schisma: Trennung von West- und Ostkirche."],
    ["1066", "Schlacht bei Hastings: Die Normannen erobern England."],
    ["1077", "Gang nach Canossa: Heinrich IV. bittet Papst Gregor VII. um Lösung vom Bann."],
    ["1096–1099", "Erster Kreuzzug; 1099 Eroberung Jerusalems mit einem Massaker an der Bevölkerung."],
    ["1122", "Wormser Konkordat beendet den Investiturstreit."],
    ["um 1140", "Chor der Abteikirche Saint-Denis – Beginn der Gotik."],
    ["um 1200", "Universitäten in Bologna, Paris und Oxford entstehen."],
    ["1187", "Saladin erobert Jerusalem zurück."],
    ["1204", "Der Vierte Kreuzzug plündert das christliche Konstantinopel."],
    ["1206", "Temüdschin wird als Dschingis Khan Herrscher aller Mongolen."],
    ["1215", "Magna Carta: Der englische König muss Rechte des Adels anerkennen."]
  ],
  p: [
    ["Papst Gregor VII.", "ca. 1025–1085", "Reformpapst, beanspruchte den Vorrang der Kirche vor dem Kaiser."],
    ["Heinrich IV.", "1050–1106", "Römisch-deutscher Kaiser, Gegenspieler Gregors im Investiturstreit."],
    ["Hildegard von Bingen", "1098–1179", "Äbtissin, Mystikerin, Komponistin und Naturkundlerin."],
    ["Friedrich I. Barbarossa", "ca. 1122–1190", "Staufischer Kaiser; ertrank auf dem Dritten Kreuzzug."],
    ["Saladin", "1137/38–1193", "Sultan von Ägypten und Syrien, eroberte Jerusalem 1187."],
    ["Dschingis Khan", "ca. 1162–1227", "Einte die mongolischen Stämme und begründete ein Weltreich."],
    ["Friedrich II.", "1194–1250", "Staufischer Kaiser in Sizilien, hochgebildet; erlangte Jerusalem 1229 durch Verhandlungen."]
  ],
  b: [
    ["Investiturstreit", "Streit zwischen Papst und Kaiser darüber, wer Bischöfe einsetzen darf."],
    ["Kreuzzüge", "Von der Kirche ausgerufene Kriegszüge, vor allem zur Eroberung Jerusalems (1096–1291)."],
    ["Rittertum", "Stand berittener Krieger mit eigenem Ehrenkodex und höfischer Kultur."],
    ["Scholastik", "Wissenschaftliche Methode, die christliche Lehre mit der Logik des Aristoteles durchdringt."],
    ["Gotik", "Baustil mit Spitzbögen, Strebewerk und großen Glasfenstern."],
    ["Stadtluft macht frei", "Rechtsgrundsatz: Wer Jahr und Tag in einer Stadt lebte, wurde frei von seinem Grundherrn."]
  ]
},
{
  id: "spaetmittelalter", n: "Spätmittelalter", d: "ca. 1250 – 1500", von: 1250, bis: 1500,
  ov: "Eine Zeit der Krisen und des Aufbruchs: Die Pest tötet einen großen Teil der Bevölkerung, Kriege und Kirchenspaltung erschüttern Europa. Zugleich wachsen Handel und Städte, in Italien beginnt die Renaissance, und der Buchdruck verändert die Welt.",
  m: [
    "Der Schwarze Tod löst gesellschaftliche Umbrüche und Judenverfolgungen aus.",
    "Fürsten und Städte gewinnen gegenüber dem Kaiser an Macht.",
    "Die Hanse beherrscht den Handel in Nord- und Ostsee.",
    "Kritik an der Kirche wächst (Hus, Konzilien).",
    "Humanismus und Buchdruck bereiten die Neuzeit vor."
  ],
  w: "In China folgt 1368 die Ming-Dynastie; die Azteken gründen 1325 Tenochtitlan; das Inkareich wächst; Mansa Musa von Mali gilt als einer der reichsten Herrscher seiner Zeit.",
  e: [
    ["1273", "Rudolf von Habsburg wird König – Ende des Interregnums."],
    ["1291", "Fall von Akkon beendet die Kreuzfahrerherrschaft; Bund der Eidgenossen."],
    ["1337–1453", "Hundertjähriger Krieg zwischen England und Frankreich."],
    ["1347–1351", "Der Schwarze Tod tötet etwa ein Drittel der europäischen Bevölkerung."],
    ["1356", "Goldene Bulle regelt die Wahl des Königs durch sieben Kurfürsten."],
    ["1378–1417", "Abendländisches Schisma: zwei, zeitweise drei Päpste."],
    ["1415", "Jan Hus wird auf dem Konstanzer Konzil verbrannt."],
    ["um 1450", "Johannes Gutenberg entwickelt in Mainz den Buchdruck mit beweglichen Lettern."],
    ["1453", "Die Osmanen erobern Konstantinopel – Ende des Byzantinischen Reiches."],
    ["1492", "Fall Granadas beendet die Reconquista; Kolumbus erreicht Amerika."],
    ["1495", "Ewiger Landfriede: Verbot der Fehde im Reich."]
  ],
  p: [
    ["Marco Polo", "1254–1324", "Venezianischer Kaufmann; sein Reisebericht über China prägte das europäische Weltbild."],
    ["Dante Alighieri", "1265–1321", "Dichter der „Göttlichen Komödie“, begründete die italienische Literatursprache."],
    ["Jan Hus", "ca. 1370–1415", "Prager Reformator, kritisierte Reichtum und Ablasspraxis der Kirche."],
    ["Jeanne d’Arc", "ca. 1412–1431", "Führte französische Truppen zum Sieg bei Orléans; als Ketzerin verbrannt."],
    ["Johannes Gutenberg", "ca. 1400–1468", "Erfinder des Buchdrucks mit beweglichen Metalllettern; Gutenberg-Bibel."],
    ["Mehmed II.", "1432–1481", "Osmanischer Sultan, eroberte 1453 Konstantinopel."]
  ],
  b: [
    ["Schwarzer Tod", "Pestpandemie der Jahre 1347–1351 mit Millionen Toten."],
    ["Hanse", "Bund norddeutscher Kaufleute und Städte wie Lübeck, Hamburg und Danzig."],
    ["Kurfürsten", "Die sieben Fürsten, die den römisch-deutschen König wählten."],
    ["Zunft", "Zusammenschluss der Handwerker eines Gewerbes in einer Stadt."],
    ["Konziliarismus", "Lehre, dass ein allgemeines Konzil über dem Papst steht."],
    ["Humanismus", "Bildungsbewegung, die sich an antiken Texten und am Menschen als Maß orientiert."]
  ]
},
{
  id: "fruehe-neuzeit", n: "Frühe Neuzeit", d: "ca. 1500 – 1789", von: 1500, bis: 1789,
  ov: "Europäer segeln um die Welt und errichten Kolonialreiche. Die Reformation spaltet die Christenheit und führt zu verheerenden Religionskriegen. Fürsten regieren absolutistisch, während Wissenschaft und Aufklärung die Vernunft zum Maßstab machen.",
  m: [
    "Entdeckungsfahrten, Kolonialismus und transatlantischer Sklavenhandel.",
    "Renaissance in Kunst und Wissenschaft.",
    "Reformation und Konfessionalisierung, Religionskriege.",
    "Absolutismus mit stehenden Heeren und Beamtenapparat.",
    "Wissenschaftliche Revolution und Aufklärung."
  ],
  w: "Das Osmanische Reich erreicht unter Süleyman (reg. 1520–1566) seinen Höhepunkt; in Indien herrschen die Moguln, in China ab 1644 die Qing, in Japan ab 1603 die Tokugawa-Shogune. Über 12 Millionen Afrikaner werden nach Amerika verschleppt.",
  e: [
    ["1498", "Vasco da Gama erreicht auf dem Seeweg Indien."],
    ["1517", "Martin Luther veröffentlicht seine 95 Thesen – Beginn der Reformation."],
    ["1519–1521", "Hernán Cortés erobert das Aztekenreich."],
    ["1519–1522", "Erste Weltumsegelung durch die Expedition Magellans."],
    ["1524–1525", "Deutscher Bauernkrieg."],
    ["1543", "Kopernikus beschreibt das heliozentrische Weltbild."],
    ["1555", "Augsburger Religionsfrieden: „Wessen Land, dessen Religion“."],
    ["1618–1648", "Dreißigjähriger Krieg; der Westfälische Friede schafft eine neue Staatenordnung."],
    ["1687", "Isaac Newton veröffentlicht die Gesetze der Gravitation (Principia)."],
    ["1689", "Bill of Rights in England stärkt das Parlament."],
    ["1756–1763", "Siebenjähriger Krieg, ausgetragen in Europa und den Kolonien."],
    ["um 1760", "Beginn der Industrialisierung in England."],
    ["1776", "Unabhängigkeitserklärung der Vereinigten Staaten."]
  ],
  p: [
    ["Martin Luther", "1483–1546", "Reformator; übersetzte die Bibel ins Deutsche."],
    ["Karl V.", "1500–1558", "Kaiser, in dessen Reich „die Sonne nicht unterging“; scheiterte an der Glaubensspaltung."],
    ["Elisabeth I.", "1533–1603", "Königin von England; Sieg über die spanische Armada 1588."],
    ["Galileo Galilei", "1564–1642", "Physiker und Astronom; musste seine Lehre vor der Inquisition widerrufen."],
    ["Ludwig XIV.", "1638–1715", "Der „Sonnenkönig“, Inbegriff des Absolutismus; Schloss Versailles."],
    ["Maria Theresia", "1717–1780", "Herrscherin der Habsburgermonarchie, Reformerin."],
    ["Friedrich II. von Preußen", "1712–1786", "„Der Große“; aufgeklärter Absolutist und Feldherr."],
    ["Immanuel Kant", "1724–1804", "Philosoph der Aufklärung: „Habe Mut, dich deines eigenen Verstandes zu bedienen!“"]
  ],
  b: [
    ["Renaissance", "„Wiedergeburt“ der Antike in Kunst und Denken, ausgehend von Italien."],
    ["Reformation", "Erneuerungsbewegung, die zur Entstehung der evangelischen Kirchen führte."],
    ["Absolutismus", "Regierungsform, in der der Monarch ohne Mitwirkung der Stände herrscht."],
    ["Merkantilismus", "Wirtschaftspolitik, die Exporte fördert, um den Staatsschatz zu mehren."],
    ["Aufklärung", "Geistige Bewegung, die Vernunft, Freiheit und Menschenrechte in den Mittelpunkt stellt."],
    ["Kolonialismus", "Inbesitznahme und Ausbeutung fremder Gebiete durch europäische Mächte."]
  ]
},
{
  id: "revolutionen", n: "Zeitalter der Revolutionen", d: "1789 – 1914", von: 1789, bis: 1914,
  ov: "Die Französische Revolution verkündet Freiheit und Gleichheit, die Industrielle Revolution verändert Arbeit und Alltag. Nationalstaaten entstehen, das Bürgertum steigt auf, die Arbeiterbewegung fordert soziale Rechte. Europas Mächte teilen die Welt im Imperialismus unter sich auf.",
  m: [
    "Revolutionen und Verfassungskämpfe; Ideen von Menschenrechten und Volkssouveränität.",
    "Industrialisierung: Dampfmaschine, Eisenbahn, Fabriken, Verstädterung.",
    "Nationalismus führt zur Einigung Italiens und Deutschlands.",
    "Soziale Frage und Arbeiterbewegung; erste Sozialversicherungen.",
    "Imperialismus: Wettlauf um Kolonien, besonders in Afrika."
  ],
  w: "Lateinamerika wird bis 1825 weitgehend unabhängig; Japan modernisiert sich ab 1868 in der Meiji-Restauration; China verliert in den Opiumkriegen an Macht.",
  e: [
    ["1789", "Französische Revolution: Sturm auf die Bastille, Erklärung der Menschen- und Bürgerrechte."],
    ["1804", "Napoleon krönt sich zum Kaiser; Code civil."],
    ["1806", "Ende des Heiligen Römischen Reiches Deutscher Nation."],
    ["1814–1815", "Wiener Kongress ordnet Europa nach Napoleons Niederlage neu."],
    ["1835", "Erste deutsche Eisenbahn zwischen Nürnberg und Fürth."],
    ["1848", "Revolutionen in Europa; Nationalversammlung in der Frankfurter Paulskirche; Kommunistisches Manifest."],
    ["1861–1865", "Amerikanischer Bürgerkrieg; danach Abschaffung der Sklaverei in den USA."],
    ["1871", "Gründung des Deutschen Kaiserreiches in Versailles."],
    ["1883–1889", "Bismarcks Sozialgesetze: Kranken-, Unfall-, Alters- und Invaliditätsversicherung."],
    ["1884–1885", "Berliner Konferenz regelt die koloniale Aufteilung Afrikas."]
  ],
  p: [
    ["Napoleon Bonaparte", "1769–1821", "General und Kaiser der Franzosen; veränderte Europas Landkarte."],
    ["Klemens von Metternich", "1773–1859", "Österreichischer Staatsmann, Architekt der Restauration."],
    ["Abraham Lincoln", "1809–1865", "US-Präsident während des Bürgerkriegs; verkündete die Befreiung der Sklaven."],
    ["Charles Darwin", "1809–1882", "Naturforscher; Evolutionstheorie „Über die Entstehung der Arten“ (1859)."],
    ["Otto von Bismarck", "1815–1898", "Preußischer Ministerpräsident und erster Reichskanzler; „Eisen und Blut“."],
    ["Karl Marx", "1818–1883", "Philosoph und Ökonom; „Das Kapital“, Grundlage des Marxismus."],
    ["Queen Victoria", "1819–1901", "Königin des Britischen Weltreichs auf dem Höhepunkt seiner Macht."]
  ],
  b: [
    ["Liberalismus", "Politische Lehre, die Freiheit des Einzelnen, Verfassung und Marktwirtschaft fordert."],
    ["Nationalismus", "Idee, dass jedes Volk einen eigenen Staat bilden soll; oft verbunden mit Abwertung anderer."],
    ["Restauration", "Wiederherstellung der vorrevolutionären Ordnung nach 1815."],
    ["Industrielle Revolution", "Übergang zur maschinellen Massenproduktion, ausgehend von England."],
    ["Soziale Frage", "Elend der Arbeiterschaft in der Industrialisierung und die Suche nach Lösungen."],
    ["Imperialismus", "Streben der Großmächte nach Ausdehnung ihrer Herrschaft über andere Länder."]
  ]
},
{
  id: "weltkriege", n: "Zeitalter der Weltkriege", d: "1914 – 1945", von: 1914, bis: 1945,
  ov: "Zwei Weltkriege, Revolutionen und Diktaturen machen die erste Hälfte des 20. Jahrhunderts zur blutigsten Epoche der Geschichte. Der Nationalsozialismus entfesselt den Zweiten Weltkrieg und ermordet im Holocaust rund sechs Millionen europäische Juden.",
  m: [
    "Industrialisierter Massenkrieg mit Millionen Toten.",
    "Ende der Monarchien in Deutschland, Österreich, Russland und dem Osmanischen Reich.",
    "Gefährdete Demokratien und totalitäre Diktaturen (Sowjetunion, Faschismus, Nationalsozialismus).",
    "Weltwirtschaftskrise verschärft politische Radikalisierung.",
    "Völkermorde: an den Armeniern, Holocaust an den Juden, Mord an Sinti und Roma."
  ],
  w: "Im Ersten Weltkrieg sterben rund 17 Millionen Menschen, im Zweiten über 60 Millionen. Japan führt ab 1937 Krieg gegen China; Indien kämpft unter Gandhi gewaltlos für die Unabhängigkeit.",
  e: [
    ["28. Juni 1914", "Attentat von Sarajevo; im August beginnt der Erste Weltkrieg."],
    ["1917", "Kriegseintritt der USA; Oktoberrevolution der Bolschewiki in Russland."],
    ["9.–11. November 1918", "Ausrufung der Republik in Deutschland; Waffenstillstand von Compiègne."],
    ["1919", "Versailler Vertrag; Weimarer Verfassung mit Frauenwahlrecht."],
    ["1923", "Hyperinflation, Ruhrbesetzung und Hitlerputsch in München."],
    ["Oktober 1929", "Börsencrash in New York löst die Weltwirtschaftskrise aus."],
    ["30. Januar 1933", "Hitler wird Reichskanzler; rasche Errichtung der Diktatur."],
    ["1935 / 1938", "Nürnberger Gesetze; Novemberpogrome am 9. November 1938."],
    ["1. September 1939", "Deutscher Überfall auf Polen – Beginn des Zweiten Weltkriegs."],
    ["22. Juni 1941", "Überfall auf die Sowjetunion; Massenerschießungen und Beginn des systematischen Völkermords."],
    ["20. Januar 1942", "Wannseekonferenz koordiniert die Deportation und Ermordung der europäischen Juden."],
    ["Februar 1943", "Kapitulation der 6. Armee in Stalingrad – Wendepunkt im Osten."],
    ["6. Juni 1944", "Landung der Alliierten in der Normandie; am 20. Juli scheitert das Attentat auf Hitler."],
    ["8. Mai 1945", "Bedingungslose Kapitulation der Wehrmacht; im August Atombomben auf Hiroshima und Nagasaki."]
  ],
  p: [
    ["Wilhelm II.", "1859–1941", "Letzter Deutscher Kaiser; dankte im November 1918 ab."],
    ["Wladimir Lenin", "1870–1924", "Führer der Oktoberrevolution und Gründer der Sowjetunion."],
    ["Gustav Stresemann", "1878–1929", "Außenminister der Weimarer Republik; Friedensnobelpreis 1926."],
    ["Adolf Hitler", "1889–1945", "Diktator des NS-Staates; verantwortlich für Krieg und Holocaust."],
    ["Josef Stalin", "1878–1953", "Diktator der Sowjetunion; Terror und Zwangskollektivierung, Sieger über NS-Deutschland."],
    ["Winston Churchill", "1874–1965", "Britischer Premierminister, führte den Widerstand gegen Hitler."],
    ["Franklin D. Roosevelt", "1882–1945", "US-Präsident; New Deal gegen die Wirtschaftskrise, Kriegsführung der Alliierten."],
    ["Sophie Scholl", "1921–1943", "Mitglied der Widerstandsgruppe „Weiße Rose“; hingerichtet."]
  ],
  b: [
    ["Totalitarismus", "Herrschaft, die alle Lebensbereiche kontrollieren will – mit Einheitspartei, Ideologie und Terror."],
    ["Weimarer Republik", "Erste deutsche Demokratie (1918/19–1933)."],
    ["Nationalsozialismus", "Rassistische, antisemitische und antidemokratische Ideologie und Bewegung um Hitler."],
    ["Holocaust / Shoah", "Systematischer Völkermord an rund sechs Millionen europäischen Juden."],
    ["Appeasement", "Beschwichtigungspolitik Großbritanniens und Frankreichs gegenüber Hitler bis 1939."],
    ["Totaler Krieg", "Krieg, der alle Kräfte einer Gesellschaft mobilisiert und kaum zwischen Front und Heimat unterscheidet."]
  ]
},
{
  id: "kalter-krieg", n: "Kalter Krieg", d: "1945 – 1991", von: 1945, bis: 1991,
  ov: "Die USA und die Sowjetunion stehen sich als atomar gerüstete Supermächte gegenüber; Deutschland und Europa sind geteilt. Kolonien in Asien und Afrika werden unabhängig. Westeuropa erlebt Wirtschaftswunder und Einigung – bis 1989 der Ostblock friedlich zusammenbricht.",
  m: [
    "Systemkonflikt zwischen Demokratie und Marktwirtschaft einerseits, Kommunismus andererseits.",
    "Wettrüsten, Stellvertreterkriege und atomare Abschreckung.",
    "Dekolonisation: Dutzende neue Staaten entstehen.",
    "Europäische Integration und Wohlstand im Westen.",
    "Bürgerrechtsbewegungen und gesellschaftlicher Wandel (1968)."
  ],
  w: "Indien wird 1947 unabhängig; 1949 wird die Volksrepublik China gegründet; 1960 gilt als „Afrikanisches Jahr“ der Unabhängigkeit; Koreakrieg und Vietnamkrieg werden zu Schauplätzen des Ost-West-Konflikts.",
  e: [
    ["1945", "Gründung der Vereinten Nationen; Potsdamer Konferenz."],
    ["1947", "Truman-Doktrin und Marshallplan; Unabhängigkeit Indiens und Pakistans."],
    ["1948–1949", "Berlin-Blockade und Luftbrücke."],
    ["1949", "Gründung der NATO, der Bundesrepublik, der DDR und der Volksrepublik China."],
    ["1950–1953", "Koreakrieg."],
    ["17. Juni 1953", "Volksaufstand in der DDR; 1956 Ungarnaufstand."],
    ["1957", "Römische Verträge gründen die EWG; Sputnik eröffnet den Wettlauf ins All."],
    ["13. August 1961", "Bau der Berliner Mauer."],
    ["Oktober 1962", "Kubakrise bringt die Welt an den Rand eines Atomkriegs."],
    ["1969", "Erste Mondlandung (Apollo 11)."],
    ["1975", "KSZE-Schlussakte von Helsinki; Ende des Vietnamkriegs."],
    ["1985", "Gorbatschow leitet Glasnost und Perestroika ein."],
    ["9. November 1989", "Fall der Berliner Mauer."],
    ["3. Oktober 1990", "Deutsche Wiedervereinigung."],
    ["26. Dezember 1991", "Auflösung der Sowjetunion."]
  ],
  p: [
    ["Mahatma Gandhi", "1869–1948", "Führte Indien mit gewaltlosem Widerstand in die Unabhängigkeit."],
    ["Konrad Adenauer", "1876–1967", "Erster Bundeskanzler; Westbindung und Aussöhnung mit Frankreich."],
    ["Mao Zedong", "1893–1976", "Gründer der Volksrepublik China; Kampagnen mit Millionen Toten."],
    ["John F. Kennedy", "1917–1963", "US-Präsident in Mauerbau und Kubakrise; ermordet in Dallas."],
    ["Martin Luther King", "1929–1968", "Führer der US-Bürgerrechtsbewegung; „I have a dream“."],
    ["Willy Brandt", "1913–1992", "Bundeskanzler; Neue Ostpolitik, Kniefall von Warschau, Friedensnobelpreis 1971."],
    ["Michail Gorbatschow", "1931–2022", "Letzter Führer der Sowjetunion; ermöglichte das friedliche Ende des Kalten Krieges."]
  ],
  b: [
    ["Eiserner Vorhang", "Bild Churchills für die Grenze zwischen Ost- und Westeuropa."],
    ["Containment", "US-Politik der Eindämmung des Kommunismus."],
    ["Dekolonisation", "Auflösung der Kolonialreiche und Unabhängigkeit der Kolonien."],
    ["Wirtschaftswunder", "Rascher Wiederaufbau und Wohlstand in der Bundesrepublik der 1950er-Jahre."],
    ["Entspannungspolitik", "Phase der Annäherung zwischen Ost und West in den 1970er-Jahren."],
    ["Friedliche Revolution", "Gewaltloser Sturz der SED-Herrschaft in der DDR im Herbst 1989."]
  ]
},
{
  id: "gegenwart", n: "Zeitgeschichte seit 1991", d: "1991 – heute", von: 1991, bis: 2026,
  ov: "Nach dem Ende des Kalten Krieges prägen Globalisierung, Internet und europäische Einigung die Welt. Terroranschläge, Finanzkrise, Pandemie, Klimawandel und neue Kriege zeigen, dass die Geschichte nicht „zu Ende“ ist. Die Weltordnung wird multipolarer.",
  m: [
    "Globalisierung von Handel, Kommunikation und Migration.",
    "Digitale Revolution: Internet, Smartphones, künstliche Intelligenz.",
    "Erweiterung und Vertiefung der Europäischen Union.",
    "Klimawandel als zentrale Herausforderung.",
    "Aufstieg Chinas, Rückkehr von Großmachtkonflikten."
  ],
  w: "Das Ende der Apartheid in Südafrika, der Aufstieg Chinas und Indiens zu Wirtschaftsmächten und die Klimapolitik prägen die Weltgeschichte dieser Jahre.",
  e: [
    ["1991", "Das World Wide Web wird öffentlich zugänglich."],
    ["1991–2001", "Jugoslawienkriege; 1995 Völkermord von Srebrenica."],
    ["1992", "Vertrag von Maastricht begründet die Europäische Union."],
    ["1994", "Nelson Mandela wird Präsident Südafrikas; Völkermord in Ruanda."],
    ["11. September 2001", "Terroranschläge in den USA; Krieg in Afghanistan (bis 2021), 2003 Irakkrieg."],
    ["2002", "Euro-Bargeld wird in zwölf Ländern eingeführt."],
    ["2004", "EU-Osterweiterung um zehn Staaten."],
    ["2008", "Weltweite Finanz- und Wirtschaftskrise."],
    ["2011", "Arabischer Frühling; Beginn des Bürgerkriegs in Syrien."],
    ["2015", "Pariser Klimaabkommen."],
    ["2020", "COVID-19-Pandemie; Großbritannien verlässt die EU."],
    ["24. Februar 2022", "Russland beginnt einen umfassenden Angriffskrieg gegen die Ukraine."],
    ["7. Oktober 2023", "Terrorangriff der Hamas auf Israel; anschließend Krieg im Gazastreifen."]
  ],
  p: [
    ["Nelson Mandela", "1918–2013", "Nach 27 Jahren Haft erster schwarzer Präsident Südafrikas; Versöhnungspolitik."],
    ["Helmut Kohl", "1930–2017", "Bundeskanzler der Einheit; trieb die europäische Währungsunion voran."],
    ["Angela Merkel", "geb. 1954", "Erste Bundeskanzlerin (2005–2021), prägte die EU in mehreren Krisen."],
    ["Barack Obama", "geb. 1961", "Erster afroamerikanischer Präsident der USA (2009–2017)."],
    ["Wladimir Putin", "geb. 1952", "Russischer Präsident; zunehmend autoritäre Herrschaft und Krieg gegen die Ukraine."],
    ["Malala Yousafzai", "geb. 1997", "Pakistanische Kämpferin für Bildung von Mädchen; jüngste Friedensnobelpreisträgerin (2014)."]
  ],
  b: [
    ["Globalisierung", "Zunehmende weltweite Verflechtung von Wirtschaft, Politik, Kultur und Kommunikation."],
    ["Digitalisierung", "Durchdringung aller Lebensbereiche mit digitaler Technik."],
    ["Europäische Union", "Staatenverbund mit gemeinsamem Binnenmarkt; heute 27 Mitglieder."],
    ["Klimawandel", "Vom Menschen verursachte Erderwärmung durch Treibhausgase."],
    ["Multipolarität", "Weltordnung mit mehreren Machtzentren statt einer oder zweier Supermächte."],
    ["Populismus", "Politikstil, der „das Volk“ gegen „die Eliten“ stellt."]
  ]
}
];

// FORSCHUNG-BEGINN – wird von ergaenze-literatur.js geschrieben
// [Titel, Autor(en), Jahr, Zeitschrift/Verlag, Link, Kernaussage auf Deutsch]
var FORSCHUNG = {
  "urgeschichte": [
    ["Genomic insights into the origin of farming in the ancient Near East","Lazaridis u. a.",2016,"Nature","https://consensus.app/papers/details/w:b7cddea1-d482-447d-87de-02203c43964a/","Alte DNA von 44 Menschen zeigt: Die ersten Bauern der Levante und des Zagros stammten von lokalen Jägern und Sammlern ab; anatolische Bauern wanderten später nach Europa."],
    ["The genomic origins of the world’s first farmers","Marchi u. a.",2022,"Cell","https://consensus.app/papers/details/w:1ed18bfb-27f9-4d66-b390-2d7b20cbc673/","Die frühen Bauern Anatoliens und Europas entstanden aus einer mehrstufigen Vermischung südwestasiatischer Gruppen mit westlichen Jägern und Sammlern."],
    ["The Ant and the Grasshopper: Seasonality and the Invention of Agriculture","Matranga",2024,"The Quarterly Journal of Economics","https://consensus.app/papers/details/w:5aada140-6624-4fcb-a1c9-4e5cd1e10302/","Stärkere jahreszeitliche Klimaschwankungen zwangen zu Vorratshaltung und Sesshaftigkeit – das begünstigte die mehrfache unabhängige Erfindung des Ackerbaus."],
    ["Massive migration from the steppe was a source for Indo-European languages in Europe","Haak u. a.",2015,"Nature","https://consensus.app/papers/details/w:ba46dfac-02a8-4699-8dca-755e54e68315/","Genomdaten von 69 Europäern (8000–3000 v. heute) zeigen eine massive Einwanderung von Jamnaja-Steppenhirten nach Mitteleuropa um 2500 v. Chr. – gestützt wird so ein Steppenursprung indoeuropäischer Sprachen."],
    ["New flutes document the earliest musical tradition in southwestern Germany","Conard u. a.",2009,"Nature","https://consensus.app/papers/details/w:64f817df-8c03-411f-88cc-92909f64f769/","Flöten aus Knochen und Mammutelfenbein aus Höhlen der Schwäbischen Alb belegen eine etablierte Musiktradition schon vor über 35 000 Jahren, als moderne Menschen Europa besiedelten."],
    ["Blasinstrumente aus dem europäischen Jungpaläolithikum. Fundmaterial, Interpretation und musikwissenschaftliche Aspekte","Praxmarer",2019,"Archaeologia Austriaca","https://consensus.app/papers/details/w:24060edf-3f4f-4742-984c-cc274ff2edbd/","Ordnet jungpaläolithische ‚Flöten‘ typologisch (Pfeifen, Panflöten, echte Aerophone) und zeigt mit Nachbauten, dass Musik schon damals eine wichtige soziokulturelle Kraft war."],
    ["The Agricultural Revolution in Prehistory: Why did Foragers become Farmers?","Barker",2006,"Oxford University Press","https://doi.org/10.1093/oso/9780199281091.001.0001","Die Neolithische Revolution entstand vielerorts aus der Umgestaltung einheimischer Wildbeutergesellschaften und war ebenso ein sozialer und ideologischer wie ein wirtschaftlicher Wandel."],
    ["Genetic Discontinuity Between Local Hunter-Gatherers and Central Europe’s First Farmers","Bramanti u. a.",2009,"Science","https://doi.org/10.1126/science.1176869","Die ersten Bauern Mitteleuropas stammten nicht von einheimischen Jägern und Sammlern ab, sondern wanderten zu Beginn des Neolithikums ein."],
    ["A high-precision chronological model for the decorated Upper Paleolithic cave of Chauvet-Pont d’Arc, Ardèche, France","Quilès u. a.",2016,"Proceedings of the National Academy of Sciences","https://doi.org/10.1073/pnas.1523158113","Die Höhlenkunst von Chauvet gehört zu den ältesten Zeugnissen figürlicher Kunst und lässt sich zwei klar getrennten Nutzungsphasen im Jungpaläolithikum zuordnen."],
    ["The first horse herders and the impact of early Bronze Age steppe expansions into Asia","Damgaard u. a.",2018,"Science","https://doi.org/10.1126/science.aar7711","Anders als in Europa hatten die frühbronzezeitlichen Yamnaya-Migrationen in Asien nur geringe direkte genetische Auswirkungen."],
    ["The Political Economy and Metal Trade in Bronze Age Europe: Understanding Regional Variability in Terms of Comparative Advantages and Articulations","Earle u. a.",2015,"European Journal of Archaeology","https://doi.org/10.1179/1461957115y.0000000008","Der Metallhandel der Bronzezeit veränderte die Art, wie aufstrebende Eliten Ressourcen für politische Zwecke mobilisierten."],
    ["The Origins of Agriculture in the Near East","Zeder",2011,"Current Anthropology","https://doi.org/10.1086/659307","Die Landwirtschaft entstand nicht schlagartig in einem Kerngebiet, sondern in einem langen, über den ganzen Fruchtbaren Halbmond verteilten Prozess der Umweltgestaltung."],
    ["Early farmers from across Europe directly descended from Neolithic Aegeans","Hofmanová u. a.",2016,"Proceedings of the National Academy of Sciences","https://doi.org/10.1073/pnas.1523951113","Die frühen Bauern Mittel- und Südeuropas stammen direkt von Bauern aus Griechenland und Anatolien ab, die Neolithisierung Europas beruhte also wesentlich auf Einwanderung."],
    ["Regional population collapse followed initial agriculture booms in mid-Holocene Europe","Shennan u. a.",2013,"Nature Communications","https://doi.org/10.1038/ncomms3486","Die frühe Landwirtschaft brachte keinen stetigen Bevölkerungsanstieg, sondern regionale Booms mit anschließenden Einbrüchen, die vermutlich innergesellschaftliche Ursachen hatten."],
    ["Neandertals revised","Roebroeks & Soressi",2016,"Proceedings of the National Academy of Sciences","https://doi.org/10.1073/pnas.1521269113","Das Bild vom kognitiv unterlegenen Neandertaler ist überholt; die Unterschiede zum modernen Menschen waren geringer als lange angenommen."],
    ["Initial Upper Palaeolithic humans in Europe had recent Neanderthal ancestry","Hajdinjak u. a.",2021,"Nature","https://doi.org/10.1038/s41586-021-03335-3","Alte Genome aus Bulgarien zeigen, dass die ersten modernen Menschen in Europa sich regelmäßig mit Neandertalern vermischten."],
    ["Ahead of the Game: Middle and Upper Palaeolithic Hunting Behaviors in the Southern Caucasus","Adler u. a.",2006,"Current Anthropology","https://doi.org/10.1086/432455","Neandertaler und frühe moderne Menschen jagten gleich effizient; der Vorteil des modernen Menschen lag eher in sozialen Strukturen."],
    ["Tainted ores and the rise of tin bronzes in Eurasia,c. 6500 years ago","Radivojević u. a.",2013,"Antiquity","https://doi.org/10.1017/s0003598x0004984x","Frühe Zinnbronzen auf dem Balkan stellen das herkömmliche Bild einer vom Nahen Osten ausgehenden Metallurgieentwicklung in Frage."],
    ["The Provenance, Use, and Circulation of Metals in the European Bronze Age: The State of Debate","Radivojević u. a.",2018,"Journal of Archaeological Research","https://doi.org/10.1007/s10814-018-9123-9","Die Erforschung der bronzezeitlichen Metallwirtschaft muss Herkunftsanalysen, Recycling, Umlauf und soziale Bewertung von Metall gemeinsam betrachten."],
    ["'Honorary Males' or Women of Substance? Gender, Status, and Power in Iron-Age Europe","Arnold",1995,"Journal of European Archaeology","https://doi.org/10.1179/096576695800703757","Frauen konnten in der eisenzeitlichen Gesellschaft Mitteleuropas eigene Macht und hohen Status besitzen, was die Forschung lange verkannt hat."]
  ],
  "hochkulturen": [
    ["Crisis in Context: The End of the Late Bronze Age in the Eastern Mediterranean","Knapp & Manning",2015,"American Journal of Archaeology","https://consensus.app/papers/details/w:67b8d0eb-cef0-46cd-a523-872149e6706b/","Überblick über die Erklärungen für den Zusammenbruch um 1200 v. Chr.: Es gibt keine einzelne Ursache, sondern viele, regional verschiedene Entwicklungen."],
    ["Environmental Roots of the Late Bronze Age Crisis","Kaniewski u. a.",2013,"PLoS ONE","https://consensus.app/papers/details/w:fd492abe-ac4f-4ac4-a184-524a23cf43d8/","Klimadaten aus Zypern verbinden eine abrupte Dürre mit Hungersnöten, den Angriffen der Seevölker und dem Zerfall der Reiche."],
    ["Climate and the Late Bronze Collapse: New Evidence from the Southern Levant","Langgut u. a.",2013,"Tel Aviv","https://consensus.app/papers/details/w:8d32b830-4e45-443a-a824-5ec640214dc9/","Pollen aus dem See Genezareth belegen die trockenste Phase der Bronze- und Eisenzeit zwischen etwa 1250 und 1100 v. Chr."],
    ["Seals and signs: tracing the origins of writing in ancient South-west Asia","Kelley u. a.",2024,"Antiquity","https://consensus.app/papers/details/w:a5ae54d6-19f5-4b00-a7ff-32c0ba3ae4ba/","Motive auf vorschriftlichen Rollsiegeln des 4. Jahrtausends v. Chr. (Transport von Gefäßen und Textilien) sind Vorläufer grundlegender Zeichen der proto-keilschriftlichen Schrift."],
    ["Cultic resilience and inter-city engagement at the dawn of urban history: protohistoric Mesopotamia and the ‘city seals’, 3200–2750 BC","Matthews u. a.",2018,"World Archaeology","https://consensus.app/papers/details/w:f0609c3a-930c-4383-8ce7-eebfe054f4d3/","‚Städtesiegel‘ mit Namen mesopotamischer Städte auf frühen Tontafeln gelten als ältester Beleg für Zusammenarbeit zwischen Städten in der Frühzeit des Urbanismus."],
    ["Pharaonic Egypt: a Singular Pathway to Statehood in the Early Bronze Age","Moreno García",2023,"Old World: Journal of Ancient Africa and Eurasia","https://consensus.app/papers/details/w:d23a16b3-1350-471c-95b5-71d3e0d58bb4/","Ägyptens Staatlichkeit schwankte über Jahrtausende zwischen Zentralstaat, Städtebünden und Regionalreichen; Kontrolle über Handel und Güterströme war dabei ein entscheidender Faktor."],
    ["Myths of the Archaic State: Evolution of the Earliest Cities, States, and Civilizations","Yoffee",2005,"Cambridge University Press","https://doi.org/10.1017/cbo9780511489662","Frühe Staaten entstanden auf vielfältigen Wegen aus sozialen Prozessen des Alltagslebens und nicht als einheitliche despotische Bürokratien."],
    ["From counting to cuneiform","Schmandt-Besserat & Hallo",1992,"University of Texas Press","https://openalex.org/W631607983","Die Keilschrift entwickelte sich schrittweise aus einem jahrtausendealten Buchführungssystem mit Tonmarken."],
    ["Erlitou and the Formation of Chinese Civilization: Toward a New Paradigm","Allan",2007,"The Journal of Asian Studies","https://doi.org/10.1017/s002191180700054x","Die chinesische Zivilisation entstand als kulturelle Hegemonie einer rituellen Bronzekultur, die von Erlitou ausging."],
    ["Abrupt weakening of the summer monsoon in northwest India 4100 yr ago","Dixit u. a.",2014,"Geology","https://doi.org/10.1130/g35236.1","Eine abrupte Monsunschwäche vor rund 4100 Jahren könnte zum Niedergang der städtischen Induskultur beigetragen haben."],
    ["The Egyptian Predynastic and State Formation","Stevenson",2016,"Journal of Archaeological Research","https://doi.org/10.1007/s10814-016-9094-7","Die Entstehung des ägyptischen Staates war kein stetiger, vorgezeichneter Aufstieg, sondern ein uneinheitlicher Prozess mit Experimenten und Brüchen."],
    ["Radiocarbon-Based Chronology for Dynastic Egypt","Bronk Ramsey u. a.",2010,"Science","https://doi.org/10.1126/science.1189395","Radiokarbondaten liefern eine unabhängige absolute Chronologie Ägyptens, die einige Epochenanfänge früher ansetzt als herkömmliche Schätzungen."],
    ["The State in Ancient Egypt: Power, Challenges and Dynamics","Moreno García",2020,"Bloomsbury Academic","https://doi.org/10.5040/9781350075023","Der pharaonische Staat war weder unveränderlich noch einzigartig, sondern ein wandelbares Machtgefüge, in dem lokale Akteure die Königsmacht begrenzten."],
    ["Early State Formation in Southern Mesopotamia: Sea Levels, Shorelines, and Climate Change","Kennett & Kennett",2006,"The Journal of Island and Coastal Archaeology","https://doi.org/10.1080/15564890600586283","Die Entstehung der ersten Städte und Staaten in Südmesopotamien lässt sich nur im Zusammenhang mit holozänen Meeresspiegel- und Klimaveränderungen erklären."],
    ["Writing, Law, and Kingship in Old Babylonian Mesopotamia","Charpin & Todd",2010,"University of Chicago Press","https://doi.org/10.7208/chicago/9780226101590.001.0001","In altbabylonischer Zeit entwickelten sich Schriftkultur, Recht und Königsherrschaft wechselseitig und schufen Grundlagen von Verwaltung und Rechtsdokumentation."],
    ["The Laws of Hammurabi: At the Confluence of Royal and Scribal Traditions","Barmash",2020,"Oxford University Press","https://doi.org/10.1093/oso/9780197525401.001.0001","Der Codex Hammurabi ist weniger ein angewandtes Gesetzbuch als ein Produkt gelehrter Schreibertradition, das in eine Königsinschrift zur Legitimation des Herrschers eingebettet wurde."],
    ["1177 B.C.: The Year Civilization Collapsed","Cline",2014,"Princeton University Press","https://doi.org/10.1515/9781400849987","Der Kollaps um 1200 v. Chr. war ein Systemzusammenbruch eng vernetzter Gesellschaften, ausgelöst durch das Zusammenwirken mehrerer Krisenfaktoren statt durch eine einzige Ursache."]
  ],
  "antike": [
    ["Climate Change during and after the Roman Empire","McCormick u. a.",2012,"The Journal of Interdisciplinary History","https://consensus.app/papers/details/w:2a0f093d-224e-4885-8f3f-07978fd06180/","Das Römische Reich wuchs in einer Phase stabilen, günstigen Klimas; die Verschlechterung fiel mit der Krise des 3. Jahrhunderts zusammen."],
    ["Climate change, society, and pandemic disease in Roman Italy between 200 BCE and 600 CE","Zonneveld u. a.",2024,"Science Advances","https://consensus.app/papers/details/w:a43e631f-a7ac-4fa1-83da-5fb1f9b8eb79/","Kalte Phasen um 160–180, 245–275 und nach 530 n. Chr. fallen mit großen Seuchen im Römischen Reich zusammen."],
    ["Plagues, climate change, and the end of an empire: A response to Kyle Harper’s The Fate of Rome","Haldon u. a.",2018,"History Compass","https://consensus.app/papers/details/w:db753a12-c81b-4a61-bf50-b626e93e48bb/","Kritische Gegenstimme: Klima und Seuchen allein erklären den Untergang Roms nicht; Quellen und Klimadaten würden oft überinterpretiert."],
    ["Reconstructing the Roman Republic: An Ancient Political Culture and Modern Research","Hölkeskamp",2010,"Princeton University Press","https://consensus.app/papers/details/w:6d4ae62c-50bf-4de2-b543-78ac865a1dfc/","Gegen die These einer ‚römischen Demokratie‘ verteidigt Hölkeskamp die Republik als eigentümlich aristokratisch-oligarchische politische Kultur, geprägt von Wettbewerb, Werten und Ritualen der Nobilität."],
    ["Politics in the Roman Republic","Mouritsen",2017,"Cambridge University Press","https://consensus.app/papers/details/w:34a46f9b-e437-43a7-8723-5b03f65f3ad6/","Synthese zu Institutionen und Praxis der Republik: Rolle des Volkes und der Volksversammlungen, ‚Parteien‘ und Ideologie sowie der Übergang zur Monarchie."],
    ["Cleisthenes’ Choice: The Emergence of Direct Democracy in Ancient Athens","Tridimas",2011,"The Journal of Economic Asymmetries","https://consensus.app/papers/details/w:109c5247-f449-4089-9ece-d0bd99e2d90f/","Polit-ökonomische Deutung: Kleisthenes wählte um 508 v. Chr. die direkte Beteiligung der Bürger mit Mehrheitsregel, weil sie ihm und den Bürgern den besten Schutz bot."],
    ["Between Rome and Carthage: Southern Italy during the Second Punic War","Fronda",2010,"Cambridge University Press","https://doi.org/10.1017/cbo9780511750830","Hannibals Scheitern lag wesentlich daran, dass viele italische Gemeinden aus eigenen Interessen bei Rom blieben."],
    ["Cannae: The Experience of Battle in the Second Punic War","Daly",2005,"Routledge","https://doi.org/10.4324/9780203987506","Cannae war Hannibals größter Sieg und zugleich ein Beispiel für die Grausamkeit antiker Schlachten."],
    ["The Strategy of the Second Punic War","Salmon",1960,"Greece and Rome","https://doi.org/10.1017/s0017383500014571","Karthago bereitete den Zweiten Punischen Krieg von Spanien aus gezielt als Rachekrieg gegen Rom vor."],
    ["The Athenian Revolution: Essays on Ancient Greek Democracy and Political Theory","Ober",1996,"Princeton University Press","https://doi.org/10.1515/9780691217970","Die athenische Demokratie entstand aus einer Volkserhebung und prägte die klassische griechische Welt tiefgreifend, bleibt aber zugleich vertraut und fremd."],
    ["The Making of the Ancient Greek Economy: Institutions, Markets, and Growth in the City-States","Bresson & Rendall",2015,"Princeton University Press","https://doi.org/10.1515/9781400852451","Die griechischen Stadtstaaten bildeten eine eigenständige, mit ökonomischen Methoden analysierbare Wirtschaft mit Märkten und Wachstum."],
    ["The Early Roman Empire: Consumption","Jongman",2007,"Cambridge University Press","https://doi.org/10.1017/chol9780521780537.023","Das frühe Römische Reich verband beispiellosen Wohlstand und öffentlichen Konsum mit verbreiteter Armut der breiten Bevölkerung."],
    ["The New Environmental Fall of Rome: A Methodological Consideration","Sessa",2019,"Journal of late antiquity","https://doi.org/10.1353/jla.2019.0008","Umweltgeschichtliche Erklärungen für den Fall Roms brauchen mehr methodische Vorsicht gegenüber Determinismus und einfachen Kausalketten."],
    ["Barbarian Migrations and the Roman West, 376–568","Halsall",2007,"Cambridge University Press","https://doi.org/10.1017/cbo9780511802393","Entgegen der verbreiteten Meinung verursachte der Untergang des Weströmischen Reiches die Barbarenwanderungen und nicht umgekehrt."],
    ["Rome and the Barbarians in the 5th century","Pohl",2008,"Antiquité Tardive","https://doi.org/10.1484/j.at.3.6","Pohl verteidigt das Transformationsparadigma, weil militärische Katastrophen allein den jahrhundertelangen und regional unterschiedlichen Wandel der antiken Welt nicht erklären."],
    ["The Roman Empire: Economy, Society and Culture","Garnsey & Saller",2014,"University of California Press","https://doi.org/10.1525/9780520961302","Die Herrschaft der Kaiser veränderte Regierung, Führungsschichten, Wirtschaft und Religion des Reiches tiefgreifend, und die Gesamtdarstellung verbindet diese Bereiche zu einem Bild der Gesellschaft des Prinzipats."],
    ["Creolizing the Roman Provinces","Webster",2001,"American Journal of Archaeology","https://doi.org/10.2307/507271","Statt einseitiger Romanisierung prägte eine Kreolisierung, also eine wechselseitige Vermischung der Kulturen, das Leben der breiten Bevölkerung in den römischen Provinzen."],
    ["Lead pollution recorded in Greenland ice indicates European emissions tracked plagues, wars, and imperial expansion during antiquity","McConnell u. a.",2018,"Proceedings of the National Academy of Sciences","https://doi.org/10.1073/pnas.1721818115","Die Eisbohrkerne belegen ein anhaltendes Wirtschaftswachstum in den ersten beiden Jahrhunderten der Kaiserzeit, das durch die Antoninische Pest beendet wurde."],
    ["Peasants, Citizens and Soldiers: Studies in the Demographic History of Roman Italy 225 BC–AD 100","de Ligt",2012,"Cambridge University Press","https://doi.org/10.1017/cbo9781139003834","Die Annahme eines Niedergangs der freien Bauernschaft in der späten Republik ist demografisch nicht haltbar."],
    ["In the Path of Conquest: Resistance to Alexander the Great","Heckel",2020,"OpenAlex","https://doi.org/10.1093/oso/9780190076689.001.0001","Die Eroberung des Perserreichs wird aus Sicht der Unterworfenen neu gedeutet, wobei viele überkommene Annahmen über Alexanders Motive widerlegt werden."],
    ["City and Empire in the Age of the Successors: Urbanization and Social Response in the Making of the Hellenistic Kingdoms","Boehm",2018,"University of California Press","https://doi.org/10.1525/california/9780520296923.001.0001","Urbanisierung durch Synoikismos war ein zentrales Instrument beim Aufbau der hellenistischen Reiche, an dem lokale Gemeinschaften aktiv mitwirkten."],
    ["Social Unrest and Ethnic Coexistence in Ptolemaic Egypt and the Seleucid Empire","Fischer-Bovet",2015,"Past & Present","https://doi.org/10.1093/pastj/gtv036","Die hellenistischen Großreiche in Ägypten und Asien sicherten ihre Stabilität durch die Integration einheimischer Eliten, nicht durch eine ethnische Abgrenzung von Griechen und Einheimischen."],
    ["Democracy and Knowledge: Innovation and Learning in Classical Athens","Ober",2008,"Princeton University Press","https://doi.org/10.2307/j.ctt7s4b6","Die athenische Demokratie war erfolgreich, weil ihre Institutionen das verstreute Wissen der Bürger effizient für gemeinsame Entscheidungen nutzbar machten."],
    ["Status in Classical Athens","Kamen",2013,"Princeton University Press","https://doi.org/10.23943/princeton/9780691138138.001.0001","Die athenische Gesellschaft kannte statt dreier fester Statusgruppen ein komplexes, durchlässiges Spektrum von Rechtsstellungen, das die Ideologie verschleierte."]
  ],
  "fruehmittelalter": [
    ["Cooling and societal change during the Late Antique Little Ice Age from 536 to around 660 AD","Büntgen u. a.",2016,"Nature Geoscience","https://consensus.app/papers/details/w:cc2c6b59-91cf-4924-81c6-000cb35e09f9/","Baumringe zeigen nach Vulkanausbrüchen 536, 540 und 547 eine lange Kältephase, die mit Seuchen, Wanderungen und politischen Umbrüchen zusammenfiel."],
    ["The Justinianic Plague: An inconsequential pandemic?","Mordechai u. a.",2019,"PNAS","https://consensus.app/papers/details/w:4231a87c-d9c4-49ca-b911-d42dce13e2fe/","Münzen, Papyri, Pollen und Gräber sprechen gegen eine Pest mit Dutzenden Millionen Toten; vieles deutet auf Kontinuität."],
    ["New Approaches to the ‘Plague of Justinian’","Sarris",2021,"Past & Present","https://consensus.app/papers/details/w:f43cea36-e24d-48b0-a27e-1f76435cd5f7/","Gegenposition: Genetische Befunde bestätigen die Reichweite der Pandemie; ihre Bedeutung werde heute unterschätzt."],
    ["Charlemagne: The Formation of a European Identity","McKitterick",2008,"Cambridge University Press","https://consensus.app/papers/details/w:220e78b0-0ad6-407b-9418-b3428f929754/","Quellenkritische Neubewertung Karls des Großen: Dynastiebildung, Hof, Kommunikation und religiös-kulturelle Strategien formten eine karolingische politische Identität."],
    ["Charlemagne's Practice of Empire","Davis",2015,"Cambridge University Press","https://consensus.app/papers/details/w:b84217ad-4dd8-4a9f-8ad1-12f5427bb83e/","Karl der Große regierte sein Reich nicht nach festem Modell, sondern lernte aus den eroberten Regionen; das Reich war flexibler und vielfältiger als lange angenommen."],
    ["The Prophet and the Age of the Caliphates: The Islamic Near East from the Sixth to the Eleventh Century","Kennedy",2022,"Routledge","https://consensus.app/papers/details/w:b3da39de-f240-4756-99d0-1f04bc1f2ca2/","Überblick von Mohammed über die arabischen Eroberungen und die Kalifate der Umayyaden und Abbasiden bis zu den Seldschuken, mit Blick auf langfristige soziale und wirtschaftliche Prozesse."],
    ["Understanding 6th-century barbarian social organization and migration through paleogenomics","Amorim u. a.",2018,"Nature Communications","https://doi.org/10.1038/s41467-018-06024-4","Paläogenomische Daten bestätigen die langobardische Wanderung nach Italien und zeigen verwandtschaftlich organisierte, herkunftsmäßig gemischte Gemeinschaften."],
    ["The Carolingian World","Costambeys u. a.",2011,"Cambridge University Press","https://doi.org/10.1017/cbo9780511973987","Das Karolingerreich war die prägende politische und kulturelle Großordnung des frühmittelalterlichen Westeuropa."],
    ["The Carolingian Economy","Verhulst",2002,"Cambridge University Press","https://doi.org/10.1017/cbo9780511817083","Die Karolingerzeit war trotz regionaler Unterschiede eine Phase wirtschaftlichen Wachstums, das eng mit politischer Herrschaft verbunden war."],
    ["Byzantium in the Seventh Century: The Transformation of a Culture","Haldon",1990,"Cambridge University Press","https://doi.org/10.1017/cbo9780511582318","Im 7. Jahrhundert wandelte sich das spätrömische Ostreich unter dem Druck des aufsteigenden Islam zum mittelalterlichen byzantinischen Staat."],
    ["Ancient Yersinia pestis genomes from across Western Europe reveal early diversification during the First Pandemic (541–750)","Keller u. a.",2019,"Proceedings of the National Academy of Sciences","https://doi.org/10.1073/pnas.1820447116","Die Justinianische Pest verbreitete sich in mehreren Erregerstämmen weit über Westeuropa bis nach Britannien."],
    ["Culture and Religion in Merovingian Gaul, A.D. 481-751","Hen",1995,"BRILL","https://doi.org/10.1163/9789004614574","Das Merowingerreich war keine barbarische Zwischenzeit, sondern eine christliche Gesellschaft in direkter Kontinuität zur römischen Kultur."],
    ["Images of the Merovingians and Carolingians","Bouchard",2006,"History Compass","https://doi.org/10.1111/j.1478-0542.2006.00315.x","Das negative Bild der „faulen“ Merowinger ist vor allem ein Produkt karolingischer Propaganda und wird von der neueren Forschung korrigiert."],
    ["What caused the Viking Age?","Barrett",2008,"Antiquity","https://doi.org/10.1017/s0003598x00097301","Die Wikingerzüge lassen sich vor allem als Strategie junger Männer erklären, durch Beute die Voraussetzungen für Heirat und eigenen Haushalt zu schaffen."],
    ["Networks and nodal points: the emergence of towns in early Viking Age Scandinavia","Sindbæk",2007,"Antiquity","https://doi.org/10.1017/s0003598x00094886","Die ersten Städte Skandinaviens in der Wikingerzeit gingen wesentlich auf die Netzwerke selbständiger Fernhändler zurück und nicht allein auf königliche Initiative."],
    ["The Beginning of the Viking Age in the West","Baug u. a.",2018,"Journal of Maritime Archaeology","https://doi.org/10.1007/s11457-018-9221-3","Der arktische Fernhandel begann früher als angenommen, und seine Interessenkonflikte zwischen Händlern, Königen und Kriegern sind ein Schlüssel zum Beginn der Wikingerzüge."],
    ["Imagining the Arabs: Arab Identity and the Rise of Islam","Webb",2016,"Edinburgh University Press","https://doi.org/10.3366/edinburgh/9781474408264.001.0001","Arabische Identität ging dem Islam nicht voraus, sondern wurde im frühen Kalifat von Muslimen erst entworfen."],
    ["Christian Martyrs under Islam: Religious Violence and the Making of the Muslim World","Sahner",2018,"Princeton University Press","https://doi.org/10.23943/princeton/9780691179100.001.0001","Die Islamisierung des Nahen Ostens verlief langsam und ohne systematische Verfolgung, doch punktuelle Gewalt verhärtete die religiösen Grenzen."],
    ["The Abbasid Caliphate: A History","El-Hibri",2021,"Cambridge University Press","https://doi.org/10.1017/9781316869567","Das Abbasidenkalifat war weniger durch Blüte und Verfall als durch die lange Beständigkeit des Kalifats als Legitimationsinstanz geprägt."]
  ],
  "hochmittelalter": [
    ["Climate and society in European history","Ljungqvist u. a.",2020,"WIREs Climate Change","https://consensus.app/papers/details/w:6527973c-9cc3-4cd9-b08d-b511676aaae5/","Auswertung von 165 Studien zu Klima und Gesellschaft in Europa 700–1815; warnt vor zu einfachen Ursache-Wirkungs-Schlüssen."],
    ["The Population of European Cities from 700 to 2000","Buringh",2021,"Research Data Journal for the Humanities and Social Sciences","https://consensus.app/papers/details/w:68377887-3030-4c14-b25a-72b3c1419a29/","Datensatz mit Einwohnerzahlen von über 2200 europäischen Städten – zeigt das Städtewachstum seit dem Hochmittelalter."],
    ["The Crisis in the Investiture Crisis Narrative","Miller",2009,"History Compass","https://consensus.app/papers/details/w:8b8a93c0-7441-4441-97fd-d766167e486f/","Neuere Forschung löst Canossa von der Frage der Laieninvestitur; die Autorin fordert eine neue Deutung des Investiturstreits jenseits konfessioneller Sichtweisen."],
    ["Conquests, family traditions and the First Crusade","Kjær",2019,"Journal of Medieval History","https://consensus.app/papers/details/w:72522d59-4646-4263-a603-943aa46828bd/","Viele Teilnehmer des Ersten Kreuzzugs folgten Vorbildern ihrer Väter (Sizilien 1061, England 1066, Iberien); Eroberungsträume waren wohl so wichtig wie religiöse Motive."],
    ["The Rule of Law in Cities of the Medieval Low Countries: Community-Building in Context","De ruysscher",2023,"Hague Journal on the Rule of Law","https://consensus.app/papers/details/w:540583c5-4dcd-4acc-9222-efbdb522d5a2/","Städte des 12./13. Jh. verstanden sich als ‚Kommunen‘; frühe Rechtsstaatsideen, Gilden, Räte und Bürgermeister prägten die städtische Gemeinschaftsbildung."],
    ["The First Crusade and the Persecution of the Jews","Riley-Smith",1984,"Studies in Church History","https://doi.org/10.1017/s0424208400007531","Der Aufruf zum Ersten Kreuzzug löste 1096 die ersten großen Judenverfolgungen in Westeuropa aus, besonders im Rheinland."],
    ["The Impact of Holy Land Crusades on State Formation: War Mobilization, Trade Integration, and Political Development in Medieval Europe","Blaydes & Paik",2016,"International Organization","https://doi.org/10.1017/s0020818316000096","Die Kreuzzüge förderten über Kriegsmobilisierung und Handel die Staatsbildung in Europa."],
    ["Crusading and the Crusader States","Jotischky",2017,"Routledge","https://doi.org/10.4324/9781315271057","Kreuzzüge waren ein zentraler Bestandteil der europäischen Erfahrung im Mittelalter und wirkten weit über ihre militärischen Erfolge hinaus."],
    ["Pope Gregory VII, 1073–1085","Cowdrey",1998,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780198206460.001.0001","Gregor VII. prägte mit seinem Reformpontifikat und dem Konflikt mit Heinrich IV. den Aufstieg des Papsttums zur führenden Macht der Westkirche."],
    ["The Crusades: Islamic Perspectives","Hillenbrand",1999,"Edinburgh University Press","https://doi.org/10.1515/9781474469166","Aus muslimischer Sicht waren die Kreuzzüge eine prägende Fremdherrschaft, deren Abwehr den Dschihad-Gedanken stärkte und bis heute nachwirkt."],
    ["The Rise of Cities in North-West Europe","Verhulst",1999,"Cambridge University Press","https://doi.org/10.1017/cbo9780511612275","Die Städte Nordwesteuropas entwickelten sich bis zum 12. Jahrhundert aus regionalen Märkten zu Zentren von Gewerbe und Fernhandel."],
    ["Winter air temperature variations in western Europe during the Early and High Middle Ages (AD 750–1300)","Pfister u. a.",1998,"The Holocene","https://doi.org/10.1191/095968398675289943","Das hochmittelalterliche Klimaoptimum brachte besonders im 13. Jahrhundert milde Winter, bevor um 1300 die Abkühlung zur Kleinen Eiszeit einsetzte."],
    ["Christians and Jews in the Twelfth-Century Renaissance","Abulafia & Abulafia",2013,"Routledge","https://doi.org/10.4324/9780203202333","Die geistige Erneuerung des 12. Jahrhunderts förderte zugleich die ideologische Ausgrenzung der Juden aus der christlichen Gesellschaft."],
    ["Investiturverbot or definition of the canonical procedure for promoting bishops? The Gregorian turn of February 1075 and its consequences until 1122-3","Ronzani",2026,"Reti medievali e-book","https://doi.org/10.36253/979-12-215-1076-8.05","Der Investiturstreit war vor allem ein Streit um das kanonische Verfahren der Bischofserhebung, nicht die Folge eines förmlichen Investiturverbots von 1075."],
    ["Women at Canossa. The role of royal and aristocratic women in the reconciliation between Pope Gregory VII and Henry IV of Germany","Creber",2018,"Storicamente","https://doi.org/10.12977/stor681","Königliche und adlige Frauen waren als Vermittlerinnen zentral für die Versöhnung von Canossa und für die Politik des 11. Jahrhunderts."],
    ["Institutions of Hanseatic Trade","Ewert & Selzer",2016,"Peter Lang D","https://doi.org/10.3726/978-3-653-05851-2","Die Stärke der Hanse lag in ihrem flexiblen, auf Vertrauen gegründeten Kaufmannsnetzwerk, das um 1500 jedoch an seine Grenzen stieß."],
    ["The Hanseatic League and the Concept of Functional Overlapping Competing Jurisdictions","Fink",2012,"Kyklos","https://doi.org/10.1111/j.1467-6435.2012.00534.x","Die Hanse war kein Staat oder Bund mit Zwangsgewalt, sondern ein polyzentrisches Gefüge, dessen Zusammenhalt auf selbstdurchsetzenden Absprachen beruhte."],
    ["Communication strategies in the area of the Hanseatic League: The approach by semi-communication","Braunmüller",1997,"Multilingua","https://doi.org/10.1515/mult.1997.16.4.365","Im hansischen Handel mit Skandinavien verständigte man sich häufig ohne Übersetzung, indem Sprecher verwandter Sprachen einander in ihrer jeweiligen Muttersprache verstanden."],
    ["The Commercial Revolution of the Middle Ages, 950–1350","Lopez",1976,"Cambridge University Press","https://doi.org/10.1017/cbo9780511583933","Zwischen 950 und 1350 erlebte Europa eine kommerzielle Revolution, die Städte, Kaufleute und Handwerker zu Trägern wirtschaftlicher Entwicklung machte."],
    ["Urban Life in the Middle Ages 1000-1450","Lilley",2002,"Bloomsbury Publishing Plc","https://doi.org/10.5040/9781350392113","Das städtische Leben war ein prägender Faktor für die Entstehung des mittelalterlichen Europas, geformt durch Herrschaft, Besitzverhältnisse und Stadtgestalt."],
    ["Grainlands. The landscape of open fields in a European perspective","Renes",2010,"Landscape History","https://doi.org/10.1080/01433768.2010.10594621","Die Entstehung und Verbreitung der offenen Fluren lässt sich nur in europäischer Perspektive und im Zusammenhang mit Getreidemärkten angemessen erklären."]
  ],
  "spaetmittelalter": [
    ["A draft genome of Yersinia pestis from victims of the Black Death","Bos u. a.",2011,"Nature","https://consensus.app/papers/details/w:0bbfcc6e-acf8-4094-90e6-cecefb083040/","Das Erbgut des Pesterregers aus Londoner Pestgräbern (1348–1350) zeigt: Der Schwarze Tod verbreitete den Vorfahren aller heutigen menschenpathogenen Stämme."],
    ["Historical Y. pestis Genomes Reveal the European Black Death as the Source of Ancient and Modern Plague Pandemics","Spyrou u. a.",2016,"Cell Host & Microbe","https://consensus.app/papers/details/w:fbcb7e0c-cda2-4615-9daf-5013e392eb72/","Die Pest gelangte einmal nach Europa; eine Welle zog später zurück nach Asien und wurde Quelle späterer Pandemien."],
    ["Climate-driven changes in Mediterranean grain trade … introduced the Black Death to medieval Europe","Bauch u. a.",2025,"Communications Earth & Environment","https://consensus.app/papers/details/w:42d5416c-d619-4722-b050-f13edd79f1af/","Nach einer vulkanisch bedingten Kälte importierten Venedig und Genua 1347 Getreide vom Schwarzen Meer – und mit ihm die Pest."],
    ["Die Pest und die Juden – Mythen, Fakten, Topoi","Bergdolt",2019,"Aschkenas","https://consensus.app/papers/details/w:ac935db0-f4b5-4264-a5e9-d596ce9f65da/","Die Judenpogrome von 1348/49 fanden meist vor dem Eintreffen der Pest statt; Brunnenvergiftungsvorwürfe, Angst und finanzielle Interessen trieben die Verfolgungen an."],
    ["Plague, Politics, and Pogroms: The Black Death, the Rule of Law, and the Persecution of Jews in the Holy Roman Empire","Finley u. a.",2018,"The Journal of Law and Economics","https://consensus.app/papers/details/w:f01b44f2-c45c-4d76-adad-e8eb4abeeb8d/","In Bischofsstädten und Reichsstädten waren die Pestpogrome heftiger als unter direkter kaiserlicher Herrschaft – politische Zersplitterung machte Juden verwundbarer."],
    ["Ein erster „hansischer“ Moment: Lübeck, die „Seestädte“ und die Frühformen der hansischen Konsensbildung im späten 13. Jahrhundert","Boestad",2024,"Hansische Geschichtsblätter","https://consensus.app/papers/details/w:22d1f76f-44a2-499d-b3ef-79bfefeedf14/","Schon im späten 13. Jh. traten Lübeck und verbündete ‚Seestädte‘ gemeinsam auf (z. B. Handelsblockaden) – ein früher, vorhansischer Raum politischer Abstimmung."],
    ["Information Technology and Economic Change: The Impact of The Printing Press","Dittmar",2011,"The Quarterly Journal of Economics","https://doi.org/10.1093/qje/qjr035","Der Buchdruck beschleunigte das Wachstum der Städte, die ihn früh einführten, deutlich."],
    ["Humanism and the Culture of Renaissance Europe","Nauert",2006,"Cambridge University Press","https://doi.org/10.1017/cbo9780511808388","Der Humanismus entwickelte sich von einer italienischen Elitenkultur zu einer prägenden Kraft der europäischen Kultur und Reformation."],
    ["THE BLACK DEATH","Horrox",1994,"Manchester University Press","https://doi.org/10.7765/mmso.34985","Der Schwarze Tod tötete einen großen Teil der Bevölkerung Europas und erschütterte Wirtschaft, Gesellschaft und religiöses Weltbild."],
    ["The Great Famine: Northern Europe in the Early Fourteenth Century","Jordan",1996,"Princeton University Press","https://doi.org/10.2307/j.ctt7s2mz","Die Große Hungersnot entstand aus dem Zusammenwirken von Umweltfaktoren und sozialen Ursachen und eröffnete die Krisen des 14. Jahrhunderts."],
    ["The Hundred Years War: England and France at War c.1300–c.1450","Allmand",1988,"Cambridge University Press","https://doi.org/10.1017/cbo9781139167789","Der Hundertjährige Krieg veränderte Staat, Steuerwesen und Gesellschaft in England und Frankreich und förderte nationales Bewusstsein."],
    ["A Companion to the Hanseatic League","Harreld",2015,"BRILL","https://doi.org/10.1163/9789004284760","Die Hanse war ein weitgespanntes städtisches Handelsnetz, das die Wirtschaft Nordeuropas über Jahrhunderte prägte."],
    ["Epidemics, Inequality, and Poverty in Preindustrial and Early Industrial Times","Alfani",2022,"Journal of Economic Literature","https://doi.org/10.1257/jel.20201640","Ob Seuchen wie der Schwarze Tod Ungleichheit verringerten, hing entscheidend von den Institutionen der betroffenen Gesellschaften ab."],
    ["The source of the Black Death in fourteenth-century central Eurasia","Spyrou u. a.",2022,"Nature","https://doi.org/10.1038/s41586-022-04800-3","Der Ursprung der zweiten Pestpandemie, die als Schwarzer Tod Europa erreichte, lag im frühen 14. Jahrhundert in Zentraleurasien."],
    ["The Economic Impact of the Black Death","Jedwab u. a.",2022,"Journal of Economic Literature","https://doi.org/10.1257/jel.20201639","Der Schwarze Tod hatte kurzfristig verheerende, langfristig aber regional sehr unterschiedliche und teils wachstumsfördernde wirtschaftliche Folgen."],
    ["After the Black Death: labour legislation and attitudes towards labour in late‐medieval western Europe","Cohn",2006,"The Economic History Review","https://doi.org/10.1111/j.1468-0289.2006.00368.x","Die Arbeitsgesetzgebung nach der Pest war weniger rationale Wirtschaftspolitik als Ausdruck sozialer Ängste der Obrigkeiten gegenüber den Unterschichten."]
  ],
  "fruehe-neuzeit": [
    ["Printing and Protestants: An Empirical Test of the Role of Printing in the Reformation","Rubin",2014,"The Review of Economics and Statistics","https://consensus.app/papers/details/w:c0d207bf-056c-4c55-bac2-d45fe313c28e/","Städte mit einer Druckerpresse bis 1500 wurden um mindestens 29 Prozentpunkte wahrscheinlicher bis 1600 protestantisch."],
    ["A time to print, a time to reform","Boerner u. a.",2021,"European Economic Review","https://consensus.app/papers/details/w:0ccb1874-aa46-4b00-b20f-6f3ea1fe22b0/","Städte mit öffentlichen Uhren hatten das technische Können für den Buchdruck – und förderten so indirekt die Reformation."],
    ["Der Westfälische Frieden 1648","Westphal",2020,"De Gruyter","https://consensus.app/papers/details/w:b8f2c258-5c87-4d74-b946-9663caf66d65/","Der in Münster und Osnabrück ausgehandelte Frieden beendete den Dreißigjährigen Krieg, sicherte den Reichsfrieden bis 1806 und wurde Vorbild für spätere europäische Friedenskongresse."],
    ["Sovereignty, International Relations, and the Westphalian Myth","Osiander",2001,"International Organization","https://consensus.app/papers/details/w:4f187922-cddf-4b0d-9411-5f345086c4f2/","Das Bild von 1648 als Geburtsstunde des souveränen Staatensystems ist ein Mythos des 19./20. Jh.; der Frieden bestätigte vielmehr die Ordnung des Heiligen Römischen Reiches."],
    ["A Meta-Analysis Of Critiques Of Jonathan Israel's Radical Enlightenment","Eigenauer",2019,"The Historian","https://consensus.app/papers/details/w:afea66b2-265c-4b54-a216-d466800e6c9d/","Wertet die zahlreichen Kritiken an Israels These aus, moderne Werte wie Demokratie und Gleichheit gingen vor allem auf Spinozas radikale Aufklärung zurück."],
    ["Europe's tragedy : a history of the Thirty Years War","Wilson",2009,"OpenAlex","https://openalex.org/W1970105451","Die Verflechtung religiöser und politischer Motive machte den Dreißigjährigen Krieg zu einer kaum zu beendenden europäischen Tragödie."],
    ["Crisis and Catastrophe: The Global Crisis of the Seventeenth Century Reconsidered","Parker",2008,"The American Historical Review","https://doi.org/10.1086/ahr.113.4.1053","Der Dreißigjährige Krieg war Teil einer weltweiten Krise des 17. Jahrhunderts mit Staatszusammenbrüchen, Aufständen, Dauerkriegen und hoher Sterblichkeit."],
    ["Bohemia After the Thirty Years' War: Some Theses on Population Structure, Marriage and Family","Cerman",1994,"Journal of Family History","https://doi.org/10.1177/036319909401900203","Die Bevölkerungsverluste durch den Dreißigjährigen Krieg sind regional differenziert und quellenkritisch zu prüfen, statt pauschal übernommen zu werden."],
    ["The German Peasants’ War of 1525: A Conflict Powered by Print","Kaufmann",2026,"Bloomsbury Publishing Plc","https://doi.org/10.5040/9781350468979","Der Bauernkrieg von 1525 war ein vom Buchdruck angetriebenes Medienereignis, dessen Programm die Zwölf Artikel bildeten."],
    ["The German Peasants' War and Anabaptist Community of Goods","Stayer",1991,"McGill-Queen's University Press","https://doi.org/10.1515/9780773562950","Die täuferische Gütergemeinschaft war eine Fortsetzung der Ziele des Bauernkriegs mit anderen Mitteln."],
    ["Beyond the Heroic Narrative: Towards the Quincentenary of the German Peasants’ War, 1525","Schwerhoff",2023,"German History","https://doi.org/10.1093/gerhis/ghac085","Die Bauernkriegsforschung sollte das heroische, auf Programme fixierte Narrativ überwinden und die widersprüchliche Ereignisdynamik stärker beachten."],
    ["Absolutism and Society in Seventeenth-Century France: State Power and Provincial Aristocracy in Languedoc","Beik",1985,"Cambridge University Press","https://doi.org/10.1017/cbo9780511583797","Der Absolutismus Ludwigs XIV. beruhte auf einem Zusammenwirken von Krone und regionaler Aristokratie, nicht auf deren bloßer Unterwerfung."],
    ["The Rise of the Public in Enlightenment Europe","Melton",2001,"Cambridge University Press","https://doi.org/10.1017/cbo9780511819421","In der Aufklärung entstand eine neue Öffentlichkeit, deren Meinung zu einer politischen Macht wurde."],
    ["Enlightenment Salons: The Convergence of Female and Philosophic Ambitions","Goodman",1989,"Eighteenth-Century Studies","https://doi.org/10.2307/2738891","Die von Frauen geführten Salons waren eine zentrale Institution der französischen Aufklärung."],
    ["The Peace of Westphalia as a Secular Constitution","Straumann",2008,"Constellations","https://doi.org/10.1111/j.1467-8675.2008.00483.x","Der Westfälische Frieden war ein erfolgreiches Verfassungsexperiment, das religiöse Konflikte durch eine säkulare Rechtsordnung im Reich entschärfte."],
    ["Religious toleration, the Peace of Westphalia and the German territorial estates","Asch",2000,"Parliaments Estates and Representation","https://doi.org/10.1080/02606755.2000.9522099","Der Westfälische Frieden schuf keine moderne Religionsfreiheit, sondern behinderte durch die Festschreibung konfessioneller Rechte die Privatisierung religiöser Unterschiede."],
    ["The Economic Effects of the Protestant Reformation: Testing the Weber Hypothesis in the German Lands","Cantoni",2014,"Journal of the European Economic Association","https://doi.org/10.1111/jeea.12117","Für die deutschen Länder lässt sich die Weber-These eines wachstumsfördernden Protestantismus empirisch nicht bestätigen."],
    ["Was There a “Reformation Doctrine of Justification”?","Fink",2010,"Harvard Theological Review","https://doi.org/10.1017/s0017816010000556","Eine einheitliche „reformatorische Rechtfertigungslehre“ ist ein Konstrukt; die Lehrbildung entstand erst schrittweise im Zuge der Konfessionalisierung."],
    ["Earth system impacts of the European arrival and Great Dying in the Americas after 1492","Koch u. a.",2019,"Quaternary Science Reviews","https://doi.org/10.1016/j.quascirev.2018.12.004","Die demographische Katastrophe nach der europäischen Ankunft in Amerika war so gewaltig, dass sie über Wiederbewaldung messbar das globale Klima beeinflusste."],
    ["The Rise of Europe: Atlantic Trade, Institutional Change, and Economic Growth","Acemoğlu u. a.",2005,"American Economic Review","https://doi.org/10.1257/0002828054201305","Atlantischer Fernhandel und Kolonialismus förderten den Aufstieg Westeuropas vor allem dort, wo sie Kaufleute stärkten und eigentumssichernde Institutionen hervorbrachten."],
    ["The Long-Term Effects of Africa's Slave Trades","Nunn",2008,"The Quarterly Journal of Economics","https://doi.org/10.1162/qjec.2008.123.1.139","Ein Teil der heutigen Unterentwicklung Afrikas lässt sich ursächlich auf die frühneuzeitlichen Sklavenhandel zurückführen."]
  ],
  "revolutionen": [
    ["The Mechanics of the Industrial Revolution","Kelly, Mokyr & Ó Gráda",2022,"Journal of Political Economy","https://consensus.app/papers/details/w:13140da0-480e-42d8-8a41-56965b5cbd18/","Industrialisierung entstand in englischen Grafschaften mit niedrigen Löhnen, aber hohem mechanischem Können; die Reallöhne im Norden stiegen deutlich."],
    ["Dating the Great Divergence","Goldstone",2021,"Journal of Global History","https://consensus.app/papers/details/w:2838cf74-17a5-473e-842e-0de2f96bda89/","Ein dauerhafter Wohlstandsvorsprung Nordwesteuropas gegenüber China und Italien entstand erst um 1800."],
    ["The Industrial Revolution and the Great Divergence: recent findings from historical national accounting","Broadberry",2021,"Elsevier","https://consensus.app/papers/details/w:0dbe95d2-3aea-4b64-b765-0982409d1686/","Großbritannien gelang im 18. Jahrhundert als erstem Land der Übergang zu modernem Wirtschaftswachstum, aufbauend auf früheren Wachstumsphasen."],
    ["Origins of the French Revolution","Bossenga",2007,"History Compass","https://consensus.app/papers/details/w:d78833d5-98c0-4a33-b9cf-4c70e54b38c7/","Forschungsüberblick: Der Zusammenbruch des Ancien Régime hatte viele zusammenwirkende Ursachen – Widersprüche im Staat, Privilegien, Finanzkrise und neue öffentliche Meinung."],
    ["Politische Rhetorik des März und Vormärz","Burkhardt",2019,"De Gruyter","https://consensus.app/papers/details/w:43fc1eed-ce55-43f0-99a4-6279d4ffbb88/","Untersucht die politische Sprache von Vormärz und Revolution 1848, vor allem die Debatten der Frankfurter Nationalversammlung: Schlagwörter, Metaphern, Zwischenrufe und Pathos."],
    ["The Herero Genocide","Häußler",2021,"Berghahn Books","https://consensus.app/papers/details/w:ccfbc45a-2d83-46b2-b7c6-fc151f5793e6/","Auf Basis neuer Archivquellen zeigt die Studie, dass der Völkermord an den Herero aus Schwäche und militärischem Scheitern des deutschen Kolonialstaats erwuchs."],
    ["The Scramble for Africa","Chamberlain",2014,"Routledge","https://doi.org/10.4324/9781315833668","Die Aufteilung Afrikas war ein schneller Prozess, der nur aus europäischer und afrikanischer Geschichte zusammen verständlich wird."],
    ["Concessions, Violence, and Indirect Rule: Evidence from the Congo Free State","Lowes & Montero",2021,"The Quarterly Journal of Economics","https://doi.org/10.1093/qje/qjab021","Die gewaltsame Konzessionswirtschaft im Kongo-Freistaat hat langfristig negative Folgen für Entwicklung und Institutionen."],
    ["From the herero to the Holocaust? Some remarks on the current debate","Kundrus",2005,"Africa Spectrum","https://openalex.org/W1595187159","Zwischen dem Völkermord an Herero und Nama und dem Holocaust bestehen strukturelle Parallelen, aber keine direkte Kontinuität."],
    ["Pessimism Perpetuated: Real Wages and the Standard of Living in Britain during and after the Industrial Revolution","Feinstein",1998,"The Journal of Economic History","https://doi.org/10.1017/s0022050700021100","Die Arbeiterschaft profitierte während der Industriellen Revolution bis zur Mitte des 19. Jahrhunderts kaum von steigendem Wohlstand."],
    ["Some Dimensions of the ‘Quality of Life’ During the British Industrial Revolution","Crafts",1997,"The Economic History Review","https://doi.org/10.1111/1468-0289.00071","Die Lebensqualität während der Industriellen Revolution war nicht eindeutig schlechter, doch die städtische Sterblichkeit blieb ein großes Problem."],
    ["Coal and the European Industrial Revolution","Fernihough & O’Rourke",2020,"The Economic Journal","https://doi.org/10.1093/ej/ueaa117","Kohle war ein wesentlicher Motor des städtischen Wachstums in der europäischen Industriellen Revolution."],
    ["ECONOMIC CRISES AND THE EUROPEAN REVOLUTIONS OF 1848","Berger & Spoerer",2001,"The Journal of Economic History","https://doi.org/10.1017/s0022050701028029","Die Revolutionen von 1848 wurden in erster Linie durch akute Wirtschaftskrisen ausgelöst."],
    ["The European Revolutions, 1848-1851","Sperber",2005,"Cambridge University Press","https://doi.org/10.1017/cbo9780511817717","Die Revolutionen von 1848 scheiterten kurzfristig, setzten aber nationale und soziale Fragen auf die Tagesordnung Europas."],
    ["The Italian Risorgimento: State, Society and National Unification","Riall",2002,"Routledge","https://doi.org/10.4324/9780203412343","Die italienische Einigung ging aus Krisen der Restaurationsstaaten hervor und schuf einen von Beginn an spannungsreichen Nationalstaat."],
    ["Macroeconomic Features of the French Revolution","Sargent & Velde",1995,"Journal of Political Economy","https://doi.org/10.1086/261992","Die Finanzkrise des Ancien Régime und ihre Folgen prägten den Verlauf der Revolution bis zur Hyperinflation."],
    ["Inventing the French Revolution: Essays on French Political Culture in the Eighteenth Century","Baker",1990,"Cambridge University Press","https://doi.org/10.1017/cbo9780511625527","Die Revolution wurde durch einen Wandel der politischen Kultur und neuer Begriffe wie öffentliche Meinung möglich."],
    ["The French Revolution: A Very Short Introduction","Doyle",2001,"Oxford University Press","https://doi.org/10.1093/actrade/9780192853967.001.0001","Die Französische Revolution zerstörte die alte Ordnung und hinterließ bleibende Errungenschaften wie die Idee der Menschenrechte."],
    ["Choosing Terror: Virtue, Friendship, and Authenticity in the French Revolution","Linton",2013,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780199576302.001.0001","Der Terror unter den Revolutionsführern entsprang dem Zwang, persönliche Tugend und Authentizität zu beweisen, was in Kriegszeiten zur Selbstzerstörung der Jakobiner führte."],
    ["The Terror of Natural Right: Republicanism, the Cult of Nature, and the French Revolution","Edelstein",2009,"University of Chicago Press","https://doi.org/10.7208/chicago/9780226184401.001.0001","Der Terror wurde wesentlich durch einen naturrechtlich begründeten Republikanismus legitimiert, der Gegner zu rechtlosen ‚Feinden der Menschheit‘ erklärte."],
    ["The Coming of the Terror in the French Revolution","Tackett",2015,"Harvard University Press","https://doi.org/10.2307/j.ctt1c84dzt","Der Terror entstand weniger aus einer vorgefassten Ideologie als aus einer sich steigernden Atmosphäre von Misstrauen und Angst unter den Revolutionseliten."],
    ["The Congress of Vienna and its Legacy: War and Great Power Diplomacy after Napoleon","Jarrett",2013,"I.B.Tauris","https://doi.org/10.5040/9780755621170","Der Wiener Kongress und das anschließende Kongresssystem bildeten den ersten Versuch einer bewusst gestalteten internationalen Friedensordnung."],
    ["A Priceless Grace? The Congress of Vienna of 1815, the Ottoman Empire and Historicising the Eastern Question","Ozavci",2021,"The English Historical Review","https://doi.org/10.1093/ehr/ceab356","Das Osmanische Reich blieb nicht einfach von der Wiener Ordnung ausgeschlossen, sondern entschied sich aus inneren und äußeren Gründen selbst gegen eine Einbindung."],
    ["Power, Humanitarianism and the Global Liberal Order: Abolition and the Barbary Corsairs in the Vienna Congress System","Vick",2017,"The International History Review","https://doi.org/10.1080/07075332.2017.1344723","Das Wiener Kongresssystem war auch ein Ort, an dem humanitäre Normen und eine liberale globale Ordnung über Europa hinaus entwickelt wurden."]
  ],
  "weltkriege": [
    ["Austerity and the Rise of the Nazi Party","Galofré-Vilà u. a.",2021,"The Journal of Economic History","https://consensus.app/papers/details/w:a37c800c-5976-4082-ab3e-b0b93facc825/","Wo die Sparpolitik 1930–1933 stärker kürzte, erzielte die NSDAP höhere Stimmenanteile."],
    ["Ordinary Economic Voting Behavior in the Extraordinary Election of Adolf Hitler","King u. a.",2008,"The Journal of Economic History","https://consensus.app/papers/details/w:57da5143-e6b0-42dd-96b9-6086575e17f2/","Nicht Arbeitslose wählten vor allem NSDAP, sondern von der Krise getroffene Selbstständige und Bauern; Arbeitslose wandten sich eher der KPD zu."],
    ["1914: The German War?","Neilson",2014,"European History Quarterly","https://consensus.app/papers/details/w:43bb7701-9061-4179-adb6-6fa1b786212b/","Bilanz der hundertjährigen Debatte über die Ursachen des Ersten Weltkriegs: Rüstungswettläufe, Bündnisse und neue Deutungen der Julikrise im Vergleich."],
    ["The Wannsee Conference, the Fate of German Jews, and Hitler's Decision in Principle to Exterminate All European Jews","Gerlach",1998,"The Journal of Modern History","https://consensus.app/papers/details/w:bc43a767-ce73-4992-b62e-c737ff29d93e/","Gerlach deutet die Wannsee-Konferenz im Licht einer Grundsatzentscheidung Hitlers vom Dezember 1941, alle europäischen Juden zu ermorden."],
    ["The Wannsee Conference in 1942 and the National Socialist living space dystopia","Wolf",2015,"Journal of Genocide Research","https://consensus.app/papers/details/w:5c178f8f-2b9e-4082-8d90-2a71061e6758/","Ordnet die Wannsee-Konferenz in die NS-Germanisierungs- und Siedlungspolitik im Osten ein; das Protokoll sei wörtlich als Plan der ‚Vernichtung durch Arbeit‘ zu lesen."],
    ["Im Widerstand: Größe und Scheitern der Opposition gegen Hitler","Benz",2019,"C.H.Beck","https://doi.org/10.17104/9783406733611","Widerstand gegen Hitler war die mutige Tat weniger, während die große Mehrheit der Deutschen passiv blieb."],
    ["Towards a New History of German Resistance to Hitler","Hill",1981,"Central European History","https://doi.org/10.1017/s0008938900010748","Die Geschichte des deutschen Widerstands muss zeitlich, räumlich und sozial breiter gefasst werden als im Bild eines rein konservativ-militärischen Widerstands."],
    ["Religious Minorities and Resistance to Genocide: The Collective Rescue of Jews in the Netherlands during the Holocaust","Braun",2016,"American Political Science Review","https://doi.org/10.1017/s0003055415000544","Religiöse Minderheiten bildeten besonders wirksame Netzwerke zur Rettung von Juden während des Holocaust."],
    ["Paper and Iron: Hamburg Business and German Politics in the Era of Inflation, 1897–1927","Ferguson",1995,"Cambridge University Press","https://doi.org/10.1017/cbo9780511523588","Die Inflation war vermeidbar und eine Katastrophe, deren Ursachen bis in die wilhelminische Zeit zurückreichen."],
    ["Bowling for Fascism: Social Capital and the Rise of the Nazi Party","Satyanath u. a.",2017,"Journal of Political Economy","https://doi.org/10.1086/690949","Ein dichtes Vereinsleben half der NSDAP beim Aufstieg und trug so zur Zerstörung der ersten deutschen Demokratie bei."],
    ["Great War, Total War: Combat and Mobilization on the Western Front, 1914–1918","Chickering & Förster",2000,"Cambridge University Press","https://doi.org/10.1017/cbo9781139052528","Der Stillstand an der Westfront machte den Ersten Weltkrieg zum totalen Krieg, der Front und Heimat verschmelzen ließ."],
    ["Paths of Infection: The First World War and the Origins of the 1918 Influenza Pandemic","Humphries",2014,"War in History","https://doi.org/10.1177/0968344513504525","Der Erste Weltkrieg schuf die Wege, auf denen sich die Grippepandemie von 1918 weltweit ausbreitete."],
    ["Updating the Accounts: Global Mortality of the 1918-1920 \"Spanish\" Influenza Pandemic","Johnson & Mueller",2002,"Bulletin of the history of medicine","https://doi.org/10.1353/bhm.2002.0022","Die Spanische Grippe forderte weltweit rund 50 Millionen Tote, möglicherweise sogar deutlich mehr."],
    ["Belonging and Genocide: Hitler's Community, 1918-1945","Kühne",2010,"Yale University Press","https://doi.org/10.12987/yale/9780300121865.001.0001","Das Gemeinschaftserlebnis der „Volksgemeinschaft“ war eine zentrale Triebkraft, die Deutsche zur Teilnahme am Völkermord zusammenschweißte."],
    ["Neighbors: The Destruction of the Jewish Community in Jedwabne, Poland","Gross",2001,"Princeton University Press","https://doi.org/10.1515/9781400843251","Das Schicksal von Polen und Juden im Zweiten Weltkrieg ist nur gemeinsam zu verstehen, denn auch nichtdeutsche Nachbarn wurden zu Tätern des Holocaust."],
    ["An Army of Spies? The Gestapo Spy Network 1933—45","Hubbard-Hall",2009,"Journal of Contemporary History","https://doi.org/10.1177/0022009408101250","Die Gestapo unterdrückte Opposition aktiver, als es die Denunziationsforschung annahm, weil sie neben freiwilligen Anzeigen auf ein Netz bezahlter Spitzel setzte."],
    ["Helmuth von Moltke and the Origins of the First World War","Mombauer",2001,"Cambridge University Press","https://doi.org/10.1017/cbo9781316257050","Der deutsche Generalstabschef Moltke drängte aktiv auf einen baldigen Krieg und trug damit maßgeblich zum Ausbruch des Ersten Weltkriegs bei."],
    ["Austria-Hungary and the Origins of the First World War","Williamson",1990,"Bloomsbury Publishing Plc","https://doi.org/10.1007/978-1-349-21163-0","Nicht Deutschland, sondern Österreich-Ungarn traf im Sommer 1914 die entscheidenden Beschlüsse für den Krieg."],
    ["The Russian Origins of the First World War","McMeekin",2011,"Harvard University Press","https://doi.org/10.2307/j.ctt2jbwt2","Der Schlüssel zum Kriegsausbruch 1914 lag in St. Petersburg, dessen Führung den Krieg bewusst zur Verwirklichung imperialer Ziele am Bosporus suchte."],
    ["Globalizing the Second World War","Buchanan",2022,"Past & Present","https://doi.org/10.1093/pastj/gtab042","Der Zweite Weltkrieg sollte nicht als europäischer Krieg von 1939–1945, sondern als globaler Kriegszyklus von 1931 bis 1953 verstanden werden, aus dem die amerikanische Hegemonie hervorging."],
    ["Operation Barbarossa and Germany's Defeat in the East","Stahel",2009,"Cambridge University Press","https://doi.org/10.1017/cbo9780511732379","Entgegen dem Bild spektakulärer Siege war der deutsche Ostfeldzug bereits im Sommer 1941 durch den Zusammenbruch der Panzerkräfte zum Scheitern verurteilt."],
    ["War and Economy in the Third Reich","Overy",1994,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780198202905.001.0001","Overy widerlegt die These einer bewusst begrenzten ‚Blitzkriegswirtschaft‘: Das Regime strebte von Beginn an die totale Mobilisierung an, scheiterte aber an Organisationsmängeln."]
  ],
  "kalter-krieg": [
    ["The Separation and Reunification of Germany: Rethinking a Natural Experiment Interpretation","Becker u. a.",2020,"The Journal of Economic Perspectives","https://consensus.app/papers/details/w:ac273ca0-5078-4e4f-b0cc-ae37b08e9d36/","Ost- und Westdeutschland unterschieden sich schon vor 1945; zudem floh ein ausgewähltes Fünftel der Bevölkerung vor 1961 in den Westen."],
    ["The Economic Consequences of Geopolitical Fragmentation: Evidence from the Cold War","Campos u. a.",2024,"SSRN","https://consensus.app/papers/details/w:a9fbbea0-f321-46fb-9f9e-2612a035b105/","Der Eiserne Vorhang wirkte 1951 wie ein Zoll von 48 % und halbierte den Ost-West-Handel ungefähr (Arbeitspapier)."],
    ["Cold War II: The Eisenhower Administration, the Bandung Conference, and the Reperiodization of the Postwar Era","Parker",2006,"Diplomatic History","https://consensus.app/papers/details/w:c461bffc-baf8-49bc-aded-375d2ffe3ae2/","Die Dekolonisation der ‚Dritten Welt‘ und die Bandung-Konferenz 1955 veränderten den Kalten Krieg; der Ost-West-Konflikt verflocht sich mit dem Nord-Süd-Gegensatz."],
    ["The Dynamics of Informational Cascades: The Monday Demonstrations in Leipzig, East Germany, 1989–91","Lohmann",1994,"World Politics","https://consensus.app/papers/details/w:379bfbd0-5acb-4a79-88df-82e9143570ba/","Die Leipziger Montagsdemonstrationen wirkten als Informationskaskade: Sie machten die verborgene Unzufriedenheit öffentlich und untergruben so die Legitimität des SED-Regimes."],
    ["End Game: The 1989 Revolution in East Germany","Kowalczuk",2022,"Berghahn Books","https://consensus.app/papers/details/w:82854b29-b32f-43f4-b972-4ea739df9069/","Darstellung des Herbstes 1989 ‚von unten‘: Alltagsfrust, wirtschaftlicher Niedergang und Massenproteste in der DDR bis zur ersten freien Volkskammerwahl im März 1990."],
    ["The Economic Consequences of the War: West Germany's Growth Miracle after 1945","Vonyó",2018,"Cambridge University Press","https://doi.org/10.1017/9781316414927","Das westdeutsche Wirtschaftswunder beruhte stärker auf Kriegsfolgen und Staatseingriffen als auf liberalen Reformen."],
    ["Behind the Berlin Wall: East Germany and the Frontiers of Power","Major",2009,"OpenAlex","https://doi.org/10.1093/acprof:oso/9780199243280.001.0001","Der Mauerbau stoppte die Massenflucht, doch die internationale Anerkennung der DDR setzte Kräfte frei, die 1989 zu ihrem Ende beitrugen."],
    ["The Long-Term Costs of Government Surveillance: Insights from Stasi Spying in East Germany","Lichter u. a.",2020,"Journal of the European Economic Association","https://doi.org/10.1093/jeea/jvaa009","Die Überwachung durch die Stasi schädigte Vertrauen und Wirtschaft in Ostdeutschland weit über 1990 hinaus."],
    ["The Cambridge History of the Cold War","Leffler & Westad",2010,"Cambridge University Press","https://doi.org/10.1017/chol9780521837194","Der Kalte Krieg erwuchs aus den Weltkriegserfahrungen und wurde zu einem globalen, bipolaren Konflikt, den Menschen weltweit mitgestalteten."],
    ["Drawing the Line: The American Decision to Divide Germany, 1944–1949","Eisenberg",1996,"Cambridge University Press","https://doi.org/10.1017/cbo9780511572609","Die Teilung Deutschlands und damit die Blockbildung in Europa ging maßgeblich auf amerikanische Entscheidungen zurück."],
    ["The Global Cold War: Third World Interventions and the Making of Our Times","Westad",2005,"Cambridge University Press","https://doi.org/10.1017/cbo9780511817991","Die Interventionen der Supermächte in der Dritten Welt machten den Kalten Krieg zu einem globalen Konflikt, dessen Folgen die Gegenwart prägen."],
    ["Human Rights Activism and the End of the Cold War: A Transnational History of the Helsinki Network","Snyder",2011,"Cambridge University Press","https://doi.org/10.1017/cbo9780511851964","Das aus der KSZE hervorgegangene Menschenrechtsnetzwerk verband Entspannungspolitik und Dissidenz und trug zum Ende des Kalten Krieges bei."],
    ["Collapse: The Fall of the Soviet Union","Zubok",2021,"Yale University Press","https://doi.org/10.12987/9780300262445","Der Zerfall der Sowjetunion war nicht unvermeidlich, sondern wurde durch Gorbatschows fehlgeleitete Reformen ausgelöst."],
    ["Worldmaking after Empire","Getachew",2019,"Princeton University Press","https://doi.org/10.23943/princeton/9780691179155.001.0001","Die Dekolonisation war radikaler als oft dargestellt, weil antikoloniale Denker nicht nur Nationen, sondern eine egalitäre postimperiale Weltordnung schaffen wollten."],
    ["‘Funk Money’: The End of Empires, The Expansion of Tax Havens, and Decolonization as an Economic and Financial Event","Ogle",2020,"Past & Present","https://doi.org/10.1093/pastj/gtaa001","Die Dekolonisation war auch ein wirtschaftliches und finanzielles Ereignis, das den Aufstieg der Steueroasen förderte und die neuen Staaten benachteiligte."],
    ["The End of Empires and a World Remade: A Global History of Decolonization","Thomas",2024,"Princeton University Press","https://doi.org/10.1515/9780691254449","Dekolonisation und Globalisierung waren eng verflochten, und diese Verflechtung erklärt, warum die Ausgangslage der neuen unabhängigen Staaten so ungünstig war."],
    ["France and the Algerian War: strategy, operations and diplomacy","Alexander & Keiger",2002,"Journal of Strategic Studies","https://doi.org/10.1080/01402390412331302635","Frankreich gewann den Algerienkrieg militärisch, verlor ihn aber auf der internationalen diplomatischen Bühne gegen die FLN."],
    ["Torture of terrorists? Use of torture in a “war against terrorism”: justifications, methods and effects: the case of France in Algeria, 1954–1962","Branche",2007,"International Review of the Red Cross","https://doi.org/10.1017/s181638310700121x","Die Folter im Algerienkrieg diente nicht primär der Terrorabwehr, wie behauptet, sondern der Kontrolle der Bevölkerung im Kolonialkrieg."],
    ["From Empire to Exile: History and Memory Within the Pied-Noir and Harki Communities, 1962-2012","Eldridge",2016,"Manchester University Press","https://doi.org/10.7765/9781526100856","Der Algerienkrieg war in Frankreich nie ‚vergessen‘: Pieds-noirs und harkis hielten seine Erinnerung seit 1962 durch eigene Mobilisierung lebendig."],
    ["1989: A Global History of Eastern Europe","Mark u. a.",2019,"Cambridge University Press","https://doi.org/10.1017/9781108576703","1989 war kein Eintritt Osteuropas in die Welt, sondern eine Weichenstellung lokaler Eliten innerhalb einer längst globalisierten Geschichte."],
    ["The Collapse: The Accidental Opening of the Berlin Wall","Sarotte",2014,"OpenAlex","https://openalex.org/W648763047","Der Mauerfall war das Ergebnis von Pannen und Zufällen im SED-Apparat, zusammen mit dem Mut der Bevölkerung, nicht einer geplanten Entscheidung."],
    ["Europe since 1989: A History","Ther & Hughes-Kreutzmüller",2016,"Princeton University Press","https://doi.org/10.2307/j.ctt1wf4db8","Die neoliberale Transformation nach 1989 prägte ganz Europa; ihr Erfolg im Osten beruhte nicht auf der Schocktherapie, sondern auf Kräften von unten."],
    ["The Tragedy of American Diplomacy? Rethinking the Marshall Plan","Cox & Kennedy-Pipe",2005,"Journal of Cold War Studies","https://doi.org/10.1162/1520397053326202","Der Marshallplan beschleunigte die Blockbildung, weil er Stalin zur Abschottung und Sowjetisierung Osteuropas veranlasste."],
    ["Rethinking the Korean War: A New Diplomatic and Strategic History","Stueck",2002,"Princeton University Press","https://doi.org/10.1515/9781400847617","Der Koreakrieg wuchs aus dem Kalten Krieg hervor, verschärfte ihn durch Militarisierung und zementierte die Teilung der Welt in Blöcke."]
  ],
  "gegenwart": [
    ["The China Shock: Learning from Labor-Market Adjustment to Large Changes in Trade","Autor, Dorn & Hanson",2016,"Annual Review of Economics","https://consensus.app/papers/details/w:259a8962-e8ba-40db-99b7-ac9349c7567b/","Chinas Aufstieg zum Exportweltmeister kostete in betroffenen US-Regionen dauerhaft Arbeitsplätze und Einkommen."],
    ["The Trade Origins of Economic Nationalism: Import Competition and Voting Behavior in Western Europe","Colantone & Stanig",2018,"American Journal of Political Science","https://consensus.app/papers/details/w:65b97586-9a66-4920-9c00-a994ade8d547/","In 15 westeuropäischen Ländern stärkte die Importkonkurrenz aus China nationalistische und rechtsradikale Parteien."],
    ["Zeitenwende: German Foreign Policy Change in the Wake of Russia's War Against Ukraine","Mello",2024,"Politics and Governance","https://consensus.app/papers/details/w:a037ffc4-2f70-4d3c-a8c6-ca6ead82e710/","Die nach dem russischen Angriff 2022 ausgerufene ‚Zeitenwende‘ ist ein echter Kurswechsel deutscher Sicherheitspolitik, bleibt aber umstritten und in der Umsetzung lückenhaft."],
    ["How the war in Ukraine has transformed the EU’s Common Foreign and Security Policy","Genini",2025,"Yearbook of European Law","https://consensus.app/papers/details/w:e098e49e-cf08-43d6-b93f-48e637ace528/","Der Ukrainekrieg zwang die EU zu neuen Strategien, Missionen und Rüstungsprogrammen, offenbarte aber Schwächen bei Entscheidungsstrukturen, Einsatzfähigkeit und Finanzen."],
    ["A systematic review of worldwide causal and correlational evidence on digital media and democracy","Lorenz-Spreen u. a.",2022,"Nature Human Behaviour","https://consensus.app/papers/details/w:f5e627f3-a238-4b91-ae85-86463186803b/","Auswertung von 496 Studien: Digitale Medien fördern Beteiligung und Information, gehen in etablierten Demokratien aber mit sinkendem Vertrauen, Populismus und Polarisierung einher."],
    ["A Postfunctionalist Theory of European Integration: From Permissive Consensus to Constraining Dissensus","Hooghe & Marks",2009,"British Journal of Political Science","https://doi.org/10.1017/s0007123408000409","Die europäische Integration hat sich vom stillschweigenden Konsens zu einem politisierten, identitätsgeprägten Konflikt gewandelt, der sie einschränkt."],
    ["Deciphering the Liquidity and Credit Crunch 2007–2008","Brunnermeier",2009,"The Journal of Economic Perspectives","https://doi.org/10.1257/jep.23.1.77","Relativ begrenzte Hypothekenverluste wurden durch Verstärkungsmechanismen der Finanzmärkte zur schwersten Krise seit 1929."],
    ["Why Does Globalization Fuel Populism? Economics, Culture, and the Rise of Right-Wing Populism","Rodrik",2021,"Annual Review of Economics","https://doi.org/10.1146/annurev-economics-070220-032416","Globalisierung befördert über wirtschaftliche und kulturelle Kanäle den Aufstieg des Rechtspopulismus."],
    ["The trajectory of the Anthropocene: The Great Acceleration","Steffen u. a.",2015,"The Anthropocene Review","https://doi.org/10.1177/2053019614564785","Die Große Beschleunigung seit 1950 ist der überzeugendste Beginn des Anthropozäns, mit anhaltend steigendem Druck auf das Erdsystem."],
    ["Social Implications of the Internet","DiMaggio u. a.",2001,"Annual Review of Sociology","https://doi.org/10.1146/annurev.soc.27.1.307","Die gesellschaftlichen Wirkungen der Digitalisierung ergeben sich weniger aus der Technik selbst als aus ihrer Einbettung in bestehende Strukturen und politische Entscheidungen."],
    ["In Defence of New Wars","Kaldor",2013,"Stability International Journal of Security and Development","https://doi.org/10.5334/sta.at","Das Konzept der „neuen Kriege“ bleibt trotz Kritik nützlich, weil es die Logik heutiger Konflikte als Verflechtung von Gewalt, Politik und Kriminalität erklärt."],
    ["Russia and ‘hybrid warfare’","Renz",2016,"Contemporary Politics","https://doi.org/10.1080/13569775.2016.1201316","„Hybride Kriegführung“ ist als Analysebegriff für Russland irreführend, weil er die konventionelle Modernisierung der russischen Streitkräfte verdeckt."],
    ["Bound to Fail: The Rise and Fall of the Liberal International Order","Mearsheimer",2019,"International Security","https://doi.org/10.1162/isec_a_00342","Eine liberale Weltordnung ist nur unter Unipolarität möglich; die neue multipolare Welt wird von realistischen Ordnungen und der Sicherheitskonkurrenz zwischen China und den USA geprägt."],
    ["The New Intergovernmentalism: E uropean Integration in the Post‐Maastricht Era","Bickerton u. a.",2014,"JCMS: Journal of Common Market Studies","https://doi.org/10.1111/jcms.12212","Seit Maastricht vertiefen die Mitgliedstaaten die Integration vor allem über zwischenstaatliche Koordination statt über neue supranationale Kompetenzen."],
    ["Europe's Crisis of Legitimacy: Governing by Rules and Ruling by Numbers in the Eurozone","Schmidt",2020,"OpenAlex","https://doi.org/10.1093/oso/9780198797050.001.0001","Die regelgebundene Krisenpolitik in der Eurozone untergrub die Legitimität der EU, weil sie weder wirksam noch demokratisch noch transparent war."],
    ["Global Income Distribution: From the Fall of the Berlin Wall to the Great Recession","Lakner & Milanovic",2015,"The World Bank Economic Review","https://doi.org/10.1093/wber/lhv039","Die Globalisierung nach 1989 begünstigte vor allem die aufstrebenden Mittelschichten Asiens und die globalen Spitzenverdiener, während die unteren Mittelschichten reicher Länder zurückfielen."],
    ["The China Syndrome: Local Labor Market Effects of Import Competition in the United States","Autor u. a.",2013,"American Economic Review","https://doi.org/10.1257/aer.103.6.2121","Der Aufstieg Chinas als Exportmacht verursachte in den USA regional konzentrierte, erhebliche Arbeitsmarktverluste und widerlegt die Annahme, Handelsgewinne kämen allen zugute."],
    ["The Digital Divide as a Complex and Dynamic Phenomenon","van Dijk & Hacker",2003,"The Information Society","https://doi.org/10.1080/01972240309487","Die digitale Spaltung verschiebt sich vom bloßen Zugang zu Geräten hin zu dauerhaften Unterschieden in Kompetenzen und Nutzung."]
  ]
};
EPOCHEN.forEach(function (x) { x.f = FORSCHUNG[x.id] || []; });
// FORSCHUNG-ENDE
if (typeof module !== "undefined") module.exports = EPOCHEN;
