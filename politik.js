// Politische Geschichte: Themen quer durch die Epochen.
// n = Name, ov = Überblick, k = Kernbegriffe [Begriff, Erklärung],
// e = Meilensteine [Datum, Text, Epochen-id], f = Forschung (wird ergänzt)
var POLITIK = [
{
  id: "staatsformen", n: "Staatsformen und Herrschaft",
  ov: "Wer herrscht, und mit welchem Recht? Von Gottkönigen der frühen Hochkulturen über das mittelalterliche Lehnswesen bis zum modernen Verfassungsstaat haben sich Herrschaftsformen grundlegend gewandelt. Schon Aristoteles unterschied Herrschaft eines Einzelnen, weniger oder vieler.",
  k: [
    ["Monarchie", "Herrschaft eines Einzelnen, meist erblich; von der absoluten bis zur parlamentarischen Monarchie."],
    ["Aristokratie / Oligarchie", "Herrschaft weniger, etwa eines Adels oder einer reichen Oberschicht."],
    ["Republik", "Staat ohne Monarchen, dessen Ämter auf Zeit vergeben werden."],
    ["Theokratie", "Herrschaft, die sich direkt auf göttlichen Auftrag stützt."],
    ["Diktatur", "Unbeschränkte Herrschaft eines Einzelnen oder einer Gruppe ohne wirksame Kontrolle."],
    ["Föderalismus", "Aufteilung der Staatsgewalt zwischen Gesamtstaat und Gliedstaaten."]
  ],
  e: [
    ["ca. 3100 v. Chr.", "Ägypten: Der Pharao herrscht als göttlicher König.", "hochkulturen"],
    ["509 v. Chr.", "Rom vertreibt seine Könige und wird Republik.", "antike"],
    ["27 v. Chr.", "Augustus wandelt die Republik in eine verdeckte Monarchie (Prinzipat).", "antike"],
    ["9.–12. Jh.", "Lehnswesen: Herrschaft beruht auf persönlichen Treuebindungen.", "hochmittelalter"],
    ["1651", "Thomas Hobbes’ „Leviathan“ begründet den starken Staat aus einem Gesellschaftsvertrag.", "fruehe-neuzeit"],
    ["1661", "Ludwig XIV. regiert ohne Ersten Minister – Muster des Absolutismus.", "fruehe-neuzeit"],
    ["1787", "US-Verfassung: Bundesstaat mit Gewaltenteilung.", "revolutionen"],
    ["1918", "In Deutschland, Österreich und Russland enden die Monarchien.", "weltkriege"]
  ]
},
{
  id: "demokratie", n: "Geschichte der Demokratie",
  ov: "Die Demokratie entstand im antiken Athen als direkte Herrschaft der männlichen Bürger. Die moderne, repräsentative Demokratie wuchs seit dem 17. Jahrhundert aus Parlamentarismus, Aufklärung und Revolutionen. Das allgemeine Wahlrecht, auch für Frauen, setzte sich erst im 20. Jahrhundert durch.",
  k: [
    ["Direkte Demokratie", "Die Bürger entscheiden selbst in Versammlungen oder Abstimmungen."],
    ["Repräsentative Demokratie", "Gewählte Abgeordnete entscheiden stellvertretend für das Volk."],
    ["Volkssouveränität", "Alle Staatsgewalt geht vom Volk aus."],
    ["Gewaltenteilung", "Trennung von Gesetzgebung, Regierung und Rechtsprechung (Montesquieu)."],
    ["Allgemeines Wahlrecht", "Wahlrecht für alle erwachsenen Staatsbürger, unabhängig von Besitz, Geschlecht oder Herkunft."]
  ],
  e: [
    ["508/507 v. Chr.", "Reformen des Kleisthenes in Athen.", "antike"],
    ["1689", "Bill of Rights stärkt das englische Parlament.", "fruehe-neuzeit"],
    ["1748", "Montesquieu beschreibt in „Vom Geist der Gesetze“ die Gewaltenteilung.", "fruehe-neuzeit"],
    ["1776/1787", "Amerikanische Unabhängigkeit und Verfassung.", "fruehe-neuzeit"],
    ["1848/49", "Frankfurter Nationalversammlung: erstes gesamtdeutsches Parlament.", "revolutionen"],
    ["1893", "Neuseeland führt als erstes Land das Frauenwahlrecht auf nationaler Ebene ein.", "revolutionen"],
    ["1918/19", "Frauenwahlrecht in Deutschland; Weimarer Republik.", "weltkriege"],
    ["1949", "Grundgesetz der Bundesrepublik Deutschland.", "kalter-krieg"],
    ["1989–1991", "Demokratisierung Ostmitteleuropas nach dem Ende der kommunistischen Herrschaft.", "kalter-krieg"]
  ]
},
{
  id: "verfassung", n: "Verfassungen und Menschenrechte",
  ov: "Geschriebenes Recht begrenzt Herrschaft: von frühen Gesetzessammlungen über die Magna Carta bis zu modernen Verfassungen und internationalen Menschenrechtserklärungen. Die Idee, dass jeder Mensch unveräußerliche Rechte hat, setzte sich in der Aufklärung durch.",
  k: [
    ["Verfassung", "Grundordnung eines Staates, die Organe, Verfahren und Grundrechte festlegt."],
    ["Rechtsstaat", "Staat, dessen Handeln an Gesetze gebunden und gerichtlich überprüfbar ist."],
    ["Grundrechte", "Verfassungsrechtlich garantierte Rechte des Einzelnen gegenüber dem Staat."],
    ["Naturrecht", "Lehre von Rechten, die dem Menschen von Natur aus zustehen."],
    ["Habeas Corpus", "Schutz vor willkürlicher Verhaftung (England, 1679)."]
  ],
  e: [
    ["ca. 1754 v. Chr.", "Codex Hammurapi.", "hochkulturen"],
    ["529–534", "Corpus iuris civilis Justinians bewahrt das römische Recht.", "fruehmittelalter"],
    ["1215", "Magna Carta.", "hochmittelalter"],
    ["1689", "Bill of Rights.", "fruehe-neuzeit"],
    ["1776", "Virginia Declaration of Rights.", "fruehe-neuzeit"],
    ["1789", "Erklärung der Menschen- und Bürgerrechte in Frankreich.", "revolutionen"],
    ["1791", "Verfassung vom 3. Mai in Polen; Bill of Rights der USA.", "revolutionen"],
    ["1948", "Allgemeine Erklärung der Menschenrechte der Vereinten Nationen.", "kalter-krieg"],
    ["1950", "Europäische Menschenrechtskonvention.", "kalter-krieg"]
  ]
},
{
  id: "religion-staat", n: "Religion und Staat",
  ov: "Das Verhältnis von geistlicher und weltlicher Macht war über Jahrtausende umkämpft: vom Gottkönigtum über den Investiturstreit und die Glaubensspaltung bis zur Trennung von Kirche und Staat. Religionsfreiheit ist eine vergleichsweise junge Errungenschaft.",
  k: [
    ["Staatsreligion", "Religion, die vom Staat offiziell anerkannt und gefördert wird."],
    ["Investiturstreit", "Konflikt zwischen Papst und Kaiser um die Einsetzung von Bischöfen (1076–1122)."],
    ["Konfessionalisierung", "Verbindung von Staatsbildung und Glaubensvereinheitlichung nach der Reformation."],
    ["Toleranz", "Duldung anderer Glaubensrichtungen."],
    ["Säkularisierung / Laizität", "Trennung von Religion und Staat; Rückgang religiöser Bindung."]
  ],
  e: [
    ["313", "Mailänder Vereinbarung: Religionsfreiheit für Christen.", "antike"],
    ["380", "Christentum wird Staatsreligion im Römischen Reich.", "antike"],
    ["1077", "Gang nach Canossa.", "hochmittelalter"],
    ["1122", "Wormser Konkordat.", "hochmittelalter"],
    ["1555", "Augsburger Religionsfriede: Der Landesherr bestimmt die Konfession.", "fruehe-neuzeit"],
    ["1598", "Edikt von Nantes.", "fruehe-neuzeit"],
    ["1791", "Erster Zusatzartikel der US-Verfassung: Religionsfreiheit, keine Staatskirche.", "revolutionen"],
    ["1905", "Frankreich trennt Kirche und Staat gesetzlich.", "revolutionen"],
    ["1924", "Abschaffung des Kalifats in der Türkei.", "weltkriege"]
  ]
},
{
  id: "imperien", n: "Reiche, Kolonialismus und Imperialismus",
  ov: "Großreiche beherrschten über Jahrtausende viele Völker zugleich – vom Akkadischen Reich bis zum Britischen Empire. Ab dem 15. Jahrhundert errichteten europäische Staaten Kolonialreiche in Amerika, Afrika und Asien. Die Dekolonisation nach 1945 beendete die meisten davon.",
  k: [
    ["Imperium", "Großreich, das mehrere Völker und Gebiete von einem Zentrum aus beherrscht."],
    ["Kolonie", "Abhängiges, meist überseeisches Gebiet unter fremder Herrschaft."],
    ["Imperialismus", "Ausdehnungspolitik der Großmächte, besonders 1880–1914."],
    ["Dekolonisation", "Auflösung der Kolonialreiche und Unabhängigkeit der Kolonien."],
    ["Postkolonialismus", "Untersuchung der Nachwirkungen kolonialer Herrschaft."]
  ],
  e: [
    ["ca. 2330 v. Chr.", "Akkadisches Reich unter Sargon.", "hochkulturen"],
    ["6. Jh. v. Chr.", "Persisches Großreich der Achämeniden.", "antike"],
    ["2. Jh.", "Größte Ausdehnung des Römischen Reiches.", "antike"],
    ["13. Jh.", "Mongolisches Reich, größtes zusammenhängendes Landreich.", "hochmittelalter"],
    ["1494", "Vertrag von Tordesillas teilt die Welt zwischen Spanien und Portugal.", "spaetmittelalter"],
    ["1884/85", "Berliner Konferenz zur Aufteilung Afrikas.", "revolutionen"],
    ["1904–1908", "Völkermord an Herero und Nama in Deutsch-Südwestafrika.", "revolutionen"],
    ["1947", "Unabhängigkeit Indiens und Pakistans.", "kalter-krieg"],
    ["1960", "„Afrikanisches Jahr“: 17 afrikanische Staaten werden unabhängig.", "kalter-krieg"]
  ]
},
{
  id: "revolutionen", n: "Revolutionen und Umbrüche",
  ov: "Revolutionen sind tiefgreifende, oft gewaltsame Umwälzungen politischer und gesellschaftlicher Ordnungen. Seit dem 17. Jahrhundert haben sie Monarchien gestürzt, Verfassungen erzwungen und neue Ideologien an die Macht gebracht – nicht immer mit demokratischem Ergebnis.",
  k: [
    ["Revolution", "Schneller, grundlegender Umsturz der politischen und sozialen Ordnung."],
    ["Reform", "Schrittweise Veränderung innerhalb der bestehenden Ordnung."],
    ["Konterrevolution", "Bewegung zur Rückkehr zur vorrevolutionären Ordnung."],
    ["Friedliche Revolution", "Umsturz ohne Gewalt durch Massenproteste, etwa 1989."]
  ],
  e: [
    ["1688/89", "Glorious Revolution in England.", "fruehe-neuzeit"],
    ["1775–1783", "Amerikanische Revolution.", "fruehe-neuzeit"],
    ["1789–1799", "Französische Revolution.", "revolutionen"],
    ["1791–1804", "Haitianische Revolution: erster erfolgreicher Sklavenaufstand und Unabhängigkeit.", "revolutionen"],
    ["1848/49", "Revolutionen in weiten Teilen Europas.", "revolutionen"],
    ["1917", "Russische Revolutionen.", "weltkriege"],
    ["1949", "Kommunistische Revolution in China.", "kalter-krieg"],
    ["1979", "Islamische Revolution im Iran.", "kalter-krieg"],
    ["1989", "Friedliche Revolutionen in Ostmitteleuropa.", "kalter-krieg"]
  ]
},
{
  id: "ideologien", n: "Politische Ideologien",
  ov: "Seit der Französischen Revolution ordnen sich politische Bewegungen nach großen Weltanschauungen. Liberalismus, Konservatismus, Sozialismus und Nationalismus prägten das 19. Jahrhundert; Kommunismus, Faschismus und Nationalsozialismus wurden im 20. Jahrhundert zu Staatsdoktrinen.",
  k: [
    ["Liberalismus", "Freiheit des Einzelnen, Verfassungsstaat, Marktwirtschaft."],
    ["Konservatismus", "Bewahrung gewachsener Ordnungen und Traditionen."],
    ["Sozialismus", "Gleichheit und Gemeineigentum an Produktionsmitteln; reformistisch oder revolutionär."],
    ["Kommunismus", "Ziel einer klassenlosen Gesellschaft; im 20. Jh. Staatsideologie von Einparteienstaaten."],
    ["Nationalismus", "Die Nation als höchster Bezugspunkt politischen Handelns."],
    ["Faschismus", "Antidemokratische, nationalistische Bewegung mit Führerkult und Gewaltverherrlichung."]
  ],
  e: [
    ["1690", "John Locke: „Zwei Abhandlungen über die Regierung“.", "fruehe-neuzeit"],
    ["1790", "Edmund Burke kritisiert die Französische Revolution – Grundtext des Konservatismus.", "revolutionen"],
    ["1848", "Marx und Engels veröffentlichen das Kommunistische Manifest.", "revolutionen"],
    ["1863", "Gründung des Allgemeinen Deutschen Arbeitervereins, Vorläufer der SPD.", "revolutionen"],
    ["1922", "Mussolinis Faschisten übernehmen in Italien die Macht.", "weltkriege"],
    ["1933", "Machtübernahme der Nationalsozialisten in Deutschland.", "weltkriege"],
    ["1991", "Mit der Sowjetunion zerfällt der wichtigste kommunistische Staat.", "kalter-krieg"]
  ]
},
{
  id: "frieden", n: "Krieg und Friedensordnungen",
  ov: "Kriege haben Grenzen, Staaten und Gesellschaften geformt. Ebenso prägend waren die Versuche, Frieden dauerhaft zu sichern: durch Friedenskongresse, Gleichgewicht der Mächte, Völkerrecht und internationale Organisationen.",
  k: [
    ["Gleichgewicht der Mächte", "Ordnung, in der keine Macht die anderen beherrschen kann."],
    ["Völkerrecht", "Rechtsregeln zwischen Staaten, etwa zur Kriegführung und zu Verträgen."],
    ["Kollektive Sicherheit", "Staaten verpflichten sich, gemeinsam gegen einen Angreifer vorzugehen."],
    ["Abschreckung", "Verhinderung eines Angriffs durch die Drohung mit Vergeltung, im Atomzeitalter zentral."],
    ["Bündnis", "Vertragliche Verbindung von Staaten zur gemeinsamen Verteidigung."]
  ],
  e: [
    ["ca. 1259 v. Chr.", "Friedensvertrag zwischen Ägypten und den Hethitern.", "hochkulturen"],
    ["1648", "Westfälischer Friede beendet den Dreißigjährigen Krieg.", "fruehe-neuzeit"],
    ["1814/15", "Wiener Kongress schafft eine europäische Friedensordnung.", "revolutionen"],
    ["1864", "Erste Genfer Konvention zum Schutz Verwundeter.", "revolutionen"],
    ["1919/20", "Pariser Vorortverträge und Gründung des Völkerbunds.", "weltkriege"],
    ["1945", "Gründung der Vereinten Nationen.", "kalter-krieg"],
    ["1949", "Gründung der NATO.", "kalter-krieg"],
    ["1975", "KSZE-Schlussakte von Helsinki.", "kalter-krieg"],
    ["1990", "Zwei-plus-Vier-Vertrag regelt die äußeren Aspekte der deutschen Einheit.", "kalter-krieg"]
  ]
}
];
// FORSCHUNG-BEGINN – wird von ergaenze-literatur.js geschrieben
// [Titel, Autor(en), Jahr, Zeitschrift/Verlag, Link, Kernaussage auf Deutsch]
var FORSCHUNG_POLITIK = {
  "staatsformen": [
    ["Geschichte der Staatsgewalt. Eine vergleichende Verfassungsgeschichte Europas von den Anfängen bis zur Gegenwart","Reinhard",1999,"C.H. Beck","https://www.perlentaucher.de/buch/wolfgang-reinhard/geschichte-der-staatsgewalt.html","Verfolgt das Wachstum der Staatsgewalt in Europa vom Mittelalter bis heute – von der Monarchie über den totalen Staat bis zu seinem Zerfall in der Gegenwart."],
    ["Monarchy-Global. Monarchical Self-Assertion in a Republican World","Langewiesche",2017,"Journal of Modern European History","https://publikationen.uni-tuebingen.de/xmlui/handle/10900/81227","Fragt, wie sich Monarchien weltweit neben der Ausbreitung der Republik behaupten konnten."]
  ],
  "demokratie": [
    ["Was ist Demokratie? Geschichte und Gegenwart","Nolte",2012,"C.H. Beck","https://www.perlentaucher.de/buch/paul-nolte/was-ist-demokratie.html","Verbindet historische Perspektiven mit Grundsatzfragen und aktuellen Problemen und zeigt, dass Demokratiegeschichte nicht nur Fortschrittsgeschichte ist."],
    ["Demokratie. Eine deutsche Affäre. Vom 18. Jahrhundert bis zur Gegenwart","Richter",2020,"C.H. Beck","https://perlentaucher.de/buch/hedwig-richter/demokratie.html","Erzählt, wie die Demokratie in Deutschland Wurzeln schlug – als Abfolge von Fehlern, Zufällen und Lernprozessen mit dem Holocaust als Zivilisationsbruch im Zentrum."]
  ],
  "verfassung": [
    ["The Long and the Short of the History of Human Rights","Hunt",2016,"Past & Present","https://academic.oup.com/past/article-abstract/233/1/323/2915156","Beitrag zur Debatte mit Samuel Moyn, ob die Geschichte der Menschenrechte lang (seit dem 18. Jh.) oder kurz (seit den 1970er Jahren) zu erzählen ist."],
    ["Toward a New Politics? On the Recent Historiography of Human Rights","Pendas",2012,"Contemporary European History","https://www.cambridge.org/core/journals/contemporary-european-history/article/abs/toward-a-new-politics-on-the-recent-historiography-of-human-rights/3063F2FD15F9A2250BE8BFFC7C1B505B","Forschungsüberblick zur neueren Geschichtsschreibung über Menschenrechte."]
  ],
  "religion-staat": [
    ["Sacred Foundations: The Religious and Medieval Roots of the European State","Grzymała-Busse",2023,"Princeton University Press","https://doi.org/10.1515/9780691245133","These: Die mittelalterliche Kirche prägte maßgeblich die Entstehung und Fragmentierung des europäischen Staatensystems."],
    ["Säkularisierung und Religion. Europäische Wechselwirkungen","Dingel & Tietz (Hrsg.)",2019,"Vandenhoeck & Ruprecht","https://doi.org/10.13109/9783666570933","Open-Access-Sammelband zur Säkularisierung als historisches Forschungsparadigma und zu den europäischen Wechselwirkungen von Religion und Säkularisierungswellen."]
  ],
  "imperien": [
    ["Empires in World History: Power and the Politics of Difference","Burbank & Cooper",2010,"Princeton University Press","https://doi.org/10.1515/9781400834709","Weltgeschichte der Imperien von Rom und China bis zum modernen Kolonialismus, mit Fokus darauf, wie Reiche Unterschiede ihrer Bevölkerungen verwalteten."],
    ["Dekolonisation. Das Ende der Imperien","Jansen & Osterhammel",2013,"C.H. Beck","https://www.perlentaucher.de/buch/jan-c-jansen-juergen-osterhammel/dekolonisation.html","Kompakte Darstellung der Dekolonisation und des Endes der europäischen Kolonialreiche im 20. Jahrhundert."]
  ],
  "revolutionen": [
    ["States and Social Revolutions: A Comparative Analysis of France, Russia and China","Skocpol",1979,"Cambridge University Press","https://doi.org/10.1017/CBO9780511815805","Klassische vergleichende Analyse der Ursachen sozialer Revolutionen in Frankreich, Russland und China mit Betonung staatlicher Strukturen."],
    ["Toward a Fourth Generation of Revolutionary Theory","Goldstone",2001,"Annual Review of Political Science","https://doi.org/10.1146/annurev.polisci.4.1.139","Schlägt vor, Revolutionen als emergente Phänomene zu verstehen und zunächst die Faktoren der Regimestabilität zu untersuchen."]
  ],
  "ideologien": [
    ["Liberalismus. Zur historischen Semantik eines europäischen Deutungsmusters","Leonhard",2001,"Oldenbourg","https://doi.org/10.1524/9783486707564","Grundlegende begriffsgeschichtliche Studie zum europäischen Liberalismus im 18. und 19. Jahrhundert."],
    ["The Five Stages of Fascism","Paxton",1998,"The Journal of Modern History","https://doi.org/10.1086/235001","Beschreibt fünf Stadien faschistischer Bewegungen, die nur NS-Deutschland und das faschistische Italien ganz durchliefen; Faschismus sei nicht allein über Ideologie zu definieren."]
  ],
  "frieden": [
    ["After Victory: Institutions, Strategic Restraint, and the Rebuilding of Order after Major Wars","Ikenberry",2001,"Princeton University Press","https://doi.org/10.1515/9781400823963","Vergleicht die Nachkriegsordnungen von 1815, 1919, 1945 und 1989: Siegermächte binden sich zunehmend durch Institutionen, um stabile Ordnungen zu schaffen."],
    ["Der überforderte Frieden. Versailles und die Welt 1918–1923","Leonhard",2018,"C.H. Beck","https://www.perlentaucher.de/buch/joern-leonhard/der-ueberforderte-frieden.html","Globale Geschichte der Pariser Friedensordnung: Kriegsschulden und Wahlversprechen engten die Vertragsbedingungen stark ein, auch Kolonialbewegungen werden einbezogen."]
  ]
};
POLITIK.forEach(function (x) { x.f = FORSCHUNG_POLITIK[x.id] || []; });
// FORSCHUNG-ENDE
if (typeof module !== "undefined") module.exports = POLITIK;
