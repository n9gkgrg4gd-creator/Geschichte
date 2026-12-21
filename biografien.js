// Biografische Geschichte. n = Name, d = Lebensdaten, ep = Epochen-id,
// l = Länder-ids, po = Politik-ids, r = Rolle, t = Lebensbild,
// s = Stationen [Jahr, Station], f = Forschung (wird ergänzt)
var BIOGRAFIEN = [
{ id: "ramses-ii", n: "Ramses II.", d: "ca. 1303–1213 v. Chr.", ep: "hochkulturen", l: ["aegypten"], po: ["frieden", "staatsformen"], r: "Pharao von Ägypten",
  t: "Ramses II. regierte rund 66 Jahre und gilt als einer der mächtigsten Pharaonen des Neuen Reiches. Er führte Kriege gegen die Hethiter und schloss mit ihnen später einen der ältesten überlieferten Friedensverträge. Seine Bauten wie Abu Simbel und das Ramesseum prägten das Bild des Pharaonentums.",
  s: [["ca. 1279 v. Chr.", "Thronbesteigung"], ["1274 v. Chr.", "Schlacht bei Kadesch gegen die Hethiter"], ["ca. 1259 v. Chr.", "Friedensvertrag mit dem Hethiterkönig Ḫattušili III."], ["ca. 1213 v. Chr.", "Tod; Bestattung im Tal der Könige"]] },
{ id: "perikles", n: "Perikles", d: "ca. 490–429 v. Chr.", ep: "antike", l: [], po: ["demokratie"], r: "Staatsmann Athens",
  t: "Perikles war über Jahrzehnte der einflussreichste Politiker Athens, das er Jahr für Jahr als Stratege mitführte. Unter ihm erreichte die attische Demokratie ihre Blüte, und auf der Akropolis entstand der Parthenon. Seine Strategie im Peloponnesischen Krieg blieb umstritten; er starb an der Seuche, die Athen 430/429 v. Chr. heimsuchte.",
  s: [["461 v. Chr.", "Aufstieg zur führenden Figur Athens"], ["447 v. Chr.", "Baubeginn des Parthenon"], ["431 v. Chr.", "Beginn des Peloponnesischen Krieges; Gefallenenrede"], ["429 v. Chr.", "Tod während der Seuche in Athen"]] },
{ id: "alexander", n: "Alexander der Große", d: "356–323 v. Chr.", ep: "antike", l: ["aegypten"], po: ["imperien"], r: "König von Makedonien",
  t: "Alexander, Schüler des Aristoteles, übernahm mit 20 Jahren die makedonische Krone. In nur elf Jahren eroberte er das Perserreich und zog bis an den Indus. Sein Reich zerfiel nach seinem frühen Tod, doch die von ihm eingeleitete Verbreitung griechischer Kultur prägte den Hellenismus.",
  s: [["336 v. Chr.", "König von Makedonien"], ["333 v. Chr.", "Sieg über Dareios III. bei Issos"], ["331 v. Chr.", "Gründung Alexandrias; Sieg bei Gaugamela"], ["326 v. Chr.", "Umkehr am Indus nach Meuterei des Heeres"], ["323 v. Chr.", "Tod in Babylon"]] },
{ id: "caesar", n: "Gaius Julius Caesar", d: "100–44 v. Chr.", ep: "antike", l: ["italien", "frankreich"], po: ["staatsformen"], r: "Feldherr und Diktator Roms",
  t: "Caesar stieg über Ämter und Bündnisse zur mächtigsten Figur der späten Römischen Republik auf. Er eroberte Gallien und beschrieb den Krieg selbst in seinen Commentarii. Im Bürgerkrieg siegte er über Pompeius und ließ sich zum Diktator auf Lebenszeit ernennen; Senatoren ermordeten ihn, um die Republik zu retten – vergeblich.",
  s: [["60 v. Chr.", "Erstes Triumvirat mit Pompeius und Crassus"], ["58–50 v. Chr.", "Eroberung Galliens"], ["49 v. Chr.", "Überschreitung des Rubikon; Bürgerkrieg"], ["44 v. Chr.", "Diktator auf Lebenszeit; Ermordung an den Iden des März"]] },
{ id: "augustus", n: "Augustus", d: "63 v. Chr. – 14 n. Chr.", ep: "antike", l: ["italien"], po: ["staatsformen", "imperien"], r: "Erster römischer Kaiser",
  t: "Als Großneffe und Adoptivsohn Caesars setzte sich Octavian in den Bürgerkriegen gegen Marcus Antonius und Kleopatra durch. Er wahrte die Fassade der Republik, schuf aber faktisch eine Monarchie, das Prinzipat. Seine lange Herrschaft eröffnete die Pax Romana.",
  s: [["44 v. Chr.", "Erbe Caesars"], ["31 v. Chr.", "Sieg bei Actium"], ["27 v. Chr.", "Ehrenname Augustus; Beginn des Prinzipats"], ["9 n. Chr.", "Niederlage des Varus in Germanien"], ["14 n. Chr.", "Tod in Nola"]] },
{ id: "konstantin", n: "Konstantin der Große", d: "ca. 280–337", ep: "antike", l: ["italien", "tuerkei"], po: ["religion-staat"], r: "Römischer Kaiser",
  t: "Konstantin setzte sich in Bürgerkriegen zum Alleinherrscher des Römischen Reiches durch. Er förderte das Christentum, berief das Konzil von Nicäa ein und gründete Konstantinopel als neue Hauptstadt. Damit stellte er Weichen für das christliche Europa und das Byzantinische Reich.",
  s: [["306", "In York zum Kaiser ausgerufen"], ["312", "Sieg an der Milvischen Brücke"], ["313", "Mailänder Vereinbarung"], ["325", "Konzil von Nicäa"], ["330", "Einweihung Konstantinopels"]] },
{ id: "mohammed", n: "Mohammed", d: "ca. 570–632", ep: "fruehmittelalter", l: [], po: ["religion-staat"], r: "Prophet und Begründer des Islam",
  t: "Mohammed, ein Kaufmann aus Mekka, verkündete nach islamischer Überlieferung ab etwa 610 die Offenbarungen, die später im Koran gesammelt wurden. Wegen Anfeindungen zog er 622 nach Medina, wo er eine Gemeinde mit religiöser und politischer Ordnung aufbaute. Bei seinem Tod war ein Großteil der Arabischen Halbinsel unter seiner Führung geeint.",
  s: [["ca. 570", "Geburt in Mekka"], ["ca. 610", "Beginn der Offenbarungen"], ["622", "Hidschra nach Medina"], ["630", "Einzug in Mekka"], ["632", "Tod in Medina"]] },
{ id: "karl-der-grosse", n: "Karl der Große", d: "747/748–814", ep: "fruehmittelalter", l: ["deutschland", "frankreich"], po: ["staatsformen", "religion-staat"], r: "König der Franken und Kaiser",
  t: "Karl vergrößerte das Frankenreich durch Kriege gegen Sachsen, Langobarden und Awaren zu einem Großreich in West- und Mitteleuropa. Im Jahr 800 krönte ihn der Papst in Rom zum Kaiser. Er förderte Kirche, Bildung und Schrift; diese Karolingische Renaissance bewahrte viele antike Texte.",
  s: [["768", "König der Franken"], ["772–804", "Sachsenkriege"], ["774", "Eroberung des Langobardenreiches"], ["800", "Kaiserkrönung in Rom"], ["814", "Tod in Aachen"]] },
{ id: "hildegard", n: "Hildegard von Bingen", d: "1098–1179", ep: "hochmittelalter", l: ["deutschland"], po: ["religion-staat"], r: "Äbtissin, Mystikerin und Gelehrte",
  t: "Hildegard gründete das Kloster Rupertsberg bei Bingen und schrieb theologische Visionsschriften, naturkundliche und medizinische Werke sowie geistliche Musik. Sie stand im Briefwechsel mit Päpsten und Kaisern und predigte öffentlich – für eine Frau ihrer Zeit außergewöhnlich. 2012 wurde sie zur Kirchenlehrerin erhoben.",
  s: [["1112", "Eintritt in die Frauenklause am Disibodenberg"], ["1141", "Beginn der Visionsschrift „Scivias“"], ["um 1150", "Gründung des Klosters Rupertsberg"], ["1179", "Tod auf dem Rupertsberg"]] },
{ id: "dschingis-khan", n: "Dschingis Khan", d: "ca. 1162–1227", ep: "hochmittelalter", l: ["china"], po: ["imperien"], r: "Gründer des Mongolischen Reiches",
  t: "Temüdschin einte nach jahrzehntelangen Kämpfen die mongolischen Stämme und wurde 1206 zum Dschingis Khan ausgerufen. Seine hoch mobilen Heere eroberten Nordchina und Zentralasien mit großer Härte. Unter seinen Nachfolgern wurde das Mongolische Reich zum größten zusammenhängenden Landreich der Geschichte.",
  s: [["1206", "Ausrufung zum Dschingis Khan"], ["1211–1215", "Feldzüge gegen das Jin-Reich in Nordchina"], ["1219–1221", "Zerstörung des Choresm-Reiches"], ["1227", "Tod während eines Feldzugs"]] },
{ id: "jeanne-darc", n: "Jeanne d’Arc", d: "ca. 1412–1431", ep: "spaetmittelalter", l: ["frankreich"], po: ["religion-staat"], r: "Heerführerin im Hundertjährigen Krieg",
  t: "Die Bauerntochter aus Domrémy berief sich auf göttliche Stimmen und überzeugte den Dauphin, ihr Truppen anzuvertrauen. Sie befreite 1429 Orléans und ermöglichte die Krönung Karls VII. in Reims. Von Burgundern gefangen und an England ausgeliefert, wurde sie als Ketzerin verbrannt; 1920 sprach die Kirche sie heilig.",
  s: [["1429", "Befreiung von Orléans; Krönung Karls VII."], ["1430", "Gefangennahme bei Compiègne"], ["1431", "Prozess und Hinrichtung in Rouen"], ["1456", "Aufhebung des Urteils"]] },
{ id: "gutenberg", n: "Johannes Gutenberg", d: "ca. 1400–1468", ep: "spaetmittelalter", l: ["deutschland"], po: [], r: "Erfinder des Buchdrucks mit beweglichen Lettern",
  t: "Der Mainzer Goldschmied entwickelte ein System aus gegossenen Metalllettern, Druckerpresse und Druckfarbe. Sein Hauptwerk ist die um 1454 vollendete 42-zeilige Bibel. Die Erfindung verbreitete sich rasch in ganz Europa und machte Wissen und Ideen – auch die der Reformation – massenhaft verfügbar.",
  s: [["um 1400", "Geburt in Mainz"], ["um 1440", "Experimente in Straßburg"], ["um 1452–1454", "Druck der Gutenberg-Bibel"], ["1455", "Rechtsstreit mit dem Geldgeber Fust"], ["1468", "Tod in Mainz"]] },
{ id: "kolumbus", n: "Christoph Kolumbus", d: "1451–1506", ep: "spaetmittelalter", l: ["spanien", "italien"], po: ["imperien"], r: "Seefahrer im Dienst Spaniens",
  t: "Der Genuese wollte Asien auf dem Westweg erreichen und gewann dafür die spanischen Könige. 1492 landete er auf den Bahamas und leitete damit die dauerhafte europäische Kolonisierung Amerikas ein. Als Gouverneur der neuen Kolonien wurde er wegen seiner grausamen Herrschaft abgesetzt.",
  s: [["1451", "Geburt in Genua"], ["1492", "Erste Fahrt; Landung in der Karibik"], ["1493–1504", "Drei weitere Fahrten"], ["1500", "Absetzung als Gouverneur"], ["1506", "Tod in Valladolid"]] },
{ id: "luther", n: "Martin Luther", d: "1483–1546", ep: "fruehe-neuzeit", l: ["deutschland"], po: ["religion-staat"], r: "Reformator",
  t: "Der Augustinermönch und Wittenberger Theologieprofessor kritisierte 1517 den Ablasshandel und lehrte, der Mensch werde allein durch Gottes Gnade im Glauben gerettet. Er verweigerte den Widerruf vor dem Reichstag in Worms und übersetzte auf der Wartburg das Neue Testament ins Deutsche. Seine Lehre spaltete die westliche Christenheit; zugleich hetzte er in späten Schriften gegen Juden.",
  s: [["1505", "Eintritt ins Kloster in Erfurt"], ["1517", "95 Thesen gegen den Ablass"], ["1521", "Reichstag zu Worms; Reichsacht"], ["1522", "Übersetzung des Neuen Testaments"], ["1546", "Tod in Eisleben"]] },
{ id: "elisabeth-i", n: "Elisabeth I.", d: "1533–1603", ep: "fruehe-neuzeit", l: ["grossbritannien"], po: ["religion-staat", "staatsformen"], r: "Königin von England",
  t: "Die Tochter Heinrichs VIII. festigte die anglikanische Kirche und regierte 45 Jahre, ohne zu heiraten. Unter ihr wehrte England 1588 die spanische Armada ab und wurde zur Seemacht. Ihre Epoche brachte Dichter wie Shakespeare hervor und gilt als „Goldenes Zeitalter“.",
  s: [["1558", "Thronbesteigung"], ["1559", "Kirchengesetze (Elizabethan Settlement)"], ["1587", "Hinrichtung Maria Stuarts"], ["1588", "Sieg über die Armada"], ["1603", "Tod; Ende der Tudor-Dynastie"]] },
{ id: "ludwig-xiv", n: "Ludwig XIV.", d: "1638–1715", ep: "fruehe-neuzeit", l: ["frankreich"], po: ["staatsformen", "religion-staat"], r: "König von Frankreich, der „Sonnenkönig“",
  t: "Ludwig regierte 72 Jahre und machte Frankreich zur führenden Macht Europas. Er zähmte den Adel am Hof von Versailles, baute Verwaltung und stehendes Heer aus und führte zahlreiche Kriege. Mit der Aufhebung des Edikts von Nantes vertrieb er Hunderttausende Hugenotten.",
  s: [["1643", "König mit vier Jahren"], ["1661", "Beginn der Selbstregierung"], ["1682", "Hof zieht nach Versailles"], ["1685", "Edikt von Fontainebleau"], ["1715", "Tod in Versailles"]] },
{ id: "friedrich-ii", n: "Friedrich II. von Preußen", d: "1712–1786", ep: "fruehe-neuzeit", l: ["deutschland", "polen", "oesterreich"], po: ["staatsformen"], r: "König von Preußen",
  t: "Friedrich verstand sich als „erster Diener des Staates“ und gilt als Vertreter des aufgeklärten Absolutismus. Er schaffte die Folter weitgehend ab, förderte religiöse Toleranz und stand in Kontakt mit Voltaire. Zugleich führte er Eroberungskriege um Schlesien und beteiligte sich an der Ersten Teilung Polens.",
  s: [["1740", "Thronbesteigung; Einmarsch in Schlesien"], ["1756–1763", "Siebenjähriger Krieg"], ["1772", "Erste Teilung Polens"], ["1786", "Tod in Potsdam"]] },
{ id: "katharina-ii", n: "Katharina die Große", d: "1729–1796", ep: "fruehe-neuzeit", l: ["russland", "polen"], po: ["staatsformen", "imperien"], r: "Kaiserin von Russland",
  t: "Die gebürtige Prinzessin von Anhalt-Zerbst gelangte durch einen Putsch gegen ihren Ehemann Peter III. auf den Zarenthron. Sie korrespondierte mit Aufklärern und förderte Bildung und Künste, verschärfte aber die Leibeigenschaft. Durch Kriege gegen das Osmanische Reich und die Teilungen Polens dehnte sie Russland stark aus.",
  s: [["1745", "Heirat mit dem russischen Thronfolger"], ["1762", "Staatsstreich; Kaiserin"], ["1773–1775", "Niederschlagung des Pugatschow-Aufstands"], ["1783", "Annexion der Krim"], ["1796", "Tod in Sankt Petersburg"]] },
{ id: "napoleon", n: "Napoleon Bonaparte", d: "1769–1821", ep: "revolutionen", l: ["frankreich", "deutschland", "russland", "spanien"], po: ["revolutionen", "staatsformen", "imperien"], r: "General und Kaiser der Franzosen",
  t: "Der Korse stieg in den Revolutionskriegen zum erfolgreichsten General Frankreichs auf und übernahm 1799 durch einen Staatsstreich die Macht. Als Kaiser schuf er mit dem Code civil ein modernes Zivilrecht und beherrschte zeitweise fast ganz Europa. Nach dem gescheiterten Russlandfeldzug und der Niederlage bei Waterloo starb er in der Verbannung auf St. Helena.",
  s: [["1799", "Staatsstreich; Erster Konsul"], ["1804", "Kaiserkrönung; Code civil"], ["1806", "Ende des Heiligen Römischen Reiches"], ["1812", "Scheitern in Russland"], ["1815", "Niederlage bei Waterloo; Verbannung"]] },
{ id: "bismarck", n: "Otto von Bismarck", d: "1815–1898", ep: "revolutionen", l: ["deutschland", "frankreich", "oesterreich"], po: ["staatsformen", "frieden", "ideologien"], r: "Preußischer Ministerpräsident und Reichskanzler",
  t: "Bismarck führte Preußen in drei Kriegen zur Gründung des Deutschen Kaiserreiches 1871. Als Reichskanzler sicherte er den Frieden durch ein kompliziertes Bündnissystem. Im Innern bekämpfte er Katholiken und Sozialdemokraten, schuf aber zugleich die erste staatliche Sozialversicherung.",
  s: [["1862", "Preußischer Ministerpräsident"], ["1864–1871", "Einigungskriege"], ["1871", "Reichskanzler"], ["1878", "Sozialistengesetz"], ["1883–1889", "Sozialversicherungsgesetze"], ["1890", "Entlassung durch Wilhelm II."]] },
{ id: "marx", n: "Karl Marx", d: "1818–1883", ep: "revolutionen", l: ["deutschland", "grossbritannien"], po: ["ideologien", "revolutionen"], r: "Philosoph, Ökonom und Revolutionär",
  t: "Der in Trier geborene Marx analysierte den Kapitalismus als Klassengesellschaft, die an ihren Widersprüchen zugrunde gehen werde. Mit Friedrich Engels verfasste er das Kommunistische Manifest; sein Hauptwerk ist „Das Kapital“. Seine Lehre wurde zur Grundlage sozialistischer Parteien und später kommunistischer Staaten.",
  s: [["1818", "Geburt in Trier"], ["1848", "Kommunistisches Manifest"], ["1849", "Exil in London"], ["1867", "Erster Band des „Kapitals“"], ["1883", "Tod in London"]] },
{ id: "lincoln", n: "Abraham Lincoln", d: "1809–1865", ep: "revolutionen", l: ["usa"], po: ["demokratie", "verfassung"], r: "16. Präsident der USA",
  t: "Der Anwalt aus einfachen Verhältnissen wurde 1860 als Gegner der Ausbreitung der Sklaverei zum Präsidenten gewählt. Er führte die Union durch den Bürgerkrieg und verkündete 1863 die Befreiung der Sklaven in den aufständischen Staaten. Kurz nach dem Sieg wurde er ermordet.",
  s: [["1860", "Wahl zum Präsidenten"], ["1861", "Beginn des Bürgerkriegs"], ["1863", "Emanzipationsproklamation; Gettysburg-Rede"], ["1865", "Ermordung in Washington"]] },
{ id: "gandhi", n: "Mahatma Gandhi", d: "1869–1948", ep: "weltkriege", l: ["indien", "grossbritannien"], po: ["imperien", "revolutionen"], r: "Anführer der indischen Unabhängigkeitsbewegung",
  t: "Gandhi entwickelte als Anwalt in Südafrika die Methode des gewaltlosen Widerstands (Satyagraha). Zurück in Indien führte er den Kongress in Massenkampagnen gegen die britische Herrschaft und setzte sich gegen die Diskriminierung der „Unberührbaren“ ein. Kurz nach der Unabhängigkeit wurde er von einem hindunationalistischen Attentäter ermordet.",
  s: [["1893–1914", "Bürgerrechtsarbeit in Südafrika"], ["1920", "Kampagne der Nichtzusammenarbeit"], ["1930", "Salzmarsch"], ["1942", "„Quit India“-Bewegung"], ["1948", "Ermordung in Neu-Delhi"]] },
{ id: "lenin", n: "Wladimir Lenin", d: "1870–1924", ep: "weltkriege", l: ["russland"], po: ["revolutionen", "ideologien"], r: "Revolutionär und Gründer der Sowjetunion",
  t: "Lenin formte die Bolschewiki zu einer straff geführten Kaderpartei. Im Oktober 1917 übernahm sie in Petrograd die Macht und gewann den anschließenden Bürgerkrieg mit Terror gegen Gegner. Lenin errichtete den sowjetischen Einparteienstaat, dessen Führung nach seinem Tod Stalin übernahm.",
  s: [["1903", "Spaltung der russischen Sozialdemokratie; Führer der Bolschewiki"], ["1917", "Rückkehr aus dem Exil; Oktoberrevolution"], ["1918–1921", "Bürgerkrieg und „Roter Terror“"], ["1922", "Gründung der Sowjetunion"], ["1924", "Tod bei Moskau"]] },
{ id: "hitler", n: "Adolf Hitler", d: "1889–1945", ep: "weltkriege", l: ["deutschland", "oesterreich", "polen"], po: ["ideologien", "frieden"], r: "Diktator des nationalsozialistischen Deutschland",
  t: "Der gebürtige Österreicher stieg in der Krise der Weimarer Republik an die Spitze der NSDAP auf und wurde 1933 Reichskanzler. Er errichtete eine Diktatur, entfesselte den Zweiten Weltkrieg und trug die Hauptverantwortung für den Holocaust an rund sechs Millionen Juden sowie für weitere Massenverbrechen. Angesichts der Niederlage nahm er sich 1945 das Leben.",
  s: [["1923", "Gescheiterter Putsch in München"], ["1933", "Reichskanzler; Ermächtigungsgesetz"], ["1938", "„Anschluss“ Österreichs"], ["1939", "Überfall auf Polen"], ["1945", "Suizid in Berlin"]] },
{ id: "churchill", n: "Winston Churchill", d: "1874–1965", ep: "weltkriege", l: ["grossbritannien"], po: ["frieden", "demokratie"], r: "Britischer Premierminister",
  t: "Churchill war Offizier, Journalist und über Jahrzehnte Minister, ehe er 1940 Premierminister wurde. Er lehnte jede Verständigung mit Hitler ab und führte Großbritannien mit den USA und der Sowjetunion zum Sieg. 1946 prägte er das Bild vom „Eisernen Vorhang“; 1953 erhielt er den Literaturnobelpreis.",
  s: [["1911", "Erster Lord der Admiralität"], ["1940", "Premierminister"], ["1945", "Konferenz von Jalta; Wahlniederlage"], ["1946", "Rede vom „Eisernen Vorhang“"], ["1951–1955", "Erneut Premierminister"]] },
{ id: "adenauer", n: "Konrad Adenauer", d: "1876–1967", ep: "kalter-krieg", l: ["deutschland", "frankreich"], po: ["demokratie", "frieden"], r: "Erster Bundeskanzler",
  t: "Der frühere Kölner Oberbürgermeister wurde 1933 von den Nationalsozialisten abgesetzt. Als Bundeskanzler von 1949 bis 1963 band er die Bundesrepublik fest an den Westen, betrieb die Aussöhnung mit Frankreich und den Beitritt zur NATO. 1955 erreichte er in Moskau die Rückkehr der letzten Kriegsgefangenen.",
  s: [["1917–1933", "Oberbürgermeister von Köln"], ["1949", "Bundeskanzler"], ["1955", "NATO-Beitritt; Moskaureise"], ["1963", "Élysée-Vertrag; Rücktritt"]] },
{ id: "mandela", n: "Nelson Mandela", d: "1918–2013", ep: "gegenwart", l: [], po: ["demokratie", "verfassung"], r: "Kämpfer gegen die Apartheid, Präsident Südafrikas",
  t: "Mandela kämpfte im African National Congress gegen die Apartheid, zunächst gewaltfrei, später im bewaffneten Untergrund. Nach 27 Jahren Haft verhandelte er das Ende der Rassentrennung. Als erster schwarzer Präsident Südafrikas setzte er auf Versöhnung; 1993 erhielt er den Friedensnobelpreis.",
  s: [["1944", "Mitbegründer der ANC-Jugendliga"], ["1964", "Verurteilung zu lebenslanger Haft"], ["1990", "Freilassung"], ["1993", "Friedensnobelpreis mit de Klerk"], ["1994–1999", "Präsident Südafrikas"]] },
{ id: "gorbatschow", n: "Michail Gorbatschow", d: "1931–2022", ep: "kalter-krieg", l: ["russland", "deutschland"], po: ["revolutionen", "frieden"], r: "Letzter Staatschef der Sowjetunion",
  t: "Als Generalsekretär der KPdSU leitete Gorbatschow ab 1985 mit Glasnost und Perestroika Reformen ein. Er schloss Abrüstungsverträge mit den USA und ließ den Umbruch in Ostmitteleuropa 1989 ohne Gewalt geschehen. Die Auflösung der Sowjetunion 1991 konnte er nicht verhindern; 1990 erhielt er den Friedensnobelpreis.",
  s: [["1985", "Generalsekretär der KPdSU"], ["1987", "INF-Vertrag über Mittelstreckenraketen"], ["1990", "Zustimmung zur deutschen Einheit; Friedensnobelpreis"], ["1991", "Augustputsch; Rücktritt im Dezember"]] },
{ id: "merkel", n: "Angela Merkel", d: "geb. 1954", ep: "gegenwart", l: ["deutschland"], po: ["demokratie"], r: "Bundeskanzlerin",
  t: "Die in der DDR aufgewachsene Physikerin kam 1990 in die Politik und wurde 2005 erste Bundeskanzlerin. In 16 Amtsjahren prägte sie den Umgang Deutschlands und der EU mit Finanzkrise, Eurokrise, Fluchtbewegung 2015 und Corona-Pandemie.",
  s: [["1990", "Eintritt in die CDU; Bundestagsabgeordnete"], ["2000", "CDU-Vorsitzende"], ["2005", "Bundeskanzlerin"], ["2015", "Offene Grenzen für Geflüchtete"], ["2021", "Ende der Kanzlerschaft"]] }
];
// FORSCHUNG-BEGINN – wird von ergaenze-literatur.js geschrieben
// [Titel, Autor(en), Jahr, Zeitschrift/Verlag, Link, Kernaussage auf Deutsch]
var FORSCHUNG_BIOGRAFIEN = {
  "ramses-ii": [
    ["Ramesses II, Egypt's Ultimate Pharaoh","Brand",2023,"Lockwood Press","https://consensus.app/papers/details/w:44db9644-e93b-43f8-8c12-97f2da792a6b/","Neue Gesamtdarstellung auf Basis aktueller Forschung: Monumente, Diplomatie mit Hethitern, Babylon und Assyrien sowie der erste überlieferte Friedensvertrag."],
    ["Ramesses the Great","Wilkinson",2023,"Yale University Press","https://consensus.app/papers/details/w:2e529cd7-f5be-4ad5-93a7-666f96a02124/","Biografie des Pharaos (1279–1213 v. Chr.) als Bauherr, Selbstdarsteller und Diplomat auf dem Höhepunkt des Neuen Reiches."],
    ["The Great Dedicatory Inscription of Ramesses II: A Solar-Osirian Tractate at Abydos","Spalinger",2009,"BRILL","https://doi.org/10.1163/ej.9789004170308.i-126","Die Widmungsinschrift von Abydos verknüpft ein politisches Ereignis zu Beginn der Herrschaft Ramses’ II. mit der Entwicklung der solar-osirianischen Theologie."],
    ["The 'Eternal Treaty' from the Hittite perspective","Bryce",2006,"OpenAlex","https://openalex.org/W18341110","Der ägyptisch-hethitische Vertrag entsprang auf hethitischer Seite wesentlich persönlichen Legitimationsinteressen Hattusilis III., nicht echter Freundschaft."],
    ["Contrasting representations and the Egypto-Hittite treaty","Jackson",2017,"Routledge","https://doi.org/10.4324/9781315206448-4","Die kleinen Abweichungen zwischen ägyptischer und hethitischer Vertragsfassung verraten die unterschiedliche ideologische Rahmung königlicher Geschichtsschreibung."],
    ["The Foundation of Pi-Ramesse: Strengthening the Rule of the 19 th Dynasty and Displaying Egypt to the Outside World","Franzmeier",2024,"The Journal of Egyptian Archaeology","https://doi.org/10.1177/03075133241297651","Die Gründung von Pi-Ramesse diente der gezielten Herrschaftsstabilisierung der 19. Dynastie und der Machtdemonstration nach außen."],
    ["Revealing the face of Ramesses II through computed tomography, digital 3D facial reconstruction and computer-generated Imagery","Wilkinson u. a.",2023,"Journal of Archaeological Science","https://doi.org/10.1016/j.jas.2023.105884","Computertomographie und digitale Gesichtsrekonstruktion machen das Aussehen Ramses’ II. in zwei Lebensaltern wissenschaftlich nachvollziehbar sichtbar."],
    ["Did Ramesses II really have ankylosing spondylitis? A reappraisal.","Chhem u. a.",2004,"PubMed","https://openalex.org/W185756079","Ramses II. litt nach radiologischer Neubewertung wohl nicht an Morbus Bechterew, sondern an DISH, was eine CT-Untersuchung bestätigen sollte."],
    ["Diverging Accounts within the Kadesh Inscriptions of Ramesses II","Berman",2017,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780190658809.003.0002","Die widersprüchlichen Kadesch-Berichte Ramses’ II. sind nicht nach modernen Maßstäben historischer Zuverlässigkeit, sondern nach vormodernen Konventionen des Geschichtserzählens zu lesen."]
  ],
  "perikles": [
    ["Pericles of Athens","Azoulay",2014,"Princeton University Press","https://consensus.app/papers/details/w:68489776-0811-49a7-834a-9c278df467a1/","Kritische Biografie, die Perikles' Verhältnis zur Demokratie, seine Familie, Kunstförderung und antike wie moderne Rezeption ausgewogen neu bewertet."],
    ["Pericles: A Biography in Context","Martin",2016,"Cambridge University Press","https://consensus.app/papers/details/w:374ea83b-47d4-47bd-ba02-e41ddbfb27db/","Betont Familiengeschichte, Flüchtlingserfahrung und Bildung des Perikles; seine Rationalität konnte Athen nicht vor der Katastrophe des Krieges bewahren."]
  ],
  "alexander": [
    ["The Conquests of Alexander the Great","Heckel",2008,"Cambridge University Press","https://www.cambridge.org/core/product/F7B1E54A69F7DC1FF01AF9A17D72407B","Revisionistischer Überblick über Alexanders Eroberungen, von Aufstieg bis Niedergang eines der erfolgreichsten Feldherren der Geschichte."]
  ],
  "caesar": [
    ["Caesar: Life of a Colossus","Goldsworthy",2006,"Yale University Press","https://search.worldcat.org/oclc/71251297","Chronologische Biografie von Caesars Rom bis zu den Folgen seiner Ermordung, besonders stark in der militärischen Analyse."]
  ],
  "augustus": [
    ["Augustus: Introduction to the Life of an Emperor","Galinsky",2012,"Cambridge University Press","https://doi.org/10.1017/CBO9781139045575","Knappe Biografie von der Kindheit bis zur Vergöttlichung, die politische und militärische Entwicklung des ersten Kaisers verständlich darstellt."]
  ],
  "konstantin": [
    ["Constantine the Emperor","Potter",2013,"Oxford University Press","https://search.worldcat.org/oclc/780288988","Biografie, die sich mit einseitigen und verzerrten antiken Berichten über Konstantins Leben kritisch auseinandersetzt."]
  ],
  "mohammed": [
    ["Muhammad and the Believers: At the Origins of Islam","Donner",2010,"Belknap Press of Harvard University Press","https://search.worldcat.org/oclc/456169900","Deutet die frühe Bewegung um Mohammed als monotheistische Gemeinschaft der 'Gläubigen', die anfangs auch Juden und Christen einschloss."]
  ],
  "karl-der-grosse": [
    ["Karl der Große: Gewalt und Glaube. Eine Biographie","Fried",2013,"C.H. Beck","https://www.perlentaucher.de/buch/johannes-fried/karl-der-grosse.html","Umfassende Biografie, die Spezialforschung zur Karolingerzeit einem breiten Publikum zugänglich macht und Gewalt und Glauben als Leitmotive betont."]
  ],
  "hildegard": [
    ["Hildegard of Bingen, 1098–1179: A Visionary Life","Flanagan",1989,"Routledge","https://www.routledge.com/products/9780203007297","Folgt Hildegards Leben vom Eintritt in die Klause bis zum Tod und behandelt ihr Werk in Theologie, Medizin und Musik."]
  ],
  "dschingis-khan": [
    ["Genghis Khan: His Life and Legacy","Ratchnevsky",1991,"Blackwell","https://search.worldcat.org/search?q=Ratchnevsky+Genghis+Khan+His+Life+and+Legacy","Standardstudie zu Leben und Erbe des Reichsgründers: Kurultai 1206, Feldzüge gegen China und Choresm, Tod und Nachwirkung."]
  ],
  "jeanne-darc": [
    ["The Virgin Warrior: The Life and Death of Joan of Arc","Taylor",2009,"Yale University Press","https://search.worldcat.org/oclc/794005335","Biografie Jeannes im Rahmen des Hundertjährigen Krieges, die sie als planvoll handelnde 'Pucelle' statt als naives Bauernmädchen zeigt."],
    ["Iconology and Ideology: Images of Joan of Arc in the Idiom of the Action Francaise, 1908-1931","Hanna",1985,"French Historical Studies","https://doi.org/10.2307/286583","Die monarchistische Action française machte Jeanne d'Arc zwischen 1908 und 1931 zu einem ikonologischen Kampfsymbol gegen die republikanische Bildsprache."],
    ["'Reinventing Jeanne': The Iconology of Joan of Arc in Vichy Schoolbooks, 1940-44","Jennings",1994,"Journal of Contemporary History","https://doi.org/10.1177/002200949402900406","Vichy-Schulbücher deuteten Jeanne d'Arc zu einer Verkörperung von Sexismus, Anglophobie und Katholizismus um, wobei die Geschlechterrolle zentral war."],
    ["For Fear of the Fire: Joan of Arc and the Limits of Subjectivity","Meltzer",2001,"University of Chicago Press","https://doi.org/10.7208/chicago/9780226519845.001.0001","Jeanne d'Arc dient als Modell, an dem sich die Grenzen und Risiken moderner Subjektivität aufzeigen lassen."],
    ["Joan of Arc: A History","Castor",2014,"OpenAlex","https://openalex.org/W2156892417","Jeanne d'Arc muss als handelnde Person in der offenen, bürgerkriegsähnlichen Lage ihrer Zeit und nicht als vorbestimmte Ikone verstanden werden."],
    ["Gender Transgression as Heresy: The Trial of Joan of Arc","Grigat & Carrier",2008,"Crossing boundaries","https://doi.org/10.21971/p7bc7v","Jeanne d'Arc war im Verständnis ihrer Richter tatsächlich eine Ketzerin, weil sie traditionelle Geschlechterrollen überschritt."],
    ["Joan of Arc and Christine de Pizan’s Ditié","Green",2021,"OpenAlex","https://doi.org/10.5040/9781666995862","Jeannes Auftreten war möglicherweise Ergebnis einer von prophetischen Erwartungen getragenen Vorbereitung, an der Christine de Pizans Umfeld beteiligt gewesen sein könnte."],
    ["Joan of Arc: The Warrior Saint","Richey",2003,"Praeger","https://doi.org/10.5040/9798400674440","Jeanne d'Arc war nicht nur Symbolfigur, sondern eine wirkliche militärische Führerin mit intuitivem Gespür für den Krieg."],
    ["Joan of Arc as Propaganda Motif from the Dreyfus Affair to the Second World War","Kilgore-Caradec",2008,"Revue LISA / LISA e-journal","https://doi.org/10.4000/lisa.519","Verschiedene politische und religiöse Gruppen beanspruchten Jeanne d'Arc zwischen Dreyfus-Affäre und Zweitem Weltkrieg jeweils als ihre eigene Symbolfigur."],
    ["Joan of Arc","Foote-Smith & Bayne",1991,"Epilepsia","https://doi.org/10.1111/j.1528-1157.1991.tb05537.x","Jeannes Visionen und Überzeugungen könnten teilweise auf ekstatische epileptische Auren zurückgehen."]
  ],
  "gutenberg": [
    ["Gutenberg and the Impact of Printing","Füssel",2005,"Ashgate","https://www.routledge.com/Gutenberg-and-the-Impact-of-Printing/Fussel/p/book/9780754635376","Untersucht Gutenbergs Werk und die Wirkung des Buchdrucks auf das geistige Leben Europas im 15. und 16. Jahrhundert."],
    ["The Printing Press as an Agent of Change","Eisenstein",1980,"Cambridge University Press","https://doi.org/10.1017/cbo9781107049963","Der Übergang von der Handschrift zum Druck war ein eigenständiger Motor der großen kulturellen Umbrüche der Frühen Neuzeit."],
    ["Information Technology and Economic Change: The Impact of The Printing Press","Dittmar",2011,"The Quarterly Journal of Economics","https://doi.org/10.1093/qje/qjr035","Der Buchdruck hatte messbar positive Effekte auf das Wachstum der Städte, in denen er früh eingeführt wurde."],
    ["Gutenberg's Europe: The Book and the Invention of Western Modernity","Barbier",2016,"OpenAlex","https://openalex.org/W3108326709","Gutenbergs Buchdruck war der Höhepunkt eines längeren Wandels der Schriftkultur und begründete die erste Medienrevolution der westlichen Moderne."],
    ["The Gutenberg Revolutions","Hellinga",2019,"Wiley","https://doi.org/10.1002/9781119018193.ch25","Die rasche Ausbreitung des Buchdrucks in Europa wurde vor allem von den Zwängen und Chancen des Buchhandels angetrieben."],
    ["The Gutenberg Bibles: Analysis of the Illuminations and Inks Using Raman Spectroscopy","Chaplin u. a.",2005,"Analytical Chemistry","https://doi.org/10.1021/ac050346y","Naturwissenschaftliche Analysen zeigen, dass die Ausmalung der Gutenberg-Bibeln trotz stilistischer Unterschiede auf ähnlichen Pigmentpaletten beruhte."],
    ["\"Four Pieces in a Press\": Gutenberg's Activities in Strasbourg","Clark",1979,"The Library Quarterly","https://doi.org/10.1086/630168","Gutenbergs Straßburger Unternehmung betraf wahrscheinlich das Gießen von Punzen, eine Vorstufe seines späteren Letterngusses."],
    ["Ad Fontes: A New Look at the Watermarks on Paper Copies of the Gutenberg Bible","McCarthy",2016,"The Library","https://doi.org/10.1093/library/17.2.115","Das Papier der Gutenberg-Bibel stammt wahrscheinlich nicht aus dem Piemont, sondern aus anderen Teilen Savoyens oder aus Basel."],
    ["Lebenswelten Johannes Gutenbergs","Matheus",2022,"Franz Steiner Verlag","https://doi.org/10.25162/9783515134224","Gutenbergs Leben lässt sich vor allem über die städtischen Lebenswelten von Mainz, Straßburg und Frankfurt erschließen."],
    ["The Gutenberg Bible","Davies",1997,"OpenAlex","https://openalex.org/W1589776738","Die Gutenberg-Bibel verband neue Drucktechnik mit handschriftlicher Buchkunst und prägte die frühe Ausbreitung des Buchdrucks."]
  ],
  "kolumbus": [
    ["The Worlds of Christopher Columbus","Phillips/Phillips",1992,"Cambridge University Press","https://libcat.lafayette.edu/Record/in00000217864","Stellt Kolumbus in die Zusammenhänge des 14. und 15. Jahrhunderts und zeigt ihn als Akteur seiner sozialen und politischen Welt."],
    ["The Columbian Exchange: A History of Disease, Food, and Ideas","Nunn & Qian",2010,"The Journal of Economic Perspectives","https://doi.org/10.1257/jep.24.2.163","Die durch Kolumbus' Reise ausgelöste Austauschbewegung zwischen den Hemisphären hatte tiefgreifende langfristige Folgen gerade auch für die Alte Welt."],
    ["Elite Revisionists and Popular Beliefs: Christopher Columbus, Hero or Villain?","Schuman u. a.",2005,"Public Opinion Quarterly","https://doi.org/10.1093/poq/nfi001","Trotz revisionistischer Elitenkritik hält sich Kolumbus' positives Ansehen in der breiten Öffentlichkeit erstaunlich hartnäckig."],
    ["The Tropics of Empire: Why Columbus Sailed South to the Indies","Wey-Gómez",2008,"Virtual Defense Library (Ministerio de Defensa)","https://openalex.org/W617466329","Kolumbus' Unternehmen beruhte auf einem geographisch-wissenschaftlichen Denken über die Tropen, das Kolonialismus und Sklaverei legitimierte."],
    ["Abreast of Columbus: Gender and Discovery","Zamora",1990,"Cultural Critique","https://doi.org/10.2307/1354142","Die Entdeckungsdiskurse um Kolumbus lassen sich als von Geschlechterbildern geprägte Aneignungsdiskurse lesen, die bereits in den Gründungsdokumenten des Unternehmens angelegt sind."],
    ["The Legacy of Christopher Columbus in the Americas: New Nations and a Transatlantic Discourse of Empire","Bartosik-Vélez",2014,"Vanderbilt University Press","https://doi.org/10.2307/j.ctv16756ss","Die Nationalisten der Neuen Welt machten Kolumbus zum Nationalsymbol, um sich auf altweltliche Vorstellungen von Imperium zu berufen."],
    ["The Imaginative Landscape of Christopher Columbus","Flint",2017,"Princeton University Press","https://doi.org/10.1515/9781400887170","Kolumbus' Entdeckungsfahrten waren tief von mittelalterlichen Bildwelten und religiösen Antrieben geprägt."],
    ["Scurvy-related Morbidity and Death among Christopher Columbus' Crew at La Isabela, the First European Town in the New World (1494–1498): An Assessment of the Skeletal and Historical Information","Tiesler u. a.",2014,"International Journal of Osteoarchaeology","https://doi.org/10.1002/oa.2406","Die Siedler von La Isabela waren bereits durch Skorbut und Mangelernährung geschwächt, was die hohe Sterblichkeit der Kolumbus-Expedition mit erklärt."],
    ["Literary Nationalism and Ambivalence in Washington Irving's The Life and Voyages of Christopher Columbus","Hazlett",1983,"American Literature","https://doi.org/10.2307/2925974","Washington Irvings Kolumbus-Biographie ist Ausdruck des ambivalenten literarischen Nationalismus im jungen Amerika."],
    ["Examining Historical (Mis)Representations of Christopher Columbus within Children’s Literature","Bickford",2013,"Social Studies Research and Practice","https://doi.org/10.1108/ssrp-02-2013-b0001","Kinderbücher über Kolumbus sind zwar ansprechend, vermitteln aber ein von der Fachforschung deutlich abweichendes, verzerrtes Geschichtsbild."]
  ],
  "luther": [
    ["Martin Luther: Rebell in einer Zeit des Umbruchs","Schilling",2012,"C.H. Beck","https://search.ub.tum.de/vufind/Record/DE-604.BV041274215","Biografie, die Luther nicht als einsamen Helden, sondern als Akteur in den Umbrüchen seiner Epoche verortet."],
    ["Martin Luther: Renegade and Prophet","Roper",2016,"The Bodley Head","https://findit.library.nd.edu/Record/004442005","Historische Biografie, die vor allem Luthers Innenleben und Beweggründe zu erklären sucht."]
  ],
  "elisabeth-i": [
    ["Elizabeth I","MacCaffrey",1993,"Edward Arnold","https://search.worldcat.org/search?q=MacCaffrey+Elizabeth+I+1993","Biografie mit Fokus auf Elisabeths Laufbahn als praktische Politikerin, unter Einbezug ihrer persönlichen Erfahrungen und ihres Temperaments."]
  ],
  "ludwig-xiv": [
    ["The Fabrication of Louis XIV","Burke",1992,"Yale University Press","https://openlibrary.org/books/OL22578865M","Analysiert die gezielte Herstellung des Herrscherbildes Ludwigs XIV. durch Gemälde, Medaillen, Theater und Feste."]
  ],
  "friedrich-ii": [
    ["Frederick the Great: King of Prussia","Blanning",2015,"Allen Lane","https://www.penguin.co.uk/books/56729/frederick-the-great/9780241216996/","Biografie des Königs (reg. 1740–1786), der Preußen zu einer europäischen Großmacht machte."]
  ],
  "katharina-ii": [
    ["Russia in the Age of Catherine the Great","de Madariaga",1981,"Yale University Press","https://catalogue.bnf.fr/ark:/12148/cb34798263c","Erste umfassende Geschichte der Regierung Katharinas seit 1883; ihre Größe liege im neuen Verhältnis von Herrscherin und Untertanen."]
  ],
  "napoleon": [
    ["Napoleon: A Political Life","Englund",2004,"Scribner","https://libcat.canterbury.ac.nz/Record/886605","Behandelt Napoleon vorrangig als politische Figur, geprägt von der Französischen Revolution, statt als Feldherrn oder Privatmann."]
  ],
  "bismarck": [
    ["Bismarck: A Life","Steinberg",2011,"Oxford University Press","https://search.worldcat.org/oclc/663438587","Zeichnet ein dichtes Bild von Bismarcks Persönlichkeit als Individuum und als Staatsmann."]
  ],
  "marx": [
    ["Karl Marx: A Nineteenth-Century Life","Sperber",2013,"Liveright","https://libcat.library.tamu.edu/Record/in00003457877","Wissenschaftliche Biografie, die Marx konsequent in seinem eigenen 19. Jahrhundert verortet statt in unserer Gegenwart."]
  ],
  "lincoln": [
    ["The Fiery Trial: Abraham Lincoln and American Slavery","Foner",2010,"W. W. Norton","https://search.worldcat.org/oclc/601096674","Zeigt, wie sich Lincolns Haltung zu Sklaverei und Rasse im Laufe seines Lebens wandelte; Pulitzer-Preis 2011."]
  ],
  "gandhi": [
    ["Gandhi: Prisoner of Hope","Brown",1989,"Yale University Press","https://vufind.lboro.ac.uk/Record/155747","Biografie Gandhis, die seine Ausbildung in Recht und hinduistischer Theologie sowie seine Politik der Gewaltlosigkeit untersucht."]
  ],
  "lenin": [
    ["Lenin: A Biography","Service",2000,"Macmillan","https://ci.nii.ac.jp/ncid/BA48978012","Lenin-Biografie, die sich auf erst kurz zuvor zugänglich gewordene Quellen stützt."]
  ],
  "hitler": [
    ["Hitler 1889–1936: Hubris","Kershaw",1998,"Allen Lane","https://openlibrary.org/books/OL7798276M","Erster Band der Standardbiografie bis 1936; erklärt Hitlers Macht mit Max Webers Konzept charismatischer Herrschaft."],
    ["Hitler. Biographie","Longerich",2015,"Siedler","https://www.perlentaucher.de/buch/peter-longerich/hitler.html","Zeigt Hitler als Diktator, der persönlich und aktiver als bisher angenommen in viele Politikfelder eingriff."]
  ],
  "churchill": [
    ["Churchill: The Unexpected Hero","Addison",2005,"Oxford University Press","https://ci.nii.ac.jp/ncid/BA70994910","Untersucht Leben und Laufbahn Churchills sowie den anhaltenden Streit um seinen Ruf."]
  ],
  "adenauer": [
    ["Adenauer. Der Aufstieg: 1876–1952","Schwarz",1986,"Deutsche Verlags-Anstalt","https://www.deutsche-digitale-bibliothek.de/item/SZZNQO3WS6PAB45PE563QEPTNFMFFEO2","Erster Band der zweibändigen Standardbiografie über Adenauers Weg vom Kaiserreich bis zur frühen Bundesrepublik."]
  ],
  "mandela": [
    ["Mandela: A Critical Life","Lodge",2006,"Oxford University Press","https://search.worldcat.org/oclc/99996633","Psycho-politische Biografie, die Mandelas bewusst geformte öffentliche Persona und messianische Führungsrolle analysiert."]
  ],
  "gorbatschow": [
    ["Gorbachev: His Life and Times","Taubman",2017,"W. W. Norton","https://libcat.library.tamu.edu/Record/in00003963724","Auf Archiven, Memoiren und Interviews mit Gorbatschow beruhende Biografie, die seine Anständigkeit als Schlüssel zu seinem Handeln sieht."]
  ],
  "merkel": [
    ["Becoming Madam Chancellor: Angela Merkel and the Berlin Republic","Mushaben",2017,"Cambridge University Press","https://www.cambridge.org/core/books/becoming-madam-chancellor/B28725B9833AA0B5572A674C036E7E2C","Erste englischsprachige wissenschaftliche Studie zu Merkels Laufbahn, Führungsstil und Politik in sechs Feldern, u. a. Flüchtlinge und Energiewende."]
  ]
};
BIOGRAFIEN.forEach(function (x) { x.f = FORSCHUNG_BIOGRAFIEN[x.id] || []; });
// FORSCHUNG-ENDE
if (typeof module !== "undefined") module.exports = BIOGRAFIEN;
