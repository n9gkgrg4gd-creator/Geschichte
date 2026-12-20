// Ländergeschichte. Jedes Land: n = Name, r = Region, ov = Überblick,
// e = Stationen [Datum, Text, Epochen-id], p = Biografie-ids, f = Forschung (wird ergänzt)
var LAENDER = [
{
  id: "deutschland", n: "Deutschland", r: "Europa",
  ov: "Ein deutscher Nationalstaat entstand erst 1871. Davor prägten das Heilige Römische Reich und eine Vielzahl von Territorien die Geschichte. Das 20. Jahrhundert brachte zwei Weltkriege, die NS-Diktatur und den Holocaust, die Teilung und 1990 die Wiedervereinigung.",
  e: [
    ["9 n. Chr.", "Varusschlacht: Germanen schlagen drei römische Legionen; Rom gibt die Eroberung Germaniens auf.", "antike"],
    ["843", "Vertrag von Verdun: Das Ostfrankenreich, Keimzelle des späteren Reiches, entsteht.", "fruehmittelalter"],
    ["962", "Kaiserkrönung Ottos I. in Rom: Beginn der Verbindung von deutschem Königtum und Kaisertum.", "fruehmittelalter"],
    ["1356", "Goldene Bulle: Sieben Kurfürsten wählen künftig den König.", "spaetmittelalter"],
    ["1517", "Luthers Thesen leiten die Reformation ein; das Reich spaltet sich konfessionell.", "fruehe-neuzeit"],
    ["1618–1648", "Dreißigjähriger Krieg verwüstet weite Teile des Reiches; der Westfälische Friede stärkt die Territorien.", "fruehe-neuzeit"],
    ["1806", "Ende des Heiligen Römischen Reiches unter dem Druck Napoleons.", "revolutionen"],
    ["1848/49", "Revolution und Frankfurter Nationalversammlung scheitern am Widerstand der Fürsten.", "revolutionen"],
    ["1871", "Gründung des Deutschen Kaiserreiches unter preußischer Führung.", "revolutionen"],
    ["1918/19", "Novemberrevolution und Weimarer Republik, die erste deutsche Demokratie.", "weltkriege"],
    ["1933–1945", "NS-Diktatur, Zweiter Weltkrieg und Holocaust.", "weltkriege"],
    ["1949", "Gründung von Bundesrepublik und DDR.", "kalter-krieg"],
    ["1989/90", "Friedliche Revolution in der DDR, Mauerfall und Wiedervereinigung.", "kalter-krieg"]
  ],
  p: ["karl-der-grosse", "hildegard", "gutenberg", "luther", "friedrich-ii", "bismarck", "marx", "hitler", "adenauer", "merkel"]
},
{
  id: "frankreich", n: "Frankreich", r: "Europa",
  ov: "Aus dem westlichen Frankenreich wuchs eines der ersten zentralisierten Königreiche Europas. Mit dem Absolutismus Ludwigs XIV. und der Revolution von 1789 wurde Frankreich zum Vorbild und Gegenbild für ganz Europa. Seit 1870 ist es mit Unterbrechung eine Republik, heute die Fünfte.",
  e: [
    ["58–50 v. Chr.", "Caesar erobert Gallien; das Land wird römisch und lateinisch geprägt.", "antike"],
    ["um 500", "Der Frankenkönig Chlodwig lässt sich taufen.", "fruehmittelalter"],
    ["987", "Hugo Capet wird König; die Kapetinger herrschen in direkter Linie bis 1328.", "fruehmittelalter"],
    ["1337–1453", "Hundertjähriger Krieg gegen England; Jeanne d’Arc wird zur Nationalfigur.", "spaetmittelalter"],
    ["1598", "Edikt von Nantes gewährt den Hugenotten Duldung (1685 widerrufen).", "fruehe-neuzeit"],
    ["1643–1715", "Herrschaft Ludwigs XIV., Inbegriff des Absolutismus.", "fruehe-neuzeit"],
    ["1789", "Französische Revolution: Erklärung der Menschen- und Bürgerrechte.", "revolutionen"],
    ["1804–1815", "Kaiserreich Napoleons; der Code civil wirkt in ganz Europa.", "revolutionen"],
    ["1870/71", "Niederlage gegen die deutschen Staaten; Dritte Republik.", "revolutionen"],
    ["1940–1944", "Deutsche Besatzung, Vichy-Regime und Résistance.", "weltkriege"],
    ["1958", "Gründung der Fünften Republik unter Charles de Gaulle.", "kalter-krieg"],
    ["1963", "Élysée-Vertrag besiegelt die deutsch-französische Aussöhnung.", "kalter-krieg"]
  ],
  p: ["caesar", "jeanne-darc", "ludwig-xiv", "napoleon"]
},
{
  id: "grossbritannien", n: "Großbritannien", r: "Europa",
  ov: "Die Inselgeschichte führt von Römern, Angelsachsen und Normannen zu einem Königreich, in dem das Parlament früh die Macht der Krone begrenzte. Als Ursprungsland der Industriellen Revolution beherrschte Großbritannien im 19. Jahrhundert das größte Weltreich.",
  e: [
    ["43", "Römische Eroberung Britanniens beginnt.", "antike"],
    ["1066", "Wilhelm der Eroberer siegt bei Hastings; normannische Herrschaft.", "hochmittelalter"],
    ["1215", "Magna Carta begrenzt die Macht des Königs.", "hochmittelalter"],
    ["1534", "Heinrich VIII. löst die englische Kirche von Rom.", "fruehe-neuzeit"],
    ["1588", "Sieg über die spanische Armada unter Elisabeth I.", "fruehe-neuzeit"],
    ["1642–1649", "Bürgerkrieg; Hinrichtung Karls I., Republik unter Cromwell.", "fruehe-neuzeit"],
    ["1688/89", "Glorious Revolution und Bill of Rights stärken das Parlament.", "fruehe-neuzeit"],
    ["1707", "Union von England und Schottland zum Königreich Großbritannien.", "fruehe-neuzeit"],
    ["um 1760", "Beginn der Industriellen Revolution.", "fruehe-neuzeit"],
    ["1837–1901", "Viktorianisches Zeitalter; Höhepunkt des Empire.", "revolutionen"],
    ["1940", "Luftschlacht um England; Churchill führt den Widerstand gegen Hitler.", "weltkriege"],
    ["1947", "Unabhängigkeit Indiens leitet das Ende des Empire ein.", "kalter-krieg"],
    ["2020", "Austritt aus der Europäischen Union.", "gegenwart"]
  ],
  p: ["elisabeth-i", "churchill"]
},
{
  id: "italien", n: "Italien", r: "Europa",
  ov: "Italien war Kern des Römischen Reiches und Sitz des Papsttums. Im Mittelalter und in der Renaissance blühten Stadtrepubliken wie Venedig und Florenz, doch politisch blieb das Land bis zum Risorgimento im 19. Jahrhundert zersplittert.",
  e: [
    ["753 v. Chr.", "Sagenhafte Gründung Roms.", "antike"],
    ["27 v. Chr.", "Augustus begründet das Kaisertum in Rom.", "antike"],
    ["476", "Ende des Weströmischen Reiches.", "antike"],
    ["568", "Die Langobarden erobern große Teile Italiens.", "fruehmittelalter"],
    ["12.–13. Jh.", "Aufstieg der Stadtkommunen; Kampf der lombardischen Städte gegen die Staufer.", "hochmittelalter"],
    ["um 1400–1530", "Renaissance in Florenz, Rom und Venedig.", "spaetmittelalter"],
    ["1861", "Ausrufung des Königreichs Italien (Risorgimento); 1870 wird Rom Hauptstadt.", "revolutionen"],
    ["1922", "Marsch auf Rom: Mussolini errichtet die erste faschistische Diktatur.", "weltkriege"],
    ["1946", "Volksabstimmung für die Republik.", "kalter-krieg"],
    ["1957", "Römische Verträge: Italien ist Gründungsmitglied der EWG.", "kalter-krieg"]
  ],
  p: ["caesar", "augustus", "konstantin"]
},
{
  id: "spanien", n: "Spanien", r: "Europa",
  ov: "Nach römischer und westgotischer Herrschaft war die Iberische Halbinsel jahrhundertelang großteils islamisch geprägt (al-Andalus). Die christlichen Reiche eroberten sie bis 1492 zurück; danach wurde Spanien zur ersten globalen Kolonialmacht. Im 20. Jahrhundert folgten Bürgerkrieg, Franco-Diktatur und der Übergang zur Demokratie.",
  e: [
    ["218–19 v. Chr.", "Rom erobert schrittweise die Iberische Halbinsel.", "antike"],
    ["711", "Muslimische Heere erobern den größten Teil der Halbinsel.", "fruehmittelalter"],
    ["929", "Kalifat von Córdoba – Zentrum von Wissenschaft und Kultur.", "fruehmittelalter"],
    ["1469", "Heirat von Isabella von Kastilien und Ferdinand von Aragón.", "spaetmittelalter"],
    ["1492", "Fall Granadas, Vertreibung der Juden, Kolumbus erreicht Amerika.", "spaetmittelalter"],
    ["16. Jh.", "Eroberung großer Teile Amerikas; „Siglo de Oro“.", "fruehe-neuzeit"],
    ["1808–1814", "Unabhängigkeitskrieg gegen Napoleon.", "revolutionen"],
    ["1936–1939", "Spanischer Bürgerkrieg; danach Diktatur Francos bis 1975.", "weltkriege"],
    ["1978", "Demokratische Verfassung nach dem Übergang (Transición).", "kalter-krieg"],
    ["1986", "Beitritt zur Europäischen Gemeinschaft.", "kalter-krieg"]
  ],
  p: ["kolumbus"]
},
{
  id: "russland", n: "Russland", r: "Europa / Asien",
  ov: "Von der Kiewer Rus über das Moskauer Großfürstentum wuchs das Zarenreich zum flächengrößten Staat der Erde. Nach der Revolution von 1917 wurde es Kern der Sowjetunion, die als Supermacht den Kalten Krieg prägte und 1991 zerfiel.",
  e: [
    ["988", "Taufe Wladimirs von Kiew: Die Rus wird orthodox-christlich.", "fruehmittelalter"],
    ["1237–1240", "Mongolischer Einfall; jahrhundertelange Abhängigkeit von der Goldenen Horde.", "hochmittelalter"],
    ["1547", "Iwan IV. („der Schreckliche“) wird erster Zar.", "fruehe-neuzeit"],
    ["1703", "Peter der Große gründet Sankt Petersburg und öffnet das Land nach Westen.", "fruehe-neuzeit"],
    ["1762–1796", "Herrschaft Katharinas II.; Ausdehnung bis zum Schwarzen Meer.", "fruehe-neuzeit"],
    ["1812", "Napoleons Russlandfeldzug scheitert.", "revolutionen"],
    ["1861", "Aufhebung der Leibeigenschaft.", "revolutionen"],
    ["1917", "Februar- und Oktoberrevolution; die Bolschewiki ergreifen die Macht.", "weltkriege"],
    ["1922", "Gründung der Sowjetunion.", "weltkriege"],
    ["1941–1945", "Krieg gegen NS-Deutschland mit rund 27 Millionen sowjetischen Toten.", "weltkriege"],
    ["1991", "Auflösung der Sowjetunion.", "kalter-krieg"],
    ["2014 / 2022", "Annexion der Krim und umfassender Angriffskrieg gegen die Ukraine.", "gegenwart"]
  ],
  p: ["katharina-ii", "lenin", "gorbatschow"]
},
{
  id: "polen", n: "Polen", r: "Europa",
  ov: "Polen war im Spätmittelalter und in der Frühen Neuzeit als Adelsrepublik eine Großmacht Ostmitteleuropas. Ende des 18. Jahrhunderts teilten Russland, Preußen und Österreich das Land unter sich auf. Nach der Wiedergründung 1918 litt Polen besonders unter deutscher und sowjetischer Besatzung; 1989 ging von hier der Umbruch im Ostblock aus.",
  e: [
    ["966", "Taufe Mieszkos I.: Beginn des christlichen polnischen Staates.", "fruehmittelalter"],
    ["1410", "Polen-Litauen besiegt den Deutschen Orden bei Tannenberg/Grunwald.", "spaetmittelalter"],
    ["1569", "Union von Lublin: Polen-Litauen wird eine gemeinsame Adelsrepublik.", "fruehe-neuzeit"],
    ["1772–1795", "Drei Teilungen durch Russland, Preußen und Österreich: Polen verschwindet von der Landkarte.", "fruehe-neuzeit"],
    ["1791", "Verfassung vom 3. Mai, die erste moderne geschriebene Verfassung Europas.", "revolutionen"],
    ["1918", "Wiederherstellung der polnischen Unabhängigkeit.", "weltkriege"],
    ["1939", "Deutscher und sowjetischer Überfall; brutale Besatzung, Vernichtungslager auf polnischem Boden.", "weltkriege"],
    ["1980", "Gründung der unabhängigen Gewerkschaft Solidarność.", "kalter-krieg"],
    ["1989", "Runder Tisch und halbfreie Wahlen – Beginn des Umbruchs im Ostblock.", "kalter-krieg"],
    ["2004", "Beitritt zur Europäischen Union.", "gegenwart"]
  ],
  p: []
},
{
  id: "oesterreich", n: "Österreich", r: "Europa",
  ov: "Unter den Habsburgern wurde Österreich zum Zentrum eines Vielvölkerreiches, das jahrhundertelang auch die römisch-deutsche Kaiserkrone trug. Nach dem Zerfall der Doppelmonarchie 1918 folgten Erste Republik, Anschluss an NS-Deutschland und seit 1955 ein neutraler Staat.",
  e: [
    ["976", "Die Babenberger erhalten die Mark an der Donau („Ostarrîchi“ 996 erstmals erwähnt).", "fruehmittelalter"],
    ["1273/1282", "Rudolf von Habsburg wird König und belehnt seine Söhne mit Österreich.", "spaetmittelalter"],
    ["1529 / 1683", "Belagerungen Wiens durch die Osmanen scheitern.", "fruehe-neuzeit"],
    ["1740–1780", "Herrschaft Maria Theresias; umfassende Staatsreformen.", "fruehe-neuzeit"],
    ["1814/15", "Wiener Kongress unter Leitung Metternichs.", "revolutionen"],
    ["1867", "Ausgleich mit Ungarn: Österreich-Ungarn entsteht.", "revolutionen"],
    ["1914", "Attentat von Sarajevo auf den Thronfolger; Kriegserklärung an Serbien.", "weltkriege"],
    ["1918", "Ende der Monarchie, Gründung der Republik.", "weltkriege"],
    ["1938", "„Anschluss“ an das Deutsche Reich.", "weltkriege"],
    ["1955", "Staatsvertrag und immerwährende Neutralität.", "kalter-krieg"],
    ["1995", "Beitritt zur Europäischen Union.", "gegenwart"]
  ],
  p: []
},
{
  id: "usa", n: "Vereinigte Staaten", r: "Nordamerika",
  ov: "Aus dreizehn britischen Kolonien entstand 1776 die erste moderne Republik mit geschriebener Verfassung. Ausdehnung nach Westen auf Kosten der indigenen Bevölkerung, Sklaverei und Bürgerkrieg prägten das 19. Jahrhundert; im 20. Jahrhundert stiegen die USA zur Weltmacht auf.",
  e: [
    ["1607", "Jamestown, erste dauerhafte englische Siedlung in Nordamerika.", "fruehe-neuzeit"],
    ["1619", "Erste versklavte Afrikaner in Virginia.", "fruehe-neuzeit"],
    ["1776", "Unabhängigkeitserklärung.", "fruehe-neuzeit"],
    ["1787", "Verfassung der Vereinigten Staaten; 1791 Bill of Rights.", "revolutionen"],
    ["1830", "Indian Removal Act: Vertreibung indigener Völker nach Westen.", "revolutionen"],
    ["1861–1865", "Bürgerkrieg; 1865 Abschaffung der Sklaverei (13. Zusatzartikel).", "revolutionen"],
    ["1917", "Kriegseintritt im Ersten Weltkrieg.", "weltkriege"],
    ["1929–1939", "Weltwirtschaftskrise und New Deal.", "weltkriege"],
    ["1941", "Angriff auf Pearl Harbor; Eintritt in den Zweiten Weltkrieg.", "weltkriege"],
    ["1964/65", "Bürgerrechts- und Wahlrechtsgesetze nach der Bürgerrechtsbewegung.", "kalter-krieg"],
    ["2001", "Terroranschläge vom 11. September.", "gegenwart"]
  ],
  p: ["lincoln"]
},
{
  id: "china", n: "China", r: "Asien",
  ov: "China blickt auf eine über 3000-jährige Staatsgeschichte zurück, in der Dynastien einander ablösten und ein Beamtenstaat mit Prüfungswesen entstand. Nach dem Niedergang im 19. Jahrhundert folgten Republik, Bürgerkrieg und 1949 die Volksrepublik, die seit 1978 zur Wirtschaftsmacht aufstieg.",
  e: [
    ["ca. 1600 v. Chr.", "Shang-Dynastie; älteste chinesische Schriftzeugnisse.", "hochkulturen"],
    ["551–479 v. Chr.", "Lebenszeit des Konfuzius.", "antike"],
    ["221 v. Chr.", "Qin Shihuangdi eint China zum Kaiserreich.", "antike"],
    ["618–907", "Tang-Dynastie: Blüte von Handel und Kultur.", "fruehmittelalter"],
    ["1279", "Die Mongolen unter Kublai Khan erobern ganz China (Yuan-Dynastie).", "hochmittelalter"],
    ["1368", "Ming-Dynastie; Seereisen Zheng Hes ab 1405.", "spaetmittelalter"],
    ["1839–1842", "Erster Opiumkrieg; Beginn ungleicher Verträge.", "revolutionen"],
    ["1912", "Ende des Kaisertums, Republik China.", "weltkriege"],
    ["1937–1945", "Krieg gegen Japan.", "weltkriege"],
    ["1949", "Mao Zedong ruft die Volksrepublik aus.", "kalter-krieg"],
    ["1958–1961", "„Großer Sprung nach vorn“ mit einer Hungersnot von vielen Millionen Toten.", "kalter-krieg"],
    ["1978", "Reform- und Öffnungspolitik unter Deng Xiaoping.", "kalter-krieg"],
    ["1989", "Niederschlagung der Demokratiebewegung auf dem Platz des Himmlischen Friedens.", "kalter-krieg"]
  ],
  p: ["dschingis-khan"]
},
{
  id: "japan", n: "Japan", r: "Asien",
  ov: "Japan übernahm früh Schrift, Buddhismus und Staatsmodell aus China und entwickelte daraus eine eigene Kultur. Lange regierten Schogune im Namen des Kaisers; nach zweieinhalb Jahrhunderten Abschließung modernisierte sich das Land ab 1868 rasant, wurde Kolonialmacht und nach 1945 eine demokratische Wirtschaftsmacht.",
  e: [
    ["710", "Nara wird erste feste Hauptstadt.", "fruehmittelalter"],
    ["1192", "Minamoto no Yoritomo wird Schogun: Beginn der Kriegerherrschaft.", "hochmittelalter"],
    ["1274 / 1281", "Mongolische Invasionen scheitern („Kamikaze“).", "hochmittelalter"],
    ["1603", "Tokugawa-Schogunat; ab den 1630er-Jahren weitgehende Abschließung.", "fruehe-neuzeit"],
    ["1853/54", "US-Flotte unter Perry erzwingt die Öffnung des Landes.", "revolutionen"],
    ["1868", "Meiji-Restauration: rasche Modernisierung nach westlichem Vorbild.", "revolutionen"],
    ["1905", "Sieg über Russland.", "revolutionen"],
    ["1937–1945", "Krieg in China und im Pazifik.", "weltkriege"],
    ["1945", "Atombomben auf Hiroshima und Nagasaki; Kapitulation.", "weltkriege"],
    ["1947", "Neue, demokratische und pazifistische Verfassung.", "kalter-krieg"],
    ["2011", "Erdbeben, Tsunami und Reaktorkatastrophe von Fukushima.", "gegenwart"]
  ],
  p: []
},
{
  id: "indien", n: "Indien", r: "Asien",
  ov: "Der indische Subkontinent brachte die Induskultur, den Hinduismus und den Buddhismus hervor. Großreiche wie das der Maurya, der Gupta und der Moguln wechselten mit Phasen regionaler Herrschaft. Nach rund 200 Jahren britischer Herrschaft wurde Indien 1947 unabhängig und ist heute die bevölkerungsreichste Demokratie der Welt.",
  e: [
    ["ca. 2600–1900 v. Chr.", "Induskultur mit Städten wie Mohenjo-Daro und Harappa.", "hochkulturen"],
    ["ca. 5. Jh. v. Chr.", "Wirken des Buddha.", "antike"],
    ["ca. 268–232 v. Chr.", "Herrschaft Ashokas im Maurya-Reich; Förderung des Buddhismus.", "antike"],
    ["ca. 320–550", "Gupta-Reich, oft als klassisches Zeitalter bezeichnet.", "antike"],
    ["1526", "Babur gründet das Mogulreich.", "fruehe-neuzeit"],
    ["1757", "Schlacht bei Plassey: Die Ostindien-Kompanie gewinnt Bengalen.", "fruehe-neuzeit"],
    ["1857/58", "Großer Aufstand; danach direkte Herrschaft der britischen Krone.", "revolutionen"],
    ["1930", "Gandhis Salzmarsch gegen die britische Herrschaft.", "weltkriege"],
    ["1947", "Unabhängigkeit und Teilung in Indien und Pakistan mit Massenflucht und Gewalt.", "kalter-krieg"],
    ["1950", "Verfassung: Indien wird Republik.", "kalter-krieg"]
  ],
  p: ["gandhi"]
},
{
  id: "aegypten", n: "Ägypten", r: "Afrika / Naher Osten",
  ov: "Ägypten ist eine der ältesten Hochkulturen der Welt: Über drei Jahrtausende herrschten Pharaonen am Nil. Danach wurde das Land griechisch, römisch, byzantinisch und ab 640 islamisch-arabisch geprägt. Nach osmanischer und britischer Vorherrschaft ist es seit 1953 Republik.",
  e: [
    ["ca. 3100 v. Chr.", "Reichseinigung; Hieroglyphenschrift.", "hochkulturen"],
    ["ca. 2580 v. Chr.", "Bau der Cheops-Pyramide.", "hochkulturen"],
    ["ca. 1550–1070 v. Chr.", "Neues Reich: Höhepunkt der ägyptischen Macht.", "hochkulturen"],
    ["332 v. Chr.", "Alexander der Große erobert Ägypten; Gründung Alexandrias.", "antike"],
    ["30 v. Chr.", "Tod Kleopatras; Ägypten wird römische Provinz.", "antike"],
    ["640–642", "Arabische Eroberung.", "fruehmittelalter"],
    ["969", "Die Fatimiden gründen Kairo.", "fruehmittelalter"],
    ["1517", "Eroberung durch die Osmanen.", "fruehe-neuzeit"],
    ["1869", "Eröffnung des Suezkanals.", "revolutionen"],
    ["1952/53", "Revolution der „Freien Offiziere“, Ausrufung der Republik.", "kalter-krieg"],
    ["2011", "Proteste stürzen Präsident Mubarak (Arabischer Frühling).", "gegenwart"]
  ],
  p: ["ramses-ii", "alexander"]
},
{
  id: "tuerkei", n: "Türkei", r: "Europa / Asien",
  ov: "Anatolien war Schauplatz früher Hochkulturen wie der Hethiter und gehörte lange zum Byzantinischen Reich. Ab dem 14. Jahrhundert wuchs von hier das Osmanische Reich zur Großmacht, die drei Kontinente beherrschte. Nach seinem Zerfall gründete Mustafa Kemal 1923 die laizistische Republik Türkei.",
  e: [
    ["ca. 9600 v. Chr.", "Kultanlage Göbekli Tepe in Südostanatolien.", "urgeschichte"],
    ["ca. 1650–1180 v. Chr.", "Reich der Hethiter mit der Hauptstadt Hattuša.", "hochkulturen"],
    ["330", "Konstantinopel wird Hauptstadt des Römischen Reiches.", "antike"],
    ["1071", "Sieg der Seldschuken bei Manzikert öffnet Anatolien für türkische Herrschaft.", "hochmittelalter"],
    ["um 1300", "Osman I. begründet das Osmanische Reich.", "spaetmittelalter"],
    ["1453", "Eroberung Konstantinopels durch Mehmed II.", "spaetmittelalter"],
    ["1520–1566", "Süleyman I.: Höhepunkt osmanischer Macht.", "fruehe-neuzeit"],
    ["1839", "Tanzimat-Reformen beginnen.", "revolutionen"],
    ["1915/16", "Völkermord an den Armeniern.", "weltkriege"],
    ["1923", "Gründung der Republik Türkei unter Mustafa Kemal (Atatürk).", "weltkriege"],
    ["1952", "Beitritt zur NATO.", "kalter-krieg"]
  ],
  p: ["konstantin"]
}
];
// FORSCHUNG-BEGINN – wird von ergaenze-literatur.js geschrieben
// [Titel, Autor(en), Jahr, Zeitschrift/Verlag, Link, Kernaussage auf Deutsch]
var FORSCHUNG_LAENDER = {
  "deutschland": [
    ["A Concise History of Germany","Fulbrook",2019,"Cambridge University Press","https://consensus.app/papers/details/w:be7eb57c-f753-46ea-b865-50044cde8c05/","Knappe Synthese der deutschen Geschichte vom frühen Mittelalter bis zur Gegenwart, die soziale, politische und kulturelle Faktoren im Licht der Forschungskontroversen verbindet."],
    ["Germany’s Struggle for Modernity","Kocka",2025,"Berghahn Books","https://consensus.app/papers/details/w:cec75258-f2fc-4233-a954-a5a5b548dfed/","Gesamtdarstellung 1780–1918: Das 19. Jahrhundert legte mit Bevölkerungswachstum, Säkularisierung und Nationalismus die Grundlagen für Zivilgesellschaft wie für die Diktaturen des 20. Jahrhunderts."]
  ],
  "frankreich": [
    ["A History of Modern France","Popkin",2016,"Routledge","https://consensus.app/papers/details/w:05186068-4f3e-4f10-b456-e9b2394329e3/","Chronologischer Überblick von der Französischen Revolution über die Weltkriege bis zur Gegenwart, mit Blick auf Imperium, Geschlechtergeschichte und Erinnerungskultur."],
    ["France Since 1815","Evans u. a.",2014,"Routledge","https://consensus.app/papers/details/w:e989e31b-988c-427f-94a7-311ac6328773/","Überblick über fast 200 Jahre französischer Geschichte von der Restauration bis 2012, mit Schwerpunkt auf politischem Gedächtnis, Frauen und (Post-)Kolonialismus."]
  ],
  "grossbritannien": [
    ["Großbritannien 1500–2000","Wende",2001,"Oldenbourg (Oldenbourg Grundriss der Geschichte 32)","https://doi.org/10.1524/9783486701302","Thematische Längsschnitte zu Wirtschaft, Verfassung, Religion, Europa und Empire erschließen Aufstieg und Abstieg der britischen Weltmacht."],
    ["Geschichte Großbritanniens im 20. Jahrhundert","Brüggemeier",2010,"C.H. Beck","https://www.inlibra.com/en/document/view/detail/uuid/9db4030f-3c29-3a81-97ef-0ec204ca1cab","Gesamtdarstellung Großbritanniens von 1900 (Tod Königin Viktorias) bis zur Jahrhundertwende, die die Vielfalt der britischen Geschichte betont."]
  ],
  "italien": [
    ["Italien, 1789 bis zur Gegenwart","Stübler",1986,"De Gruyter (Akademie-Verlag)","https://doi.org/10.1515/9783112536742","Deutschsprachige Gesamtdarstellung der italienischen Geschichte von der Französischen Revolution bis in die Gegenwart der 1980er Jahre."],
    ["A Companion to Italian Constitutional History (1804–1938): The House of Savoy and the Making of the Nation-State","Armenteros & Ungari (Hrsg.)",2023,"Brill","https://www.degruyterbrill.com/document/isbn/9789004537316/html","Untersucht die Rolle des Hauses Savoyen beim Aufbau des italienischen Nationalstaats – vom Risorgimento bis zum Ende der Monarchie nach dem Konflikt mit dem Faschismus."]
  ],
  "spanien": [
    ["Spanien nach Franco. Der Übergang von der Diktatur zur Demokratie 1975–1982","Bernecker & Collado Seidel (Hrsg.)",1993,"Oldenbourg","https://doi.org/10.1524/9783486703108","Sammelband zur spanischen Transición: dem Übergang von der Franco-Diktatur zur parlamentarischen Demokratie zwischen 1975 und 1982."],
    ["A Concise History of Spain","Phillips & Phillips",2010,"Cambridge University Press","https://doi.org/10.1017/CBO9780511780400","Überblick über die spanische Geschichte von der Vorgeschichte bis zur Gegenwart mit Fokus auf Kultur, Gesellschaft, Politik und Persönlichkeiten."]
  ],
  "russland": [
    ["Geschichte Russlands. Vom Mittelalter bis zur Oktoberrevolution","Hildermeier",2013,"C.H. Beck","https://www.perlentaucher.de/buch/manfred-hildermeier/geschichte-russlands.html","Umfassende Gesamtdarstellung von der Kiewer Rus bis 1917; Leitfrage ist die Rückständigkeit Russlands gegenüber Westeuropa."],
    ["Rußland als Vielvölkerreich. Entstehung – Geschichte – Zerfall","Kappeler",1992,"C.H. Beck","https://search.worldcat.org/search?q=Kappeler+Russland+als+Vielv%C3%B6lkerreich","Schlüsselwerk, das Russland als multiethnisches Imperium deutet und dessen Entstehung, Geschichte und Zerfall nachzeichnet."]
  ],
  "polen": [
    ["Geschichte Polens im 20. Jahrhundert","Borodziej",2010,"C.H. Beck","https://www.perlentaucher.de/buch/wlodzimierz-borodziej/geschichte-polens-im-20-jahrhundert.html","Polens Geschichte 1890–2004 von der Teilungszeit bis zum EU-Beitritt – bewusst jenseits der klassischen Opfererzählung und im gesamteuropäischen Kontext."],
    ["A Concise History of Poland (3. Aufl.)","Lukowski & Zawadzki",2019,"Cambridge University Press","https://doi.org/10.1017/9781108333993","Englischsprachiges Standard-Überblickswerk zur polnischen Geschichte von den Anfängen bis zur Gegenwart."]
  ],
  "oesterreich": [
    ["Österreichische Geschichte. Von der Urgeschichte bis zur Gegenwart","Bruckmüller",2019,"Böhlau","https://www.deutsche-digitale-bibliothek.de/item/MFYHFMLGMTJMJALS5PBUJTZV2VIGEAX4","Einbändige Gesamtdarstellung der Geschichte Österreichs von der Urgeschichte bis heute durch einen der renommiertesten Historiker des Landes."],
    ["The Habsburg Empire: A New History","Judson",2016,"Belknap Press of Harvard University Press","https://search.worldcat.org/search?q=Judson+The+Habsburg+Empire+A+New+History","Neue Gesamtdarstellung des Habsburgerreichs, die dessen Geschichte jenseits nationaler Meistererzählungen neu deutet."]
  ],
  "usa": [
    ["Geschichte der USA","Berg",2013,"Oldenbourg (Oldenbourg Grundriss der Geschichte)","https://doi.org/10.1524/9783486737417","Knapper Überblick über die klassischen Themen der US-Geschichte: Indigene, Westexpansion, Sklaverei, Einwanderung und Aufstieg zur Weltmacht."],
    ["Die USA im 20. Jahrhundert","Adams & Berg",2008,"Oldenbourg (Oldenbourg Grundriss der Geschichte)","https://doi.org/10.1524/9783486701111","Entwicklung von Politik, Wirtschaft und Gesellschaft der USA im 20. Jahrhundert in fünf chronologischen Kapiteln bis in die Zeit nach 1960."]
  ],
  "china": [
    ["Die Volksrepublik China","Mühlhahn",2017,"De Gruyter Oldenbourg (Oldenbourg Grundriss der Geschichte 44)","https://doi.org/10.1515/9783110355321","Lehrbuch zur Geschichte der Volksrepublik, das in die Forschungsdebatten zu Innen- und Außenpolitik, Gesellschaft, Wirtschaft und Kultur einführt."],
    ["Geschichte Chinas 1279–1949","Dabringhaus",2015,"De Gruyter Oldenbourg (Oldenbourg Grundriss der Geschichte 35)","https://doi.org/10.1515/9783486781137","700 Jahre chinesischer Geschichte von der Yuan-Dynastie bis zur Machtübernahme Maos."]
  ],
  "japan": [
    ["Das moderne Japan 1868–1952","Krebs",2009,"Oldenbourg (Oldenbourg Grundriss der Geschichte 36)","https://doi.org/10.1524/9783486700893","Von der späten Shogunatszeit über Meiji-Modernisierung und Aufstieg zur Großmacht bis zum demokratischen Neubeginn nach dem Zweiten Weltkrieg."],
    ["Geschichte Japans. Von 1800 bis zur Gegenwart (3. Aufl.)","Zöllner",2013,"Ferdinand Schöningh (UTB)","https://www.deutsche-digitale-bibliothek.de/item/4AYXKG6AYKO4MHIBHW73Z7QTOZG4J5ZV","Einführung in die letzten 200 Jahre japanischer Geschichte, die Mentalität und Wechselwirkungen von Politik, Wirtschaft, Gesellschaft und Kultur einbezieht."]
  ],
  "indien": [
    ["Indische Geschichte bis 1750","Kulke",2005,"Oldenbourg (Oldenbourg Grundriss der Geschichte)","https://doi.org/10.1524/9783486701197","Darstellung der indischen Geschichte vom frühen Indien (ca. 7000 v. Chr.) über Altertum und Delhi-Sultanat bis zum Zeitalter der Mogulherrschaft."],
    ["Das moderne Indien 1498 bis 2004","Lütt",2012,"Oldenbourg (Oldenbourg Grundriss der Geschichte 40)","https://doi.org/10.1524/9783486715118","Wie Indien zur britischen Kolonie wurde und sich durch die Unabhängigkeitsbewegung unter Gandhi befreite – bis in die Gegenwart."]
  ],
  "aegypten": [
    ["The Cambridge History of Egypt, Vol. 2: Modern Egypt, from 1517 to the End of the Twentieth Century","Daly (Hrsg.)",1998,"Cambridge University Press","https://doi.org/10.1017/CHOL9780521472111","Mehrautorenwerk zur Geschichte Ägyptens von der osmanischen Eroberung bis zum Ende des 20. Jahrhunderts, u. a. zu britischer Besatzung und Republik."],
    ["A History of Egypt: From the Arab Conquest to the Present (2. Aufl.)","Al-Sayyid Marsot",2007,"Cambridge University Press","https://doi.org/10.1017/CBO9780511607578","Kompakter Überblick über die ägyptische Geschichte von der arabischen Eroberung bis zur Gegenwart."]
  ],
  "tuerkei": [
    ["Der Osmanische Staat 1300–1922","Kreiser",2008,"Oldenbourg (Oldenbourg Grundriss der Geschichte 30)","https://doi.org/10.1524/9783486701074","Überblick über die rund 600-jährige Geschichte des Osmanischen Staates mit Diskussion der zentralen Forschungsliteratur."],
    ["The Cambridge History of Turkey, Vol. 4: Turkey in the Modern World","Kasaba (Hrsg.)",2008,"Cambridge University Press","https://www.cambridge.org/core/books/cambridge-history-of-turkey/ADF782F75F1A17567890F5A2FE7938A9","Von den spätosmanischen Reformen über Jungtürken und Unabhängigkeitskrieg zur Republik – mit Themen wie Ideologie, Militär, kurdischer Nationalismus und Islamismus."]
  ]
};
LAENDER.forEach(function (x) { x.f = FORSCHUNG_LAENDER[x.id] || []; });
// FORSCHUNG-ENDE
if (typeof module !== "undefined") module.exports = LAENDER;
