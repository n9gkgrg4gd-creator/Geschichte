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
    ["Germany’s Struggle for Modernity","Kocka",2025,"Berghahn Books","https://consensus.app/papers/details/w:cec75258-f2fc-4233-a954-a5a5b548dfed/","Gesamtdarstellung 1780–1918: Das 19. Jahrhundert legte mit Bevölkerungswachstum, Säkularisierung und Nationalismus die Grundlagen für Zivilgesellschaft wie für die Diktaturen des 20. Jahrhunderts."],
    ["Economic Inequality in Preindustrial Germany, ca. 1300–1850","Alfani u. a.",2022,"The Journal of Economic History","https://doi.org/10.1017/s0022050721000607","Die Vermögensungleichheit im vorindustriellen Deutschland verlief nicht linear, sondern wurde durch Katastrophen wie Pest und Krieg mehrfach unterbrochen und gesenkt."],
    ["German Histories in the Age of Reformations, 1400–1650","Brady",2009,"Cambridge University Press","https://doi.org/10.1017/cbo9780511627026","Die dezentrale Verfassung des Reiches prägte die Reformation so, dass Deutschland konfessionell gespalten, aber durch eine verfassungsmäßige Konfessionsordnung befriedet in die Neuzeit ging."],
    ["Was Weber Wrong? A Human Capital Theory of Protestant Economic History","Becker & Woessmann",2009,"The Quarterly Journal of Economics","https://doi.org/10.1162/qjec.2009.124.2.531","Der wirtschaftliche Vorsprung protestantischer Regionen Preußens beruhte vor allem auf höherer Lesefähigkeit, nicht auf einer besonderen Arbeitsethik."],
    ["Practicing Democracy: Elections and Political Culture in Imperial Germany","Anderson",2000,"Princeton University Press","https://doi.org/10.1515/9780691229539","Im Kaiserreich wuchs durch die Wahlpraxis eine zunehmend demokratische politische Kultur, was die These vom deutschen „Sonderweg“ infrage stellt."],
    ["The Coming of the Third Reich","Evans",2003,"OpenAlex","https://openalex.org/W1560261104","Der Aufstieg der Nationalsozialisten war kontingent, wurde aber durch Kriegsniederlage, Wirtschaftskrise und die Demokratieferne der Eliten in den frühen 1930er Jahren möglich gemacht."],
    ["War and Economy in the Third Reich","Overy",1994,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780198202905.001.0001","Das NS-Regime strebte früh eine totale Kriegswirtschaft an, scheiterte aber an seiner eigenen chaotischen Organisation."],
    ["Anatomy Of A Dictatorship: Inside The Gdr 1949-1989","Fulbrook",1995,"OpenAlex","https://doi.org/10.1093/oso/9780198203124.001.0001","Die DDR verband lange Stabilität durch umfassende Durchdringung der Gesellschaft mit einem plötzlichen Zusammenbruch, dessen Wurzeln in kirchlich geschützten Oppositionskulturen lagen."],
    ["Civil Society and Memory in Postwar Germany","Wüstenberg",2017,"Cambridge University Press","https://doi.org/10.1017/9781316822746","Die deutsche Erinnerungskultur wurde wesentlich von zivilgesellschaftlichen Erinnerungsaktivisten erkämpft und hat so die Demokratie geprägt."]
  ],
  "frankreich": [
    ["A History of Modern France","Popkin",2016,"Routledge","https://consensus.app/papers/details/w:05186068-4f3e-4f10-b456-e9b2394329e3/","Chronologischer Überblick von der Französischen Revolution über die Weltkriege bis zur Gegenwart, mit Blick auf Imperium, Geschlechtergeschichte und Erinnerungskultur."],
    ["France Since 1815","Evans u. a.",2014,"Routledge","https://consensus.app/papers/details/w:e989e31b-988c-427f-94a7-311ac6328773/","Überblick über fast 200 Jahre französischer Geschichte von der Restauration bis 2012, mit Schwerpunkt auf politischem Gedächtnis, Frauen und (Post-)Kolonialismus."],
    ["The cult of Saint Denis and Capetian kingship","Spiegel",1975,"Journal of Medieval History","https://doi.org/10.1016/0304-4181(75)90031-7","Der Kult des heiligen Dionysius verschmolz monastische und königliche Traditionen und trug so wesentlich zur Ausbildung einer an die Krone gebundenen französischen Nationalidentität bei."],
    ["The Hinges of History: State-Making and Revolt in Early Modern France","Kiser & Linton",2002,"American Sociological Review","https://doi.org/10.1177/000312240206700606","Der Ausgang großer Revolten wie der Fronde bildete einen Wendepunkt der französischen Staatsbildung, nach dem Steuerdruck keine Aufstände mehr auslöste."],
    ["The French Revolution and the Politics of Government Finance, 1770–1815","White",1995,"The Journal of Economic History","https://doi.org/10.1017/s0022050700041048","Die ungelöste Staatsfinanzkrise und der Kampf der Interessengruppen um ihre Lasten trieben die Französische Revolution voran und verlängerten sie."],
    ["The Coming of the Terror in the French Revolution","Tackett",2015,"Harvard University Press","https://doi.org/10.2307/j.ctt1c84dzt","Die Schreckensherrschaft erwuchs weniger aus Ideologie als aus einer Dynamik eskalierenden Misstrauens unter den revolutionären Eliten."],
    ["Peasants into Frenchmen: The Modernization of Rural France, 1870-1914","Weber",1976,"Stanford University Press","https://doi.org/10.1515/9780804766036","Die französische Nation entstand auf dem Land erst in der Dritten Republik durch Verkehrswege, Markt und Schule."],
    ["Vichy France and the Jews: Second Edition","Marrus u. a.",1995,"Stanford University Press","https://doi.org/10.1515/9781503618831","Das Vichy-Regime war aktiv und aus eigenem Antrieb an der Verfolgung und Deportation der Juden in Frankreich beteiligt."],
    ["Vichy : an ever-present past","Conan u. a.",1998,"University Press of New England","https://openalex.org/W581981779","Die französische Vichy-Erinnerung ist zu einer obsessiven Gegenwart geworden, die das Recht auf Vergessen verdrängt."],
    ["The myth of absolutism : change and continuity in early modern European monarchy","Henshall",1992,"Longman","https://openalex.org/W643782374","Der französische „Absolutismus“ war kein unbeschränkter Despotismus im Gegensatz zum konstitutionellen England, sondern ein Mythos, hinter dem sich eine viel komplexere und mit England vergleichbare Herrschaftspraxis verbarg."],
    ["France since 1945","Gildéa",1996,"Oxford University Press","https://openalex.org/W1562970434","Die französische Geschichte seit 1945 ist geprägt vom Ringen um nationale Größe, politische Stabilität und Identität angesichts von Besatzungserbe, Dekolonisation und europäischer Integration."]
  ],
  "grossbritannien": [
    ["Großbritannien 1500–2000","Wende",2001,"Oldenbourg (Oldenbourg Grundriss der Geschichte 32)","https://doi.org/10.1524/9783486701302","Thematische Längsschnitte zu Wirtschaft, Verfassung, Religion, Europa und Empire erschließen Aufstieg und Abstieg der britischen Weltmacht."],
    ["Geschichte Großbritanniens im 20. Jahrhundert","Brüggemeier",2010,"C.H. Beck","https://www.inlibra.com/en/document/view/detail/uuid/9db4030f-3c29-3a81-97ef-0ec204ca1cab","Gesamtdarstellung Großbritanniens von 1900 (Tod Königin Viktorias) bis zur Jahrhundertwende, die die Vielfalt der britischen Geschichte betont."],
    ["Conquered England","Garnett",2007,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780198207931.001.0001","Die offizielle, fabrizierte Kontinuitätsgeschichte der normannischen Eroberung schuf eine neue Gesellschafts- und Besitzordnung in England und prägte deren weitere Entwicklung bis zum Common Law."],
    ["The Ideological Origins of the British Empire","Armitage",2000,"Cambridge University Press","https://doi.org/10.1017/cbo9780511755965","Britische Staatsbildung und Empire-Bildung waren durch eine gemeinsame Ideologie protestantischer, kommerzieller und maritimer Freiheit verbunden."],
    ["Was the Glorious Revolution a Constitutional Watershed?","Cox",2012,"The Journal of Economic History","https://doi.org/10.1017/s0022050712000307","Die Glorreiche Revolution war trotz älterer Vorläufer ein verfassungspolitischer Wendepunkt für Englands Staatsfinanzen."],
    ["Childhood and Child Labour in the British Industrial Revolution","Humphries",2010,"Cambridge University Press","https://doi.org/10.1017/cbo9780511780455","Kinderarbeit nahm in der Industriellen Revolution zu, getrieben von Technik und Arbeitsteilung, aber auch von familiären Notlagen in einer Zeit hoher Sterblichkeit und Fruchtbarkeit."],
    ["Legacies of British Slave-Ownership: Colonial Slavery and the Formation of Victorian Britain","Hall u. a.",2014,"Cambridge University Press","https://doi.org/10.1017/cbo9781139626958","Kolonialer Sklavenbesitz und die Entschädigungsgelder prägten die Entstehung des modernen viktorianischen Großbritannien weit über die Kolonien hinaus."],
    ["The British Empire, 1870-1914: A Waste of Money?","Offer",1993,"The Economic History Review","https://doi.org/10.1111/j.1468-0289.1993.tb01331.x","Das britische Empire war vor 1914 wirtschaftlich keineswegs die Geldverschwendung, als die es eine verbreitete Forschungstradition darstellte."],
    ["War and Social History: Britain and the Home Front during the Second World War","Harris",1992,"Contemporary European History","https://doi.org/10.1017/s096077730000504x","Das Bild des Krieges als Zeit nationaler Einheit und Geburtsstunde des Wohlfahrtsstaates ist zugunsten von Konflikt und langfristigen europäischen Trends zu relativieren."],
    ["Deindustrialisation and ‘Thatcherism’: moral economy and unintended consequences","Tomlinson",2021,"Contemporary British History","https://doi.org/10.1080/13619462.2021.1972416","Der industrielle Arbeitsplatzverlust unter Thatcher war nicht geplant, wurde aber nachträglich moralisch den Arbeitern und Gewerkschaften zugeschrieben."]
  ],
  "italien": [
    ["Italien, 1789 bis zur Gegenwart","Stübler",1986,"De Gruyter (Akademie-Verlag)","https://doi.org/10.1515/9783112536742","Deutschsprachige Gesamtdarstellung der italienischen Geschichte von der Französischen Revolution bis in die Gegenwart der 1980er Jahre."],
    ["A Companion to Italian Constitutional History (1804–1938): The House of Savoy and the Making of the Nation-State","Armenteros & Ungari (Hrsg.)",2023,"Brill","https://www.degruyterbrill.com/document/isbn/9789004537316/html","Untersucht die Rolle des Hauses Savoyen beim Aufbau des italienischen Nationalstaats – vom Risorgimento bis zum Ende der Monarchie nach dem Konflikt mit dem Faschismus."],
    ["The Italian City-State","Jones",1997,"OpenAlex","https://doi.org/10.1093/oso/9780198225850.001.0001","Die italienischen Stadtstaaten entstanden aus dem Zusammenwirken antiker aristokratisch-städtischer und mittelalterlich-kaufmännischer Traditionen."],
    ["Italian city-states and financial evolution","Fratianni & Spinelli",2006,"European Review of Economic History","https://doi.org/10.1017/s1361491606001754","Genua, Venedig und Florenz waren frühe Finanzinnovatoren, deren Neuerungen in einer langen Finanzevolution aufgingen und dabei ihre Herkunft verloren."],
    ["The Art of the Network: Strategic Interaction and Patronage in Renaissance Florence","McLean",2007,"Duke University Press","https://doi.org/10.1215/9780822390367","Im Florenz der Renaissance musste man erst vernetzt sein, um unabhängig zu werden; Patronagebriefe zeigen die Entstehung eines modernen Selbst."],
    ["Italy’s Growth and Decline, 1861–2011","Felice & Vecchi",2015,"The Journal of Interdisciplinary History","https://doi.org/10.1162/jinh_a_00757","Italiens langfristiger Wachstumserfolg ist seit den 1990er Jahren in einen Niedergang umgeschlagen, verschärft durch die ausbleibende Konvergenz des Südens."],
    ["The Culture of Consent: Mass Organisation of Leisure in Fascist Italy","de Grazia",1981,"Cambridge University Press","https://doi.org/10.1017/cbo9780511528972","Über die Freizeitorganisation Dopolavoro gestaltete das faschistische Regime die Öffentlichkeit um und band die Massen durch entpolitisierte Angebote."],
    ["Ordinary Violence in Mussolini's Italy","Ebner",2010,"Cambridge University Press","https://doi.org/10.1017/cbo9780511778728","Politische Gewalt war zentral für die faschistische Herrschaft in Italien, die die Gesellschaft durch alltägliche Repression tief durchdrang."],
    ["Fascism in Popular Memory: The Cultural Experience of the Turin Working Class","Passerini",1987,"Cambridge University Press","https://doi.org/10.1017/cbo9780511753213","Die Erinnerung der Turiner Arbeiterschaft an den Faschismus ist ambivalent und verbindet alltäglichen Widerstand mit Anpassung."],
    ["Fascist ModernitiesItaly, 1922-1945","Ben-Ghiat",2001,"University of California Press","https://doi.org/10.1525/california/9780520223639.001.0001","Der italienische Faschismus gewann Intellektuelle als Versprechen einer eigenen, national verwurzelten Moderne und prägte das Kulturleben über 1945 hinaus, auch wenn die Umformung der Gesellschaft misslang."],
    ["Between Hollywood and Moscow: The Italian Communists and the Challenge of Mass Culture, 1943–1991","Gundle",2000,"Duke University Press","https://doi.org/10.1215/9780822380344","Die italienischen Kommunisten verloren den kulturellen Wettstreit der Nachkriegsrepublik, weil die Anziehungskraft amerikanisierter Massen- und Konsumkultur ihre eigene Gegenkultur überwog."]
  ],
  "spanien": [
    ["Spanien nach Franco. Der Übergang von der Diktatur zur Demokratie 1975–1982","Bernecker & Collado Seidel (Hrsg.)",1993,"Oldenbourg","https://doi.org/10.1524/9783486703108","Sammelband zur spanischen Transición: dem Übergang von der Franco-Diktatur zur parlamentarischen Demokratie zwischen 1975 und 1982."],
    ["A Concise History of Spain","Phillips & Phillips",2010,"Cambridge University Press","https://doi.org/10.1017/CBO9780511780400","Überblick über die spanische Geschichte von der Vorgeschichte bis zur Gegenwart mit Fokus auf Kultur, Gesellschaft, Politik und Persönlichkeiten."],
    ["Islamic and Christian Spain in the Early Middle Ages: Second, revised edition","Glick",2005,"BRILL","https://doi.org/10.1163/9789047415589","Das christliche Spanien des Frühmittelalters wurde maßgeblich durch den Transfer von Wissen und Techniken aus dem islamischen al-Andalus geprägt."],
    ["Frontiers of Heresy: The Spanish Inquisition from the Basque Lands to Sicily","Monter",1990,"Cambridge University Press","https://doi.org/10.1017/cbo9780511523434","Die Inquisition an den Rändern der spanischen Monarchie war ein vielseitiges Herrschaftsinstrument der Krone mit anderen Verfolgungsschwerpunkten als in Kastilien."],
    ["Bargaining for Absolutism: A Spanish Path to Nation-State and Empire Building","Irigoin & Grafe",2008,"Hispanic American Historical Review","https://doi.org/10.1215/00182168-2007-117","Die spanische Monarchie beruhte auf einem ausgehandelten, fiskalisch dezentralen Arrangement, dessen Zusammenbruch 1808 die Instabilität des 19. Jahrhunderts auslöste."],
    ["The decline of Spain (1500-1850): conjectural estimates","Álvarez Nogal & Prados de la Escosura",2007,"European Review of Economic History","https://doi.org/10.1017/s1361491607002043","Spanien war zur Zeit seiner imperialen Expansion relativ wohlhabend; sein wirtschaftlicher Niedergang begann im 17. Jahrhundert und verschärfte sich im frühen 19. Jahrhundert."],
    ["Why Isn't the Whole of Spain Industrialized? New Economic Geography and Early Industrialization, 1797–1910","Rosés",2003,"The Journal of Economic History","https://doi.org/10.1017/s0022050703002511","Die ungleiche regionale Industrialisierung Spaniens im 19. Jahrhundert erklärt sich aus Faktorausstattung und Agglomerationseffekten."],
    ["The Spanish Republic and Civil War","Casanova",2010,"Cambridge University Press","https://doi.org/10.1017/cbo9780511763137","Der Spanische Bürgerkrieg entstand aus den tiefen gesellschaftlichen Konflikten der Republik und wurde durch die internationale Lage zugunsten der Diktatur entschieden."],
    ["Symbol and Ritual in the New Spain: The Transition to Democracy after Franco","Edles",1998,"Cambridge University Press","https://doi.org/10.1017/cbo9780511557774","Der Erfolg der spanischen Transition beruhte wesentlich auf einem neuen gemeinsamen Symbolsystem, das den Elitenkonsens trug."],
    ["The Politics of History and Memory in Democratic Spain","Boyd",2008,"The Annals of the American Academy of Political and Social Science","https://doi.org/10.1177/0002716207312760","Der Umgang mit Bürgerkrieg und Franco-Diktatur wandelte sich in Spanien vom konsensualen Schweigen der Transition zur Erinnerungspolitik mit dem Gesetz von 2007."]
  ],
  "russland": [
    ["Geschichte Russlands. Vom Mittelalter bis zur Oktoberrevolution","Hildermeier",2013,"C.H. Beck","https://www.perlentaucher.de/buch/manfred-hildermeier/geschichte-russlands.html","Umfassende Gesamtdarstellung von der Kiewer Rus bis 1917; Leitfrage ist die Rückständigkeit Russlands gegenüber Westeuropa."],
    ["Rußland als Vielvölkerreich. Entstehung – Geschichte – Zerfall","Kappeler",1992,"C.H. Beck","https://search.worldcat.org/search?q=Kappeler+Russland+als+Vielv%C3%B6lkerreich","Schlüsselwerk, das Russland als multiethnisches Imperium deutet und dessen Entstehung, Geschichte und Zerfall nachzeichnet."],
    ["Reimagining Europe: Kievan Rus' in the Medieval World","Raffensperger",2012,"Harvard University Press","https://doi.org/10.4159/harvard.9780674065468","Die Kiewer Rus' war Teil des mittelalterlichen Europa; die scharfe Trennung zwischen Ost und West ist eine spätere Konstruktion."],
    ["The Russian Empire 1450-1801","Kollmann",2017,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780199280513.001.0001","Das frühneuzeitliche Russische Reich herrschte durch minimale zentrale Ansprüche bei Duldung lokaler Vielfalt und schuf so eine dauerhafte imperiale Ordnung."],
    ["The Economic Effects of the Abolition of Serfdom: Evidence from the Russian Empire","Markevich & Zhuravskaya",2018,"American Economic Review","https://doi.org/10.1257/aer.20160144","Die Bauernbefreiung von 1861 steigerte die wirtschaftliche Leistung Russlands spürbar, ihre Wirkung wurde aber durch die Gemeindeverfassung begrenzt."],
    ["Red Petrograd: Revolution in the Factories, 1917–1918","Smith",1983,"Cambridge University Press","https://doi.org/10.1017/cbo9780511562952","Die Russische Revolution wurde in den Petrograder Fabriken als Kampf um Arbeiterkontrolle und betriebliche Demokratie ausgetragen."],
    ["Everyday Stalinism: Ordinary Life in Extraordinary Times: Soviet Russia in the 1930s","Fitzpatrick",1999,"OpenAlex","https://doi.org/10.1093/oso/9780195050004.001.0001","Unter Stalin versuchten gewöhnliche Stadtbewohner, unter Mangel, Bürokratie und Terror ein normales Leben zu führen, vor allem durch Beziehungen und Improvisation."],
    ["The Political Economy of Stalinism: Evidence from the Soviet Secret Archives","Gregory",2003,"Cambridge University Press","https://doi.org/10.1017/cbo9780511615856","Das Scheitern der sowjetischen Planwirtschaft lag im System selbst begründet, nicht in den Fehlern einzelner Führer."],
    ["Nationalist Mobilization and the Collapse of the Soviet State","Beissinger",2002,"Cambridge University Press","https://doi.org/10.1017/cbo9780511613593","Eine sich selbst verstärkende Welle nationalistischer Mobilisierung brachte die Sowjetunion zum Einsturz."],
    ["The Great Patriotic War as myth and memory","Tumarkin",2003,"European Review","https://doi.org/10.1017/s1062798703000504","Die Erinnerung an den Großen Vaterländischen Krieg wandelte sich vom verdrängten Trauma zum staatlichen Kult und bleibt eine zentrale Quelle russischer Identität."]
  ],
  "polen": [
    ["Geschichte Polens im 20. Jahrhundert","Borodziej",2010,"C.H. Beck","https://www.perlentaucher.de/buch/wlodzimierz-borodziej/geschichte-polens-im-20-jahrhundert.html","Polens Geschichte 1890–2004 von der Teilungszeit bis zum EU-Beitritt – bewusst jenseits der klassischen Opfererzählung und im gesamteuropäischen Kontext."],
    ["A Concise History of Poland (3. Aufl.)","Lukowski & Zawadzki",2019,"Cambridge University Press","https://doi.org/10.1017/9781108333993","Englischsprachiges Standard-Überblickswerk zur polnischen Geschichte von den Anfängen bis zur Gegenwart."],
    ["Jews in Poland-Lithuania in the Eighteenth Century: A Genealogy of Modernity","Hundert",2004,"University of California Press","https://doi.org/10.1525/9780520940321","Die Juden der polnisch-litauischen Adelsrepublik entwickelten eine eigene, nicht verwestlichte Form der Modernität, die die jüdische Identität der Mehrheit prägte."],
    ["Emancipation of the Polish Peasantry","Kieniewicz",1969,"University of Chicago Press","https://doi.org/10.7208/chicago/9780226435268.001.0001","Die Bauernbefreiung im geteilten Polen war wirtschaftlich bedingt, aber eng mit dem nationalen Unabhängigkeitskampf verflochten."],
    ["How history matters for student performance. lessons from the Partitions of Poland","Bukowski",2018,"Journal of Comparative Economics","https://doi.org/10.1016/j.jce.2018.10.007","Die Schulpolitik der Teilungsmächte prägt über soziale Normen bis heute die Bildungsergebnisse in Polen."],
    ["Neighbors: The Destruction of the Jewish Community in Jedwabne, Poland","Gross",2001,"Princeton University Press","https://doi.org/10.1515/9781400843251","Das Massaker von Jedwabne wurde von polnischen Nachbarn verübt und zeigt, dass polnische und jüdische Schicksale im Zweiten Weltkrieg nur gemeinsam verstanden werden können."],
    ["“To Resolve the Ukrainian Problem Once and for All”: The Ethnic Cleansing of Ukrainians in Poland, 1943–1947","Snyder",1999,"Journal of Cold War Studies","https://doi.org/10.1162/15203979952559531","Die ethnisch homogene polnische Nachkriegsordnung entstand durch Gewalt und Zwangsumsiedlungen unter sowjetischer Grenzziehung."],
    ["Does State Repression Spark Protests? Evidence from Secret Police Surveillance in Communist Poland","Hager & Krakowski",2021,"American Political Science Review","https://doi.org/10.1017/s0003055421000770","Geheimpolizeiliche Überwachung im kommunistischen Polen förderte paradoxerweise den offenen Protest gegen das Regime."],
    ["Defending the “Good Name” of the Polish Nation: Politics of History as a Battlefield in Poland, 2015–18","Hackmann",2018,"Journal of Genocide Research","https://doi.org/10.1080/14623528.2018.1528742","Seit 2015 ist die polnische Erinnerung an den Zweiten Weltkrieg zu einem politischen Schlachtfeld geworden, auf dem die Regierung ein heroisches Nationalbild durchsetzen will."],
    ["The Oxford History of Poland-Lithuania: Volume I: The Making of the Polish-Lithuanian Union, 1385-1569","Frost",2015,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780198208693.001.0001","Die polnisch-litauische Union war kein gescheitertes Gebilde, sondern ein über Jahrhunderte erfolgreiches Modell eines zusammengesetzten, republikanisch verfassten Staates."],
    ["The Partitions of Poland 1772, 1793, 1795","Lukowski",2014,"Routledge","https://doi.org/10.4324/9781315841793","Die Teilungen Polens lassen sich nur im Zusammenhang der europäischen Großmachtdiplomatie des 18. Jahrhunderts verstehen, die einen der größten Staaten Europas auslöschte."]
  ],
  "oesterreich": [
    ["Österreichische Geschichte. Von der Urgeschichte bis zur Gegenwart","Bruckmüller",2019,"Böhlau","https://www.deutsche-digitale-bibliothek.de/item/MFYHFMLGMTJMJALS5PBUJTZV2VIGEAX4","Einbändige Gesamtdarstellung der Geschichte Österreichs von der Urgeschichte bis heute durch einen der renommiertesten Historiker des Landes."],
    ["The Habsburg Empire: A New History","Judson",2016,"Belknap Press of Harvard University Press","https://search.worldcat.org/search?q=Judson+The+Habsburg+Empire+A+New+History","Neue Gesamtdarstellung des Habsburgerreichs, die dessen Geschichte jenseits nationaler Meistererzählungen neu deutet."],
    ["Nutrition and Economic Development in the Eighteenth-Century Habsburg Monarchy: An Anthropometric History","Komlos",1989,"Princeton University Press","https://doi.org/10.1515/9781400860388","Eine durch Bevölkerungsdruck ausgelöste Ernährungskrise des 18. Jahrhunderts trieb die Habsburgermonarchie zu Reformen, die ihre Industrialisierung einleiteten."],
    ["Patterns of growth and stagnation in the late nineteenth century Habsburg economy","Schulze",2000,"European Review of Economic History","https://doi.org/10.1017/s1361491600000095","Kapitalflüsse zwischen den Reichshälften erklären, warum Österreich nach 1873 stagnierte, während Ungarn seine erste Industrialisierungswelle erlebte."],
    ["Nationalist Politics and the Dynamics of State and Civil Society in the Habsburg Monarchy, 1867–1914","Cohen",2007,"Central European History","https://doi.org/10.1017/s0008938907000532","Cohen stellt das Bild der Habsburgermonarchie als schon vor 1914 gescheiterter Staat infrage und untersucht das Zusammenspiel von Staat, Zivilgesellschaft und nationaler Politik."],
    ["The Jews of Vienna in the Age of Franz Joseph","Wistrich",1989,"Littman Library of Jewish Civilization","https://doi.org/10.2307/j.ctv1rmk7c","Die Identitätskonflikte der jüdischen Intelligenz machten das Wien Franz Josephs zum Schauplatz einer der folgenreichsten geistigen Umwälzungen der Moderne."],
    ["Black Vienna: The Radical Right in the Red City, 1918-1938","Wasserman",2014,"Cornell University Press","https://doi.org/10.7591/cornell/9780801452871.001.0001","Scheinbar unpolitische konservative Wiener Intellektuelle trugen entscheidend zum Untergang der Ersten Republik und zum Weg in Austrofaschismus und Anschluss bei."],
    ["Commemorating the past: the discursive construction of official narratives about the `Rebirth of the Second Austrian Republic'","Wodak & de Cillia",2007,"Discourse & Communication","https://doi.org/10.1177/1750481307079206","Die offizielle Gedenkrhetorik der Zweiten Republik konstruiert durch die Metapher der „Wiedergeburt“ einen Gründungsmythos österreichischer Unschuld."],
    ["A Concise History of Austria","Beller",2007,"Cambridge University Press","https://doi.org/10.1017/cbo9780511989940","Österreichs Geschichte ist eine Abfolge tiefgreifender Verwandlungen ohne einfache nationale Erzählung und gerade deshalb exemplarisch für Europa."],
    ["Austria 1867–1955","Boyer",2022,"OpenAlex","https://doi.org/10.1093/oso/9780198221296.001.0001","Die Geschichte Österreichs von 1867 bis 1955 ist ein langer, durch Krieg und NS-Herrschaft unterbrochener Prozess demokratischer Nationsbildung, der in der stabilen politischen Kultur der Zweiten Republik mündete."],
    ["Austrofascism: Revisiting the ‘Authoritarian State’ 40 Years On","Thorpe",2010,"Journal of Contemporary History","https://doi.org/10.1177/0022009409356916","Das Dollfuß-Schuschnigg-Regime war kein bloß autoritärer Ständestaat, sondern muss als Spielart des europäischen Faschismus verstanden werden."]
  ],
  "usa": [
    ["Geschichte der USA","Berg",2013,"Oldenbourg (Oldenbourg Grundriss der Geschichte)","https://doi.org/10.1524/9783486737417","Knapper Überblick über die klassischen Themen der US-Geschichte: Indigene, Westexpansion, Sklaverei, Einwanderung und Aufstieg zur Weltmacht."],
    ["Die USA im 20. Jahrhundert","Adams & Berg",2008,"Oldenbourg (Oldenbourg Grundriss der Geschichte)","https://doi.org/10.1524/9783486701111","Entwicklung von Politik, Wirtschaft und Gesellschaft der USA im 20. Jahrhundert in fünf chronologischen Kapiteln bis in die Zeit nach 1960."],
    ["The Rise and Fall of Indentured Servitude in the Americas: An Economic Analysis","Galenson",1984,"The Journal of Economic History","https://doi.org/10.1017/s002205070003134x","Aufstieg, Niedergang und Wiederkehr der Schuldknechtschaft in Amerika lassen sich aus wechselnden ökonomischen Bedingungen der Arbeitsmigration erklären, insbesondere aus der Konkurrenz zur Sklavenarbeit."],
    ["Inventive Activity in Early Industrial America: Evidence From Patent Records, 1790–1846","Sokoloff",1988,"The Journal of Economic History","https://doi.org/10.1017/s002205070000663x","Die Erfindertätigkeit im frühindustriellen Amerika wurde maßgeblich durch die Ausweitung der Märkte angetrieben."],
    ["A Peculiar Population: The Nutrition, Health, and Mortality of American Slaves from Childhood to Maturity","Steckel",1986,"The Journal of Economic History","https://doi.org/10.1017/s0022050700046842","Die Ernährung Versklavter in den USA war stark altersabhängig: extrem schlecht in der Kindheit, gut im arbeitsfähigen Alter."],
    ["One Kind of Freedom: The Economic Consequences of Emancipation","Ransom & Sutch",2001,"Cambridge University Press","https://doi.org/10.1017/cbo9780511812385","Die nach der Emanzipation entstandenen Institutionen des Südens brachten Schwarzen begrenzte Gewinne, verhinderten aber weiteren Aufstieg und hemmten die Entwicklung der Region."],
    ["Empires, Exceptions, and Anglo-Saxons: Race and Rule between the British and United States Empires, 1880-1910","Kramer",2002,"Journal of American History","https://doi.org/10.2307/2700600","Der US-Imperialismus um 1900 war keine amerikanische Ausnahme, sondern eng mit britischem Imperialdenken und angelsächsischen Rassenvorstellungen verflochten."],
    ["America's Graduation from High School: The Evolution and Spread of Secondary Schooling in the Twentieth Century","Goldin",1998,"The Journal of Economic History","https://doi.org/10.1017/s0022050700020544","Die „High-School-Bewegung“ machte die USA im frühen 20. Jahrhundert zum Vorreiter der Massenbildung, getragen von hohen Bildungserträgen und lokaler Staatlichkeit."],
    ["New Deal Policies and the Persistence of the Great Depression: A General Equilibrium Analysis","Cole & Ohanian",2004,"Journal of Political Economy","https://doi.org/10.1086/421169","Die wettbewerbsbeschränkende Politik des New Deal trug wesentlich dazu bei, die Große Depression zu verlängern."],
    ["Why Mass Incarceration Matters: Rethinking Crisis, Decline, and Transformation in Postwar American History","Thompson",2010,"Journal of American History","https://doi.org/10.1093/jahist/97.3.703","Die Masseninhaftierung ist ein zentraler, rassistisch geprägter Faktor der US-Nachkriegsgeschichte, der Wirtschaft, Gesellschaft und Politik umgeformt hat."]
  ],
  "china": [
    ["Die Volksrepublik China","Mühlhahn",2017,"De Gruyter Oldenbourg (Oldenbourg Grundriss der Geschichte 44)","https://doi.org/10.1515/9783110355321","Lehrbuch zur Geschichte der Volksrepublik, das in die Forschungsdebatten zu Innen- und Außenpolitik, Gesellschaft, Wirtschaft und Kultur einführt."],
    ["Geschichte Chinas 1279–1949","Dabringhaus",2015,"De Gruyter Oldenbourg (Oldenbourg Grundriss der Geschichte 35)","https://doi.org/10.1515/9783486781137","700 Jahre chinesischer Geschichte von der Yuan-Dynastie bis zur Machtübernahme Maos."],
    ["The Archaeology of Early China: From Prehistory to the Han Dynasty","Shelach-Lavi",2015,"Cambridge University Press","https://doi.org/10.1017/cbo9781139022682","Die frühe chinesische Zivilisation entstand nicht nur am Gelben Fluss, sondern aus vielfältigen regionalen Kulturen und deren Austausch."],
    ["The Troubled Empire: China in the Yuan and Ming Dynasties","Brook",2010,"Harvard University Press","https://doi.org/10.4159/9780674056206","Klimaschwankungen der Kleinen Eiszeit prägten Aufstieg und Fall der Yuan- und Ming-Dynastie und damit Chinas Weg in die frühe Neuzeit."],
    ["Tigers, Rice, Silk, and Silt: Environment and Economy in Late Imperial South China","Marks",1998,"Cambridge University Press","https://doi.org/10.1017/cbo9780511511998","Bevölkerungswachstum und Kommerzialisierung veränderten die Umwelt Südchinas in der späten Kaiserzeit tiefgreifend."],
    ["The Great Divergence: China, Europe, and the Making of the Modern World Economy","Pomeranz",2000,"Princeton University Press","https://doi.org/10.1515/9780691217192","Nicht kulturelle oder institutionelle Überlegenheit, sondern Kohle und koloniale Ressourcen erklären, warum Europa und nicht China die Industrialisierung anführte."],
    ["China, Europe, and the Great Divergence: A Study in Historical National Accounting, 980–1850","Broadberry u. a.",2018,"The Journal of Economic History","https://doi.org/10.1017/s0022050718000529","Neue BIP-Schätzungen zeigen, dass China schon vor 1750 hinter Europa zurückfiel, aber später als traditionell angenommen."],
    ["Opium RegimesChina, Britain, and Japan, 1839-1952","Brook & Wakabayashi",2000,"University of California Press","https://doi.org/10.1525/california/9780520220096.001.0001","Das Geflecht aus Handel, Sucht und staatlicher Intervention rund um Opium hat Ostasien tiefer geprägt als jede andere Ware."],
    ["The Tragedy of the Nomenklatura: Career Incentives and Political Radicalism during China's Great Leap Famine","Kung & Chen",2011,"American Political Science Review","https://doi.org/10.1017/s0003055410000626","Karrierestreben ehrgeiziger Parteifunktionäre verschärfte die Hungersnot des Großen Sprungs nach vorn erheblich."],
    ["The Impact of the Cultural Revolution on Trends in Educational Attainment in the People's Republic of China","Deng & Treiman",1997,"American Journal of Sociology","https://doi.org/10.1086/231212","Die Kulturrevolution ebnete durch massive Staatsintervention die Bildungsvorteile privilegierter Herkunftsfamilien weitgehend ein."]
  ],
  "japan": [
    ["Das moderne Japan 1868–1952","Krebs",2009,"Oldenbourg (Oldenbourg Grundriss der Geschichte 36)","https://doi.org/10.1524/9783486700893","Von der späten Shogunatszeit über Meiji-Modernisierung und Aufstieg zur Großmacht bis zum demokratischen Neubeginn nach dem Zweiten Weltkrieg."],
    ["Geschichte Japans. Von 1800 bis zur Gegenwart (3. Aufl.)","Zöllner",2013,"Ferdinand Schöningh (UTB)","https://www.deutsche-digitale-bibliothek.de/item/4AYXKG6AYKO4MHIBHW73Z7QTOZG4J5ZV","Einführung in die letzten 200 Jahre japanischer Geschichte, die Mentalität und Wechselwirkungen von Politik, Wirtschaft, Gesellschaft und Kultur einbezieht."],
    ["Heian Japan, Centers and Peripheries","Adolphson u. a.",2017,"University of Hawaii Press","https://doi.org/10.1515/9780824862817","Die frühe Heian-Zeit war geprägt vom Spannungsverhältnis zwischen der Konsolidierung höfischer Macht im Zentrum und Herausforderungen aus der Peripherie."],
    ["State and Diplomacy in Early Modern Japan: Asia in the Development of the Tokugawa Bakufu","Toby",1984,"Princeton University Press","https://doi.org/10.1515/9781400857227","Die Tokugawa nutzten gezielte Diplomatie in Asien zur Legitimation und Sicherung ihrer Herrschaft – von völliger Isolation kann keine Rede sein."],
    ["Japan's Modern Myths: Ideology in the Late Meiji Period","Gluck",1985,"Princeton University Press","https://doi.org/10.1515/9780691232676","Die Staatsideologie des kaiserlichen Japan entstand nicht als geschlossenes Programm von oben, sondern aus einem vielstimmigen, widersprüchlichen Diskurs."],
    ["Success Illgotten? The Role of Meiji Militarism in Japan's Technological Progress","Yamamura",1977,"The Journal of Economic History","https://doi.org/10.1017/s0022050700096777","Der Meiji-Militarismus war über Rüstungsbetriebe ein wichtiger Motor des technologischen Fortschritts und der raschen Industrialisierung Japans."],
    ["Railroad Expansion and Industrialization: Evidence from Meiji Japan","Tang",2014,"The Journal of Economic History","https://doi.org/10.1017/s002205071400062x","Der Eisenbahnbau trieb die Industrialisierung der Meiji-Zeit voran, indem er Märkte erweiterte und Investitionen anregte."],
    ["Standards of Living in Colonial Korea: Did the Masses Become Worse Off or Better Off Under Japanese Rule?","Kimura",1993,"The Journal of Economic History","https://doi.org/10.1017/s0022050700013516","Die Bilanz der japanischen Kolonialherrschaft in Korea für den Lebensstandard ist gemischt, fällt nach Gesundheits- und Bildungsindikatoren aber positiv aus."],
    ["Disputes in Japan over the Japanese Military “Comfort Women” System and Its Perception in History","Hayashi",2008,"The Annals of the American Academy of Political and Social Science","https://doi.org/10.1177/0002716208314191","Der Streit um die „Trostfrauen“ zeigt den Konflikt zwischen gesicherter historischer Forschung und nationalistischem Geschichtsrevisionismus in Japan."],
    ["Altered States: The United States And Japan Since The Occupation","Schaller",1997,"OpenAlex","https://doi.org/10.1093/oso/9780195069167.001.0001","Japans staatlich gelenkte, exportorientierte Nachkriegswirtschaft ist wesentlich ein Produkt amerikanischer Besatzungs- und Kalter-Kriegs-Politik."]
  ],
  "indien": [
    ["Indische Geschichte bis 1750","Kulke",2005,"Oldenbourg (Oldenbourg Grundriss der Geschichte)","https://doi.org/10.1524/9783486701197","Darstellung der indischen Geschichte vom frühen Indien (ca. 7000 v. Chr.) über Altertum und Delhi-Sultanat bis zum Zeitalter der Mogulherrschaft."],
    ["Das moderne Indien 1498 bis 2004","Lütt",2012,"Oldenbourg (Oldenbourg Grundriss der Geschichte 40)","https://doi.org/10.1524/9783486715118","Wie Indien zur britischen Kolonie wurde und sich durch die Unabhängigkeitsbewegung unter Gandhi befreite – bis in die Gegenwart."],
    ["Fluvial landscapes of the Harappan civilization","Giosan u. a.",2012,"Proceedings of the National Academy of Sciences","https://doi.org/10.1073/pnas.1112743109","Der Niedergang der Harappa-Städte lässt sich durch nachlassende Monsunniederschläge und hydroklimatischen Stress auf die Landwirtschaft erklären."],
    ["The Trading World of Asia and the English East India Company 1660–1760","Chaudhuri",1978,"Cambridge University Press","https://doi.org/10.1017/cbo9780511563263","Die Ostindien-Kompanie war vor der Kolonialherrschaft ein in die asiatische Handelswelt eingebettetes Unternehmen, dessen Geschäftspraxis sich quantitativ rekonstruieren lässt."],
    ["An Economic History of Early Modern India","Roy",2013,"Routledge","https://doi.org/10.4324/9780203380918","Indiens 18. Jahrhundert ist vor allem als Zeit wirtschaftlicher Umbrüche durch Europahandel und Zerfall des Mogulreichs zu verstehen, nicht nur als Vorgeschichte der Kolonialzeit."],
    ["De-industrialization in India in the nineteenth century: Some theoretical implications","Bagchi",1976,"The Journal of Development Studies","https://doi.org/10.1080/00220387608421565","Die Einbindung Indiens in den Weltmarkt unter Kolonialherrschaft führte im 19. Jahrhundert zu realer Deindustrialisierung."],
    ["History, Institutions, and Economic Performance: The Legacy of Colonial Land Tenure Systems in India","Banerjee & Iyer",2005,"American Economic Review","https://doi.org/10.1257/0002828054825574","Die koloniale Bodenordnung prägt die wirtschaftliche Leistungsfähigkeit indischer Regionen bis in die Gegenwart."],
    ["colonialism, nationalism, and colonialized women: the contest in India","Chatterjee",1989,"American Ethnologist","https://doi.org/10.1525/ae.1989.16.4.02a00020","Der indische Nationalismus beantwortete die koloniale Kritik mit einem neuen Patriarchat, das Frauen zum Symbol der modernen Nation machte."],
    ["Remembering Partition: Violence, Nationalism and History in India","Pandey",2001,"Cambridge University Press","https://doi.org/10.1017/cbo9780511613173","Die Erinnerung an die Gewalt der Teilung wurde im Dienst nationaler Einheit geformt und verdrängt, was eine kritische Geschichtsschreibung offenlegen muss."],
    ["The Spoils of Partition: Bengal and India, 1947–1967","Chatterji",2007,"Cambridge University Press","https://doi.org/10.1017/cbo9780511497384","Die Teilung Bengalens brachte statt erhoffter Vorteile Massenflucht und eine unerwartete Umgestaltung der Politik Bengalens und Indiens."]
  ],
  "aegypten": [
    ["The Cambridge History of Egypt, Vol. 2: Modern Egypt, from 1517 to the End of the Twentieth Century","Daly (Hrsg.)",1998,"Cambridge University Press","https://doi.org/10.1017/CHOL9780521472111","Mehrautorenwerk zur Geschichte Ägyptens von der osmanischen Eroberung bis zum Ende des 20. Jahrhunderts, u. a. zu britischer Besatzung und Republik."],
    ["A History of Egypt: From the Arab Conquest to the Present (2. Aufl.)","Al-Sayyid Marsot",2007,"Cambridge University Press","https://doi.org/10.1017/CBO9780511607578","Kompakter Überblick über die ägyptische Geschichte von der arabischen Eroberung bis zur Gegenwart."],
    ["Ancient Egypt: A Social History","Trigger u. a.",1983,"Cambridge University Press","https://doi.org/10.1017/cbo9780511607868","Das pharaonische Ägypten wird als Ergebnis langfristigen sozialen und wirtschaftlichen Wandels im Niltal verständlich, nicht nur als Abfolge von Herrschern und Monumenten."],
    ["Land and Power in Ptolemaic Egypt: The Structure of Land Tenure","Manning",2003,"Cambridge University Press","https://doi.org/10.1017/cbo9780511482847","Die Ptolemäer herrschten nicht despotisch-zentralistisch, sondern in ständiger Aushandlung mit lokal verankerten Strukturen des Landbesitzes."],
    ["The Demography of Roman Egypt","Bagnall u. a.",1994,"Cambridge University Press","https://doi.org/10.1017/cbo9780511584053","Die Zensuspapyri des römischen Ägypten erlauben die Rekonstruktion einer antiken Mittelmeerbevölkerung mit modernen demografischen Methoden."],
    ["A model of demographic and economic change in Roman Egypt after the Antonine plague","Scheidel",2002,"Journal of Roman Archaeology","https://doi.org/10.1017/s1047759400013854","Die Antoninische Pest veränderte über den Bevölkerungsverlust die Wirtschaft des römischen Ägypten: Land verlor an Wert, Arbeit gewann."],
    ["Nature and Empire in Ottoman Egypt: An Environmental History","Mikhail",2011,"Cambridge University Press","https://doi.org/10.1017/cbo9780511977220","Die osmanische Herrschaft über Ägypten beruhte auf der Verwaltung natürlicher Ressourcen, bei der lokale Bauern erheblichen Einfluss hatten."],
    ["Egypt in the Reign of Muhammad Ali","Marsot",1984,"Cambridge University Press","https://doi.org/10.1017/cbo9780511563478","Muhammad Alis Modernisierungs- und Expansionspolitik legte, trotz Widerstand Englands und der Osmanen, die Grundlagen des ägyptischen Nationalstaats."],
    ["Modernization and British Colonial Rule in Egypt, 1882-1914","Tignor",1967,"Princeton University Press","https://doi.org/10.1515/9781400876327","Die britische Besatzung modernisierte Ägypten aus imperialem Eigeninteresse und rief damit zugleich den Nationalismus hervor, der sie infrage stellte."],
    ["The Egypt of Nasser and Sadat: The Political Economy of Two Regimes","Waterbury",1983,"Princeton University Press","https://doi.org/10.1515/9781400857357","Der sozialistische Umbau Ägyptens unter Nasser und Sadat scheiterte am Zielkonflikt zwischen Reform und Kapitalbildung unter innerem und äußerem Druck."]
  ],
  "tuerkei": [
    ["Der Osmanische Staat 1300–1922","Kreiser",2008,"Oldenbourg (Oldenbourg Grundriss der Geschichte 30)","https://doi.org/10.1524/9783486701074","Überblick über die rund 600-jährige Geschichte des Osmanischen Staates mit Diskussion der zentralen Forschungsliteratur."],
    ["The Cambridge History of Turkey, Vol. 4: Turkey in the Modern World","Kasaba (Hrsg.)",2008,"Cambridge University Press","https://www.cambridge.org/core/books/cambridge-history-of-turkey/ADF782F75F1A17567890F5A2FE7938A9","Von den spätosmanischen Reformen über Jungtürken und Unabhängigkeitskrieg zur Republik – mit Themen wie Ideologie, Militär, kurdischer Nationalismus und Islamismus."],
    ["Between Two Worlds: The Construction of the Ottoman State","Kafadar",1995,"University of California Press","https://doi.org/10.1525/9780520918054","Der osmanische Staat entstand aus einem vielschichtigen Grenzmilieu, in dem unterschiedliche Identitäten zusammenwirkten, und nicht aus einem einzigen ideologischen Ursprung."],
    ["Empire of Difference: The Ottomans in Comparative Perspective","Barkey",2008,"Cambridge University Press","https://doi.org/10.1017/cbo9780511790645","Die Langlebigkeit des Osmanischen Reiches beruhte auf flexibler Aushandlung mit vielfältigen Eliten und Gruppen statt auf reiner Zentralgewalt."],
    ["The Climate of Rebellion in the Early Modern Ottoman Empire","White",2011,"Cambridge University Press","https://doi.org/10.1017/cbo9780511844058","Die Klimakrise der Kleinen Eiszeit untergrub die osmanische Ordnung des 16. Jahrhunderts und löste mit der Celali-Rebellion eine langanhaltende Krise aus."],
    ["Ottoman State Finances in European Perspective, 1500–1914","Karaman & Pamuk",2010,"The Journal of Economic History","https://doi.org/10.1017/s0022050710000550","Das Osmanische Reich fiel fiskalisch wegen dezentraler Steuererhebung hinter Europa zurück und holte erst im 19. Jahrhundert unter militärischem Druck auf."],
    ["“They Live in a State of Nomadism and Savagery”: The Late Ottoman Empire and the Post-Colonial Debate","Deringil",2003,"Comparative Studies in Society and History","https://doi.org/10.1017/s001041750300015x","Die spätosmanische Elite verband Modernisierung mit kolonialem Denken und behandelte die eigene Peripherie wie eine Kolonie."],
    ["From Empire to Republic: Turkish Nationalism and the Armenian Genocide","Akçam",2004,"Zed Books Ltd","https://doi.org/10.5040/9781350220263","Der Armenier-Genozid ist eng mit dem türkischen Nationalismus verknüpft, und seine Leugnung belastet die Demokratisierung der Türkei bis heute."],
    ["The paradox of Turkish nationalism and the construction of official identity","Kadıoğlu",1996,"Middle Eastern Studies","https://doi.org/10.1080/00263209608701110","Der türkische Nationalismus ist paradox: Er wollte westliche Moderne übernehmen und zugleich eine östlich-eigene Identität bewahren."],
    ["The Definition of a Peripheral Economy: Turkey 1923–1929","Keyder",1981,"Cambridge University Press","https://doi.org/10.1017/cbo9780511735844","Die frühe Türkische Republik wurde über Handels- und Kreditnetze als abhängige Peripherie in die kapitalistische Weltwirtschaft eingebunden."]
  ]
};
LAENDER.forEach(function (x) { x.f = FORSCHUNG_LAENDER[x.id] || []; });
// FORSCHUNG-ENDE
if (typeof module !== "undefined") module.exports = LAENDER;
