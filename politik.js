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
    ["Monarchy-Global. Monarchical Self-Assertion in a Republican World","Langewiesche",2017,"Journal of Modern European History","https://publikationen.uni-tuebingen.de/xmlui/handle/10900/81227","Fragt, wie sich Monarchien weltweit neben der Ausbreitung der Republik behaupten konnten."],
    ["The History Of Government From The Earliest Times: Ancient Monarchies And Empires","Finer",1997,"OpenAlex","https://doi.org/10.1093/oso/9780198206644.001.0001","Die Geschichte der Regierung lässt sich weltweit vergleichend anhand weniger Grundtypen von Herrschaftsordnungen und ihrer Eliten analysieren, unter denen in der Antike die monarchische Palastherrschaft dominierte."],
    ["The Dynamics of Ancient Empires: State Power from Assyria to Byzantium","Morris & Scheidel",2009,"OpenAlex","https://doi.org/10.1093/oso/9780195371581.001.0001","Antike Imperien des Nahen Ostens und des Mittelmeerraums müssen über Disziplingrenzen hinweg vergleichend untersucht werden, um die Mechanismen imperialer Staatsbildung zu verstehen."],
    ["Rome and China: Comparative Perspectives on Ancient World Empires","Scheidel",2009,"OpenAlex","https://doi.org/10.1093/oso/9780195336900.001.0001","Die Staatsbildung in Rom und Han-China verlief erstaunlich parallel und verlangt nach systematischer vergleichender Analyse."],
    ["War and State Formation in Ancient China and Early Modern Europe","Hui",2005,"Cambridge University Press","https://doi.org/10.1017/cbo9780511614545","Ob Kriegskonkurrenz zu einem Staatensystem mit Machtbegrenzung oder zu einem zwangsbasierten Universalreich führt, war weder in Europa noch in China vorherbestimmt."],
    ["The Impact of Holy Land Crusades on State Formation: War Mobilization, Trade Integration, and Political Development in Medieval Europe","Blaydes & Paik",2016,"International Organization","https://doi.org/10.1017/s0020818316000096","Die Kreuzzugsmobilisierung förderte über Kriegsvorbereitung und städtische Kapitalbildung die Staatsbildung im mittelalterlichen Europa."],
    ["Birth of the Leviathan: Building States and Regimes in Medieval and Early Modern Europe","Ertman",1997,"Cambridge University Press","https://doi.org/10.1017/cbo9780511529016","Lokale Verwaltungsstrukturen und der Zeitpunkt militärischer Konkurrenz bestimmten, ob europäische Staaten bis zum 18. Jahrhundert absolutistisch oder konstitutionell, bürokratisch oder patrimonial wurden."],
    ["Regional Modes of Production and Patterns of State Formation in Western Europe","Hechter & Brustein",1980,"American Journal of Sociology","https://doi.org/10.1086/227125","Wo der frühe moderne Staat entstand, hing von seit dem Hochmittelalter bestehenden regionalen Produktionsweisen ab, wobei feudal geprägte Regionen begünstigt waren."],
    ["Coercion, Capital, and European States, A.D. 990–1990","Tilly",2017,"Routledge","https://doi.org/10.4324/9781315205021-9","Europäische Staaten entstanden auf unterschiedlichen Pfaden aus dem Zusammenspiel von Zwangsmitteln und Kapital und glichen sich erst durch Krieg und Konkurrenz einander an."],
    ["War and the State in Early Modern Europe: Spain, the Dutch Republic and Sweden as Fiscal-Military States","Glete",2002,"Routledge","https://doi.org/10.4324/9780203465318","Der frühneuzeitliche Fiskal-Militärstaat beruhte auf einem Tausch von Schutz gegen Zahlung zwischen Herrschern und lokalen Eliten."],
    ["The Disciplinary Revolution: Calvinism and the Rise of the State in Early Modern Europe","Gorski",2003,"University of Chicago Press","https://doi.org/10.7208/chicago/9780226304861.001.0001","Der Calvinismus schuf mit seinen Disziplinierungstechniken eine Grundlage für die Stärke des frühneuzeitlichen Staates."],
    ["Absolutism and Society in Seventeenth-Century France: State Power and Provincial Aristocracy in Languedoc","Beik",1985,"Cambridge University Press","https://doi.org/10.1017/cbo9780511583797","Der Absolutismus Ludwigs XIV. funktionierte über ein Bündnis der Krone mit der provinziellen Aristokratie, deren soziale Stellung er stützte."],
    ["The institutions of France under the absolute monarchy, 1598-1789","Mousnier u. a.",1979,"University of Chicago Press","https://openalex.org/W629934872","Unter der absoluten Monarchie verwandelte sich Frankreich schrittweise von einem ständisch-justiziellen in einen bürokratischen Verwaltungsstaat."],
    ["State Formation in Early Modern England, c.1550–1700","Braddick",2000,"Cambridge University Press","https://doi.org/10.1017/cbo9780511612527","Der frühneuzeitliche englische Staat entstand weniger durch planvollen Aufbau als durch die Nutzung politischer Macht entlang sozialer Interessen, was ihn zugleich modernisierte."],
    ["The Hinges of History: State-Making and Revolt in Early Modern France","Kiser & Linton",2002,"American Sociological Review","https://doi.org/10.1177/000312240206700606","Die Fronde war ein Scharnier der französischen Staatsbildung, nach dem Steuerdruck und Kriege keine Revolten mehr auslösten."],
    ["War Making and State Making: Governmental Expenditures, Tax Revenues, and Global Wars","Rasler & Thompson",1985,"American Political Science Review","https://doi.org/10.2307/1956662","Vor allem globale Kriege haben den modernen Staat sprunghaft und dauerhaft wachsen lassen."],
    ["Liberalism, Fascism, or Social Democracy: Social Classes and the Political Origins of Regimes in Interwar Europe","Luebbert",1991,"OpenAlex","https://doi.org/10.1093/oso/9780195066104.001.0001","Die Regimeformen der Zwischenkriegszeit erklären sich aus den jeweiligen Klassenkoalitionen zwischen Bürgertum, Arbeiterschaft und Bauern."],
    ["Civic Associations and Authoritarian Regimes in Interwar Europe: Italy and Spain in Comparative Perspective","Riley",2005,"American Sociological Review","https://doi.org/10.1177/000312240507000205","Eine starke Zivilgesellschaft kann autoritäre Herrschaft stützen, wie der Aufstieg des italienischen Faschismus im Vergleich zu Spanien zeigt."],
    ["Stalinism and Nazism: Dictatorships in Comparison","Kershaw & Lewin",1997,"Cambridge University Press","https://doi.org/10.1017/cbo9780511815775","Ein differenzierter Vergleich von Stalinismus und Nationalsozialismus erhellt Führerkult, Kriegführung und Nachwirkungen der gewaltsamsten Epoche der europäischen Moderne."]
  ],
  "demokratie": [
    ["Was ist Demokratie? Geschichte und Gegenwart","Nolte",2012,"C.H. Beck","https://www.perlentaucher.de/buch/paul-nolte/was-ist-demokratie.html","Verbindet historische Perspektiven mit Grundsatzfragen und aktuellen Problemen und zeigt, dass Demokratiegeschichte nicht nur Fortschrittsgeschichte ist."],
    ["Demokratie. Eine deutsche Affäre. Vom 18. Jahrhundert bis zur Gegenwart","Richter",2020,"C.H. Beck","https://perlentaucher.de/buch/hedwig-richter/demokratie.html","Erzählt, wie die Demokratie in Deutschland Wurzeln schlug – als Abfolge von Fehlern, Zufällen und Lernprozessen mit dem Holocaust als Zivilisationsbruch im Zentrum."],
    ["Democracy and Knowledge: Innovation and Learning in Classical Athens","Ober",2008,"Princeton University Press","https://doi.org/10.2307/j.ctt7s4b6","Die direkte Demokratie Athens brachte Wohlstand, Macht und Sicherheit hervor, weil sie das verstreute Wissen ihrer Bürger effizient nutzbar machte."],
    ["Athens and Athenian Democracy","Osborne",2010,"OpenAlex","https://openalex.org/W571339950","Die athenische Demokratie erschließt sich erst, wenn man über Volksversammlung und Rat hinaus Archäologie, Religion und die Erfahrung aller Bevölkerungsgruppen einbezieht."],
    ["FREE SPACES: IDENTITY, EXPERIENCE AND DEMOCRACY IN CLASSICAL ATHENS","Vlassopoulos",2007,"The Classical Quarterly","https://doi.org/10.1017/s0009838807000031","Die athenische Demokratie beruhte auf durchlässigen Statusgrenzen und 'freien Räumen', in denen Bürger, Fremde und Sklaven interagierten."],
    ["Free Speech and Democracy in Ancient Athens","Saxonhouse",2005,"Cambridge University Press","https://doi.org/10.1017/cbo9780511616068","Die antike athenische Redefreiheit unterschied sich grundlegend vom modernen Grundrechtsverständnis, weil sie als egalitäre Befreiung von Scham und Hierarchie verstanden wurde."],
    ["Plena Potestas and Consent in Medieval Assemblies: A Study in Romano-Canonical Procedure and the Rise of Representation, 1150–1325","Post",1943,"Traditio","https://doi.org/10.1017/s036215290001758x","Die Entstehung politischer Repräsentation in mittelalterlichen Versammlungen ist ohne das römisch-kanonische Prozessrecht und seine Vollmachtsbegriffe nicht zu verstehen."],
    ["The rise and decline of European parliaments, 1188–17891","van Zanden u. a.",2011,"The Economic History Review","https://doi.org/10.1111/j.1468-0289.2011.00612.x","Die unterschiedliche Entwicklung der Parlamente seit dem Mittelalter erklärt einen Teil der wirtschaftlichen Divergenz zwischen Nordwest- und Südeuropa."],
    ["Representation and Consent: Why They Arose in Europe and Not Elsewhere","Stasavage",2015,"Annual Review of Political Science","https://doi.org/10.1146/annurev-polisci-043014-105648","Repräsentation und Konsens entstanden in Europa, weil politische Zersplitterung und schwache Herrscher Versammlungen billig und Zustimmung unverzichtbar machten."],
    ["The Origins of Democracy in England","Kiser & Barzel",1991,"Rationality and Society","https://doi.org/10.1177/1043463191003004002","Englands frühe Rechtsstaatlichkeit und Parlamentstradition entstanden ungeplant aus Verhandlungen zwischen eigennützigen Herrschern und wirtschaftlich starken Untertanen."],
    ["War and the emergence of the English parliament, 1297–1360","Harriss",1976,"Journal of Medieval History","https://doi.org/10.1016/0304-4181(76)90012-9","Die Kriegsfinanzierung im 14. Jahrhundert machte das englische Parlament zu einer politischen Institution, die über die gemeinsamen Bedürfnisse des Reiches mitentschied."],
    ["Why Did the West Extend the Franchise? Democracy, Inequality, and Growth in Historical Perspective","Acemoğlu & Robinson",2000,"The Quarterly Journal of Economics","https://doi.org/10.1162/003355300555042","Westliche Eliten erweiterten das Wahlrecht, um durch eine glaubwürdige Zusage künftiger Umverteilung eine Revolution abzuwenden."],
    ["Conquered or Granted? A History of Suffrage Extensions","Przeworski",2009,"British Journal of Political Science","https://doi.org/10.1017/s0007123408000434","Das Wahlrecht der Unterschichten wurde überwiegend erkämpft, während das Frauenwahlrecht oft aus parteipolitischem Wettbewerbskalkül eingeführt wurde."],
    ["The Evolution of Suffrage Institutions in the New World","Engerman & Sokoloff",2005,"The Journal of Economic History","https://doi.org/10.3386/w8512","Wo Gleichheit größer und Arbeitskraft knapp war, wurde das Wahlrecht in Amerika früher und breiter ausgeweitet."],
    ["From Weimar to Auschwitz","Mommsen",1991,"Princeton University Press","https://openalex.org/W1795323","Das Scheitern der Weimarer Republik war ein Prozess der Zerstörung von Politik, der vom Niedergang demokratischer Interessenvermittlung bis zum Völkermord führte."],
    ["Defending democracy: Reactions to political extremism in inter–war Europe","Capoccia",2001,"European Journal of Political Research","https://doi.org/10.1023/a:1010886614303","Ob Demokratien der Zwischenkriegszeit überlebten, hing wesentlich vom Handeln demokratischer Akteure gegen Extremisten ab, nicht nur von strukturellen Bedingungen."],
    ["Reassessing the Three Waves of Democratization","Doorenspleet",2000,"World Politics","https://doi.org/10.1017/s0043887100016580","Die verbreitete Vorstellung von drei Demokratisierungswellen mit Gegenwellen hält einer genaueren konzeptionellen und empirischen Prüfung nur eingeschränkt stand."],
    ["What Do We Know About Democratization After Twenty Years?","Geddes",1999,"Annual Review of Political Science","https://doi.org/10.1146/annurev.polisci.2.1.115","Wie Demokratisierung verläuft, hängt stark davon ab, welcher Typ autoritären Regimes ihr vorausgeht."],
    ["Inequality, Democratization, and De-Democratization","Tilly",2003,"Sociological Theory","https://doi.org/10.1111/1467-9558.00174","Demokratien sind gefährdet, wenn kategoriale Ungleichheiten wachsen oder ungefiltert in die öffentliche Politik durchschlagen."],
    ["Democratization During the Third Wave","Haggard & Kaufman",2016,"Annual Review of Political Science","https://doi.org/10.1146/annurev-polisci-042114-015137","Demokratisierung in der Dritten Welle lässt sich nicht durch eine einzige Theorie erklären, sondern nur durch verschiedene politische Mechanismen und Pfade."]
  ],
  "verfassung": [
    ["The Long and the Short of the History of Human Rights","Hunt",2016,"Past & Present","https://academic.oup.com/past/article-abstract/233/1/323/2915156","Beitrag zur Debatte mit Samuel Moyn, ob die Geschichte der Menschenrechte lang (seit dem 18. Jh.) oder kurz (seit den 1970er Jahren) zu erzählen ist."],
    ["Toward a New Politics? On the Recent Historiography of Human Rights","Pendas",2012,"Contemporary European History","https://www.cambridge.org/core/journals/contemporary-european-history/article/abs/toward-a-new-politics-on-the-recent-historiography-of-human-rights/3063F2FD15F9A2250BE8BFFC7C1B505B","Forschungsüberblick zur neueren Geschichtsschreibung über Menschenrechte."],
    ["The History of Human Rights: From Ancient Times to the Globalization Era","Ishay",2019,"University of California Press","https://doi.org/10.1525/9780520934917","Die Menschenrechte sind das Ergebnis eines jahrtausendelangen, konfliktreichen Ringens um Gerechtigkeit und Würde, das von der Antike bis zur Globalisierung reicht."],
    ["Magna Carta","Holt",1992,"Cambridge University Press","https://doi.org/10.1017/cbo9781107049956","Die Magna Carta ist nur aus dem rechtlichen und politischen Kontext des hochmittelalterlichen England und Europa heraus zu verstehen."],
    ["Human Rights and History","Hoffmann",2016,"Past & Present","https://doi.org/10.1093/pastj/gtw013","Die Menschenrechte sind ein historisch junges Leitkonzept, dessen Selbstverständlichkeit die Geschichtswissenschaft kritisch historisieren muss."],
    ["The Reinvention of Magna Carta 1216–1616","Baker",2017,"Cambridge University Press","https://doi.org/10.1017/9781316940990","Die Magna Carta wurde erst im späten 16. und frühen 17. Jahrhundert durch Juristen wie Coke als Grundtext englischer Freiheitsrechte neu erfunden."],
    ["Magna Carta and the ius commune","Helmholz",1999,"The University of Chicago Law Review","https://doi.org/10.2307/1600469","Die Magna Carta war kein rein englisches Produkt, sondern wurde wahrscheinlich vom gelehrten römisch-kanonischen Recht des Kontinents beeinflusst."],
    ["La Révolution des droits de l'homme","Gauchet",1989,"Gallimard","https://doi.org/10.14375/np.9782070715831","Die Debatte um die Menschenrechtserklärung von 1789 ist die Urszene der modernen Demokratie und enthält bereits deren bleibende Widersprüche."],
    ["Reclaiming and rebuilding the history of the Universal Declaration of Human Rights","Waltz",2002,"Third World Quarterly","https://doi.org/10.1080/01436590220138378","Die Allgemeine Erklärung der Menschenrechte war kein westliches Projekt der Großmächte, sondern ein von vielen, auch kleinen Staaten ausgehandelter Text."],
    ["From Conquest to Constitutions: Retrieving a Latin American Tradition of the Idea of Human Rights","Wright-Carozza",2003,"Human Rights Quarterly","https://doi.org/10.1353/hrq.2003.0023","Es gibt eine eigenständige lateinamerikanische Tradition der Menschenrechte, die von der Kritik an der Conquista bis zur UN-Erklärung reicht."],
    ["Substance, Scale, and Salience: The Recent Historiography of Human Rights","Moyn",2012,"Annual Review of Law and Social Science","https://doi.org/10.1146/annurev-lawsocsci-102811-173847","Die Geschichte der Menschenrechte muss über Normen und Recht hinaus deren räumliche Reichweite und wechselnde politische Bedeutung untersuchen."],
    ["Human Rights in the Twentieth Century","Hoffmann",2010,"Cambridge University Press","https://doi.org/10.1017/cbo9780511921667","Menschenrechte sind kein selbstverständliches Ergebnis der Geschichte, sondern eine junge, widersprüchliche Erfindung des 20. Jahrhunderts."],
    ["Self-Determination: How a German Enlightenment Idea Became the Slogan of National Liberation and a Human Right","Weitz",2015,"The American Historical Review","https://doi.org/10.1093/ahr/120.2.462","Das Selbstbestimmungsrecht der Völker entstand aus einer individualistischen Idee der deutschen Aufklärung, die sich unter politischem Druck in ein kollektives Recht verwandelte."],
    ["The Constitution of the Roman Republic","Lintott",1999,"OpenAlex","https://doi.org/10.1093/oso/9780198150688.001.0001","Die ungeschriebene, gemischte Verfassung der Römischen Republik war eine Grundlage römischer Macht und prägte die republikanische Tradition bis zu den Revolutionen der Aufklärung."],
    ["Crisis and Constitutionalism: Roman Political Thought from the Fall of the Republic to the Age of Revolution","Straumann",2016,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780199950928.001.0001","Das frühneuzeitliche Verfassungsdenken verdankt Rom weniger die Idee republikanischer Tugend als einen aus der Krise der Republik geborenen Konstitutionalismus."],
    ["A Revolution in Favor of Government: Origins of the U.S. Constitution and the Making of the American State","Edling",2003,"OpenAlex","https://doi.org/10.1093/0195148703.001.0001","Die US-Verfassung war eine 'Revolution zugunsten der Regierung', die einen handlungsfähigen Nationalstaat schuf und ihn zugleich mit dem amerikanischen Antietatismus versöhnte."],
    ["From the Vienna to the Paris System: International Politics and the Entangled Histories of Human Rights, Forced Deportations, and Civilizing Missions","Weitz",2008,"The American Historical Review","https://doi.org/10.1086/ahr.113.5.1313","Minderheitenrechte und Zwangsumsiedlungen entsprangen derselben bevölkerungspolitischen Logik des Pariser Systems, dessen Scheitern die individuellen Menschenrechte nach 1945 hervorbrachte."],
    ["Rethinking the Legacy of the Liberal State in Latin America: The cases of Argentina (1853–1916) and Mexico (1857–1910)","Negretto & Aguilar Rivera",2000,"Journal of Latin American Studies","https://doi.org/10.1017/s0022216x00005770","Die liberalen Verfassungsordnungen Argentiniens und Mexikos verfehlten die Demokratie, weil ihre Zentralisierung und Wahlkontrolle als Antwort auf Zerfall und Bürgerkrieg entworfen worden waren."],
    ["Traditions and Transformations: The Rise of German Constitutionalism","Hailbronner",2015,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780198735427.001.0001","Der Aufstieg des deutschen Konstitutionalismus nach 1945 beruht auf einer spezifischen Verbindung hierarchischer Rechtskultur und transformativen Verfassungsverständnisses."],
    ["Militant Democracy and Fundamental Rights, I","Loewenstein",1937,"American Political Science Review","https://doi.org/10.2307/1948164","Angesichts des Vormarschs des Faschismus müssen Verfassungsstaaten ihre Grundrechtsordnung als 'wehrhafte Demokratie' aktiv verteidigen."]
  ],
  "religion-staat": [
    ["Sacred Foundations: The Religious and Medieval Roots of the European State","Grzymała-Busse",2023,"Princeton University Press","https://doi.org/10.1515/9780691245133","These: Die mittelalterliche Kirche prägte maßgeblich die Entstehung und Fragmentierung des europäischen Staatensystems."],
    ["Säkularisierung und Religion. Europäische Wechselwirkungen","Dingel & Tietz (Hrsg.)",2019,"Vandenhoeck & Ruprecht","https://doi.org/10.13109/9783666570933","Open-Access-Sammelband zur Säkularisierung als historisches Forschungsparadigma und zu den europäischen Wechselwirkungen von Religion und Säkularisierungswellen."],
    ["Religion and Authority in Roman Carthage from Augustus to Constantine","Rives",1995,"OpenAlex","https://doi.org/10.1093/oso/9780198140832.001.0001","Der Wandel vom städtischen Kult zum reichsweiten Christentum folgte aus dem Unvermögen der traditionellen Polis-Religion, ein Imperium religiös zu integrieren."],
    ["The Roman Revolution of Constantine","Van Dam",2007,"Cambridge University Press","https://doi.org/10.1017/cbo9780511819476","Konstantins Hinwendung zum Christentum war Teil einer umfassenden ideologischen und kulturellen Revolution, die den Übergang zur nachrömischen Welt einleitete."],
    ["Constantine and the Cities: Imperial Authority and Civic Politics","Lenski",2016,"University of Pennsylvania Press","https://doi.org/10.9783/9780812292237","Die Christianisierung unter Konstantin war ein Aushandlungsprozess zwischen Kaiser und Städten, nicht bloß eine Entscheidung von oben."],
    ["The Investiture Controversy: Church and Monarchy from the Ninth to the Twelfth Century","Blumenthal",1988,"University of Pennsylvania Press","https://doi.org/10.9783/9780812200164","Der Investiturstreit war der Höhepunkt einer langen, im 9. Jahrhundert wurzelnden Reformbewegung, die das Verhältnis von Kirche und Königtum grundlegend veränderte."],
    ["Church, Kingship, and Lay Investiture in England, 1089-1135","Cantor",1958,"Princeton University Press","https://doi.org/10.1515/9781400876990","Der Investiturstreit in England endete mit einer Wiederherstellung königlicher Kontrolle über die Kirche trotz des Angriffs der päpstlichen Reformpartei."],
    ["Divided by Faith: Religious Conflict and the Practice of Toleration in Early Modern Europe","Kaplan",2007,"Harvard University Press","https://doi.org/10.4159/9780674039308","Religiöse Toleranz in der Frühen Neuzeit entstand weniger aus aufgeklärter Vernunft als aus vielfältigen alltäglichen Praktiken des Zusammenlebens."],
    ["The French Wars of Religion (1562–1629)","Holt",2005,"Cambridge University Press","https://doi.org/10.1017/9781009516655","Die französischen Religionskriege erklären sich nicht aus besonderem Fanatismus, sondern aus einem Zusammentreffen schwacher Könige, rascher calvinistischer Ausbreitung und adliger Konversionen."],
    ["The Concept of \"Confessionalization\": a Historiographical Paradigm in Dispute","Lötz-Heumann",2001,"Memoria y Civilización","https://doi.org/10.15581/001.4.33834","Das Konfessionalisierungsparadigma prägt die Frühneuzeitforschung, wird aber wegen seiner staatszentrierten Perspektive zunehmend kritisch diskutiert."],
    ["How the Idea of Religious Toleration Came to the West","Zagorin",2003,"Princeton University Press","https://doi.org/10.1515/9781400850716","Die westliche Toleranzidee entstand vor allem aus religiösen und theologischen Argumenten innerhalb des Christentums selbst."],
    ["Persecution and Toleration: The Long Road to Religious Freedom","Johnson & Koyama",2019,"Cambridge University Press","https://doi.org/10.1017/9781108348102","Religionsfreiheit entstand aus veränderten politischen und ökonomischen Anreizen im Zuge von Staatsbildung und Wirtschaftswachstum."],
    ["Religion, Political Culture, and the Emergence of Early Modern Society: Essays in German and Dutch History","Schilling",1992,"BRILL","https://doi.org/10.1163/9789004474253","Die Konfessionalisierung war ein fundamentaler Prozess sozialen und politischen Wandels, der die frühneuzeitliche Gesellschaft in Deutschland und den Niederlanden formte."],
    ["Religious War and Religious Peace in Early Modern Europe","Te Brake",2017,"Cambridge University Press","https://doi.org/10.1017/9781316104859","Religiöser Frieden und Pluralismus in Europa entstanden aus zwei Jahrhunderten des Experimentierens, an dem Obrigkeiten und Dissidenten gleichermaßen beteiligt waren."],
    ["La violence au temps des troubles de religion (vers 1525 - vers 1610)","Crouzet",1989,"Histoire économie et société","https://doi.org/10.3406/hes.1989.2370","Die Gewalt der französischen Religionskriege wurzelte in eschatologischer Angst, und erst der Neostoizismus ermöglichte den Wiederaufbau staatlicher Ordnung."],
    ["Faith, law and empire in the Ottoman ‘age of confessionalization’ (fifteenth–seventeenth centuries): the case of ‘renewal of faith’","Burak",2013,"Mediterranean Historical Review","https://doi.org/10.1080/09518967.2013.782670","Das Osmanische Reich durchlief eine eigene Konfessionalisierung, in der Recht und Glaube zur Staatsbildung verknüpft wurden."],
    ["Facts and Fictions About the History of Separation of Church and State","Witte",2006,"Journal of Church and State","https://doi.org/10.1093/jcs/48.1.15","Die Trennung von Kirche und Staat hat tiefe christliche und aufklärerische Wurzeln und diente ursprünglich dem Schutz der Religionsfreiheit."],
    ["Culture Wars: Secular-Catholic Conflict in Nineteenth-Century Europe","Clark & Kaiser",2003,"Cambridge University Press","https://doi.org/10.1017/cbo9780511496714","Die Kulturkämpfe zwischen Katholizismus und Säkularismus waren ein gesamteuropäischer Grundkonflikt der Moderne."],
    ["SECULARIZATION: THE BIRTH OF A MODERN COMBAT CONCEPT","Hunter",2014,"Modern Intellectual History","https://doi.org/10.1017/s1479244314000158","Säkularisierung ist weniger die Beschreibung eines historischen Prozesses als ein im 19. Jahrhundert geprägter politischer Kampfbegriff."],
    ["L'État et les religions en France: Une sociologie historique de la laïcité","Portier",2016,"Presses universitaires de Rennes","https://doi.org/10.4000/books.pur.45770","Die französische Laizität ist kein unveränderliches Modell, sondern hat seit 1789 mehrere grundlegend verschiedene Gestalten angenommen."]
  ],
  "imperien": [
    ["Empires in World History: Power and the Politics of Difference","Burbank & Cooper",2010,"Princeton University Press","https://doi.org/10.1515/9781400834709","Weltgeschichte der Imperien von Rom und China bis zum modernen Kolonialismus, mit Fokus darauf, wie Reiche Unterschiede ihrer Bevölkerungen verwalteten."],
    ["Dekolonisation. Das Ende der Imperien","Jansen & Osterhammel",2013,"C.H. Beck","https://www.perlentaucher.de/buch/jan-c-jansen-juergen-osterhammel/dekolonisation.html","Kompakte Darstellung der Dekolonisation und des Endes der europäischen Kolonialreiche im 20. Jahrhundert."],
    ["Empire of Honour: The Art of Government in the Roman World","Lendon",1997,"OpenAlex","https://doi.org/10.1093/oso/9780198150794.001.0001","Das Römische Reich funktionierte wesentlich über ein gemeinsames Ehrsystem, das lokale Eliten an die imperiale Herrschaft band."],
    ["ROME's AFRICAN EMPIRE UNDER THE PRINCIPATE","Garnsey",1979,"Cambridge University Press","https://doi.org/10.1017/cbo9781107297937.012","Die Vorteile der römischen Herrschaft in Nordafrika kamen vor allem kooperierenden Eliten zugute, während die Masse der Bevölkerung Zwang und Ausbeutung erfuhr."],
    ["Empire of Difference: The Ottomans in Comparative Perspective","Barkey",2008,"Cambridge University Press","https://doi.org/10.1017/cbo9780511790645","Die Dauerhaftigkeit des Osmanischen Reiches beruhte auf flexiblen Aushandlungsprozessen mit vielfältigen Eliten und Gruppen."],
    ["Between Two Worlds: The Construction of the Ottoman State","Kafadar",1995,"University of California Press","https://doi.org/10.1525/9780520918054","Die Entstehung des Osmanischen Staates war ein vielschichtiger Prozess an der Grenze zwischen Welten, der sich nicht auf eine einzige Ursache reduzieren lässt."],
    ["The Colonial Origins of Comparative Development: An Empirical Investigation","Acemoğlu u. a.",2001,"American Economic Review","https://doi.org/10.1257/aer.91.5.1369","Die von Kolonialmächten geschaffenen Institutionen erklären einen großen Teil der heutigen Einkommensunterschiede zwischen Ländern."],
    ["The Long-Term Effects of Africa's Slave Trades","Nunn",2008,"The Quarterly Journal of Economics","https://doi.org/10.1162/qjec.2008.123.1.139","Ein Teil der heutigen Unterentwicklung Afrikas lässt sich auf die Langzeitfolgen der Sklavenhandel zurückführen."],
    ["Africa and the Victorians: The Official Mind of Imperialism","Robinson u. a.",1961,"I.B.Tauris","https://doi.org/10.5040/9780755624140","Die Aufteilung Afrikas lässt sich besser aus den strategischen Erwägungen des britischen „official mind“ erklären als aus ökonomischen Automatismen."],
    ["The Empire Project: The Rise and Fall of the British World-System, 1830–1970","Darwin",2009,"Cambridge University Press","https://doi.org/10.1017/cbo9780511635526","Das Britische Empire war ein globales „Weltsystem“, dessen Aufstieg und Fall von weltweiten wirtschaftlichen und geopolitischen Konjunkturen abhing."],
    ["German Colonialism: A Short History","Conrad & O'Hagan",2011,"Cambridge University Press","https://doi.org/10.1017/cbo9781139030618","Der deutsche Kolonialismus war trotz seiner Kürze ein bedeutender Teil des Hochimperialismus mit Nachwirkungen bis in die NS-Zeit und Gegenwart."],
    ["Empire, colony, genocide : conquest, occupation, and subaltern resistance in world history","Moses",2008,"OpenAlex","https://openalex.org/W1594221398","Genozid ist historisch eng mit imperialer Eroberung und kolonialer Herrschaft verknüpft und muss weltgeschichtlich gedeutet werden."],
    ["Patterns of Empire: The British and American Empires, 1688 to the Present","Go",2011,"Cambridge University Press","https://doi.org/10.1017/cbo9780511996559","Das amerikanische Imperium folgt den gleichen Mustern wie das britische und ist daher nicht als Ausnahme zu betrachten."],
    ["Citizenship between Empire and Nation: Remaking France and French Africa, 1945-1960","Cooper",2014,"Princeton University Press","https://doi.org/10.23943/princeton/9780691161310.001.0001","Die Dekolonisation Französisch-Afrikas war kein geradliniger Weg zum Nationalstaat, sondern ein offener Aushandlungsprozess über Bürgerrecht und föderale Alternativen."],
    ["Worldmaking after Empire","Getachew",2019,"Princeton University Press","https://doi.org/10.23943/princeton/9780691179155.001.0001","Antikolonialer Nationalismus war ein Projekt globaler Neuordnung gegen internationale Hierarchie, nicht bloß nationaler Staatsbildung."],
    ["Ending Empire: Contested Sovereignty and Territorial Partition","Spruyt",2005,"Cornell University Press","https://doi.org/10.7591/9781501717871","Wie friedlich ein Imperium endet, hängt von den Vetostrukturen im politischen System der Metropole ab."],
    ["‘Funk Money’: The End of Empires, The Expansion of Tax Havens, and Decolonization as an Economic and Financial Event","Ogle",2020,"Past & Present","https://doi.org/10.1093/pastj/gtaa001","Dekolonisation war auch ein wirtschaftliches und finanzielles Ereignis, das den Aufstieg der Steueroasen beförderte."],
    ["Environment and Empire","Beinart & Hughes",2007,"Oxford University Press","https://doi.org/10.1093/oso/9780199260317.001.0001","Die Geschichte des Britischen Empire ist zugleich eine Umweltgeschichte von Ausbeutung und Naturschutz."],
    ["From Slave Trade to 'Legitimate' Commerce: The Commercial Transition in Nineteenth-Century West Africa","Law",1995,"Cambridge University Press","https://doi.org/10.1017/cbo9780511523861","Das Ende des Sklavenhandels veränderte westafrikanische Gesellschaften tiefgreifend und bildete eine Brücke zum Kolonialimperialismus."],
    ["Culture and Conquest in Mongol Eurasia","Allsen",2001,"Cambridge University Press","https://doi.org/10.1017/cbo9780511497445","Das Mongolenreich war nicht nur ein Eroberungsimperium, sondern ein bewusst gesteuerter Motor des Kultur- und Wissensaustauschs zwischen China und Iran."]
  ],
  "revolutionen": [
    ["States and Social Revolutions: A Comparative Analysis of France, Russia and China","Skocpol",1979,"Cambridge University Press","https://doi.org/10.1017/CBO9780511815805","Klassische vergleichende Analyse der Ursachen sozialer Revolutionen in Frankreich, Russland und China mit Betonung staatlicher Strukturen."],
    ["Toward a Fourth Generation of Revolutionary Theory","Goldstone",2001,"Annual Review of Political Science","https://doi.org/10.1146/annurev.polisci.4.1.139","Schlägt vor, Revolutionen als emergente Phänomene zu verstehen und zunächst die Faktoren der Regimestabilität zu untersuchen."],
    ["The Army and the Land in the Roman Revolution","Brunt",1962,"The Journal of Roman Studies","https://doi.org/10.2307/297878","Die Landfrage verband die Agrarreformen der Gracchen mit den Veteranenversorgungen der Bürgerkriegszeit und machte landhungrige Soldaten zum Motor des Untergangs der Römischen Republik."],
    ["The world turned upside down : radical ideas during the English Revolution","Hill",2019,"Penguin Books","https://openalex.org/W1586534351","Die Englische Revolution brachte eine Fülle radikaler Ideen von unten hervor, die Hill als eigenständige, potenziell revolutionäre Gegenwelt zur siegreichen bürgerlichen Ordnung deutet."],
    ["Inventing the French Revolution: Essays on French Political Culture in the Eighteenth Century","Baker",1990,"Cambridge University Press","https://doi.org/10.1017/cbo9780511625527","Die Französische Revolution entstand aus einer vorrevolutionären Umformung der politischen Sprache und Kultur, deren widersprüchliche Grundbegriffe den Verlauf der Revolution prägten."],
    ["The Age of Revolution: Europe 1789–1848","Hobsbawm",1962,"Weidenfeld and Nicolson","https://openalex.org/W1502520624","Die Verbindung von politischer und industrieller Revolution zwischen 1789 und 1848 schuf die Grundlagen der modernen kapitalistischen Welt und der europäischen Weltdominanz."],
    ["Work and Revolution in France: The Language of Labor from the Old Regime to 1848","Sewell",1980,"Cambridge University Press","https://doi.org/10.1017/cbo9780511583711","Die revolutionäre Arbeiterbewegung Frankreichs bis 1848 wurzelte in einer Verschmelzung von Zunftsprache und revolutionärem Gleichheitsdenken unter Handwerkern."],
    ["The Common Wind: Afro-American Currents in the Age of the Haitian Revolution","Scott",2018,"OpenAlex","https://openalex.org/W2995027076","Das Zeitalter der Haitianischen Revolution war von Kommunikationsnetzen versklavter und freier Schwarzer getragen, die revolutionäre Nachrichten über die Karibik hinweg verbreiteten."],
    ["ECONOMIC CRISES AND THE EUROPEAN REVOLUTIONS OF 1848","Berger & Spoerer",2001,"The Journal of Economic History","https://doi.org/10.1017/s0022050701028029","Die Revolutionen von 1848 wurden in erster Linie durch die unmittelbare Wirtschafts- und Versorgungskrise der Jahre 1845–1847 ausgelöst."],
    ["Making Waves: Democratic Contention in Europe and Latin America since the Revolutions of 1848","Weyland",2014,"Cambridge University Press","https://doi.org/10.1017/cbo9781107045279","Revolutionswellen verbreiten sich durch vorschnelles Nachahmen ausländischer Vorbilder; erst politische Organisationen machten sie langsamer, aber erfolgreicher."],
    ["Toward a Theory of Revolution","Davies",1962,"American Sociological Review","https://doi.org/10.2307/2089714","Revolutionen entstehen aus enttäuschten Erwartungen, wenn eine längere Aufwärtsentwicklung abrupt abbricht (sogenannte J-Kurve)."],
    ["Freedom's Mirror: Cuba and Haiti in the Age of Revolution","Ferrer",2014,"Cambridge University Press","https://doi.org/10.1017/cbo9781139333672","Die Haitianische Revolution wirkte zugleich als Vorbild der Befreiung und als Auslöser einer verschärften Sklavenwirtschaft im benachbarten Kuba."],
    ["Red Petrograd: Revolution in the Factories, 1917–1918","Smith",1983,"Cambridge University Press","https://doi.org/10.1017/cbo9780511562952","Die Russische Revolution wurde in Petrograd wesentlich in den Fabriken ausgetragen, wo Arbeiter über Fabrikkomitees die Demokratisierung ihres Arbeitslebens anstrebten."],
    ["Iran Between Two Revolutions","Abrahamian",1982,"Princeton University Press","https://doi.org/10.1515/9781400844098","Die iranischen Revolutionen des 20. Jahrhunderts lassen sich aus dem Zusammenspiel neuer sozialer Klassen mit politischen Organisationen und dem Versagen des Schah-Regimes erklären."],
    ["No Other Way Out: States and Revolutionary Movements, 1945–1991","Goodwin",2001,"Cambridge University Press","https://doi.org/10.1017/cbo9780511812125","Revolutionen im Kalten Krieg entstanden vor allem dort, wo unnachgiebige autoritäre Regime ihren Gegnern keinen anderen Ausweg als den gewaltsamen Umsturz ließen."],
    ["Now out of Never: The Element of Surprise in the East European Revolution of 1989","Kuran",1991,"World Politics","https://doi.org/10.2307/2010422","Weil Menschen in Diktaturen ihre wahren Präferenzen verbergen, kommen Revolutionen wie 1989 plötzlich und unvorhersehbar, sobald die öffentliche Opposition eine kritische Schwelle überschreitet."],
    ["Dissident Groups, Personal Networks, and Spontaneous Cooperation: The East German Revolution of 1989","Opp & Gern",1993,"American Sociological Review","https://doi.org/10.2307/2096280","Die Leipziger Massenproteste von 1989 entstanden weniger durch Oppositionsgruppen als durch politische Unzufriedenheit, Freundesnetzwerke und spontane Koordination."],
    ["Structure and Example in Modular Political Phenomena: The Diffusion of Bulldozer/Rose/Orange/Tulip Revolutions","Beissinger",2007,"Perspectives on Politics","https://doi.org/10.1017/s1537592707070776","Die „Farbrevolutionen“ verbreiteten sich durch Nachahmung erfolgreicher Vorbilder, deren Wirkung jedoch von strukturellen und institutionellen Bedingungen begrenzt wurde."],
    ["Telling October: Memory and the Making of the Bolshevik Revolution","Corney",2004,"Cornell University Press","https://doi.org/10.7591/9781501727030","Die „Oktoberrevolution“ als feststehendes Ereignis ist zu einem großen Teil das Produkt einer gezielt geschaffenen bolschewistischen Gründungserzählung der 1920er Jahre."],
    ["The American Revolution in Indian Country: Crisis and Diversity in Native American Communities","Calloway",1995,"Cambridge University Press","https://doi.org/10.1017/cbo9780511816437","Für die indigenen Gemeinschaften Nordamerikas war die Amerikanische Revolution eine tiefe Krise, die sie trotz unterschiedlicher Strategien mit einem gemeinsamen, folgenschweren Erbe zurückließ."]
  ],
  "ideologien": [
    ["Liberalismus. Zur historischen Semantik eines europäischen Deutungsmusters","Leonhard",2001,"Oldenbourg","https://doi.org/10.1524/9783486707564","Grundlegende begriffsgeschichtliche Studie zum europäischen Liberalismus im 18. und 19. Jahrhundert."],
    ["The Five Stages of Fascism","Paxton",1998,"The Journal of Modern History","https://doi.org/10.1086/235001","Beschreibt fünf Stadien faschistischer Bewegungen, die nur NS-Deutschland und das faschistische Italien ganz durchliefen; Faschismus sei nicht allein über Ideologie zu definieren."],
    ["Mass and Elite in Democratic Athens: Rhetoric, Ideology, and the Power of the People","Ober",1989,"Princeton University Press","https://doi.org/10.1515/9781400820511","Die Stabilität der athenischen Demokratie beruhte auf einer gemeinsamen Ideologie, die in der öffentlichen Rede politische Gleichheit und soziale Ungleichheit miteinander versöhnte."],
    ["British Identities before Nationalism: Ethnicity and Nationhood in the Atlantic World, 1600–1800","Kidd",1999,"Cambridge University Press","https://doi.org/10.1017/cbo9780511495861","Vor dem modernen Nationalismus waren ethnische Identitäten in Großbritannien den konfessionellen und rechtlichen Loyalitäten untergeordnet und deutlich durchlässiger als später."],
    ["The Anti-Jacobin Novel: British Conservatism and the French Revolution","Grenby",2001,"Cambridge University Press","https://doi.org/10.1017/cbo9780511484278","Der britische Konservatismus formierte sich in Reaktion auf die Französische Revolution auch über eine breite populäre Romanliteratur, die Hierarchie verteidigte und Radikalismus bekämpfte."],
    ["Liberalism and Empire: A Study in Nineteenth-Century British Liberal Thought","Mehta",1999,"University of Chicago Press","https://doi.org/10.7208/chicago/9780226519180.001.0001","Der britische Liberalismus des 19. Jahrhunderts rechtfertigte das Empire aus seinen eigenen Fortschrittsannahmen heraus, was eine grundlegende Spannung in der liberalen Theorie offenlegt."],
    ["A Turn to Empire: The Rise of Imperial Liberalism in Britain and France","Pitts",2005,"Princeton University Press","https://doi.org/10.1515/9781400826636","Der imperiale Liberalismus des 19. Jahrhunderts war kein notwendiges Merkmal liberalen Denkens, sondern eine Abkehr von der Imperiumskritik der Aufklärer des späten 18. Jahrhunderts."],
    ["The Modern World-System IV: Centrist Liberalism Triumphant, 1789–1914","Wallerstein",2011,"University of California Press","https://doi.org/10.1525/9780520948600","Im 19. Jahrhundert setzte sich ein zentristischer Liberalismus als vorherrschende Ideologie des kapitalistischen Weltsystems gegen Konservatismus und Radikalismus durch."],
    ["Fascists","Mann",2004,"Cambridge University Press","https://doi.org/10.1017/cbo9780511806568","Der klassische Faschismus war eine spezifische Antwort auf die Nachkriegskrisen Europas, getragen von identifizierbaren sozialen Gruppen, deren Ideologieelemente bis heute fortwirken."],
    ["Bowling for Fascism: Social Capital and the Rise of the Nazi Party","Satyanath u. a.",2017,"Journal of Political Economy","https://doi.org/10.1086/690949","Ein dichtes Vereinsleben erleichterte in der Weimarer Republik den Aufstieg der Nationalsozialisten, sodass soziales Kapital unter instabilen politischen Bedingungen die Demokratie untergraben konnte."],
    ["The Nazi Connection: Eugenics, American Racism, and German National Socialism","Kühl",1994,"OpenAlex","https://doi.org/10.1093/oso/9780195082609.001.0001","Die Rassenideologie des Nationalsozialismus war eng mit der amerikanischen Eugenikbewegung verflochten und Teil eines internationalen Rassismus."],
    ["The Ideological Foundations of the New Life Movement: A Study in Counterrevolution","Dirlik",1975,"The Journal of Asian Studies","https://doi.org/10.2307/2054509","Die Neue-Leben-Bewegung der Kuomintang war eine moderne konterrevolutionäre Ideologie, keine Rückkehr zur chinesischen Tradition."],
    ["The Socialist System: The Political Economy of Communism","Kornai",1992,"OpenAlex","https://doi.org/10.1093/0198287763.001.0001","Der klassische Sozialismus war ein in sich geschlossenes, aber ineffizientes System, dessen Reformversuche zwangsläufig zu seiner Auflösung führten."],
    ["What Was Socialism, and What Comes Next?","Verdery",1996,"Princeton University Press","https://doi.org/10.2307/j.ctt7rnmm","Das Ende des Sozialismus führte nicht geradlinig zum Kapitalismus, sondern zu eigenständigen lokalen Umbrüchen, die nur aus der Logik des vorherigen Systems verständlich sind."],
    ["Trust the People! Populism and the Two Faces of Democracy","Canovan",1999,"Political Studies","https://doi.org/10.1111/1467-9248.00184","Populismus ist kein Fremdkörper, sondern entspringt der unauflösbaren Spannung zwischen pragmatischer und erlösender Demokratie."],
    ["The Saffron Wave: Democracy and Hindu Nationalism in Modern India","Hansen",1999,"Princeton University Press","https://doi.org/10.2307/j.ctt7s2fq","Der Hindunationalismus ist ein konservativer Populismus, der aus den Spannungen der indischen Demokratisierung erwuchs und ethnischen Mehrheitsanspruch mit demokratischer Mobilisierung verband."],
    ["Exclusionary vs. Inclusionary Populism: Comparing Contemporary Europe and Latin America","Mudde & Kaltwasser",2012,"Government and Opposition","https://doi.org/10.1017/gov.2012.11","Populismus ist eine dünne Ideologie, die in Europa vor allem ausgrenzend und in Lateinamerika vor allem einschließend auftritt."],
    ["From Fascism to Populism in History","Finchelstein",2019,"University of California Press","https://doi.org/10.2307/j.ctvpb3vkk","Der Populismus der Nachkriegszeit ging aus dem Faschismus hervor, ist aber eine eigenständige, formal demokratische Entwicklungslinie, die von ihm unterschieden werden muss."],
    ["Cultural Backlash: Trump, Brexit, and Authoritarian Populism","Norris & Inglehart",2019,"Cambridge University Press","https://doi.org/10.1017/9781108595841","Der Aufstieg des autoritären Populismus ist eine kulturelle Gegenreaktion auf den langfristigen Wertewandel hin zu liberalen, postmaterialistischen Einstellungen."],
    ["Faith In Nation: Exclusionary Origins Of Nationalism","Marx",2003,"OpenAlex","https://doi.org/10.1093/oso/9780195154825.001.0001","Die liberalen, säkularen Nationalstaaten des Westens gründen auf illiberalen, religiös-exklusiven Ursprüngen des frühneuzeitlichen Nationalismus."]
  ],
  "frieden": [
    ["After Victory: Institutions, Strategic Restraint, and the Rebuilding of Order after Major Wars","Ikenberry",2001,"Princeton University Press","https://doi.org/10.1515/9781400823963","Vergleicht die Nachkriegsordnungen von 1815, 1919, 1945 und 1989: Siegermächte binden sich zunehmend durch Institutionen, um stabile Ordnungen zu schaffen."],
    ["Der überforderte Frieden. Versailles und die Welt 1918–1923","Leonhard",2018,"C.H. Beck","https://www.perlentaucher.de/buch/joern-leonhard/der-ueberforderte-frieden.html","Globale Geschichte der Pariser Friedensordnung: Kriegsschulden und Wahlversprechen engten die Vertragsbedingungen stark ein, auch Kolonialbewegungen werden einbezogen."],
    ["Interstate Arbitrations in the Greek World, 337–90 B. C.","Ager",1996,"University of California Press","https://doi.org/10.1525/9780520913493","Die hellenistische Staatenwelt verfügte mit der zwischenstaatlichen Schiedsgerichtsbarkeit über ein breit genutztes Instrument friedlicher Konfliktbeilegung."],
    ["Pax and the Politics of Peace","Cornwell",2017,"Oxford University Press","https://doi.org/10.1093/oso/9780198805632.001.0001","Die pax Romana war kein bloßer Zustand, sondern ein politisch umkämpfter Begriff, den Augustus zur Legitimation seiner Herrschaft und des römischen Weltreichs monopolisierte."],
    ["Subsidies and Diplomacy: Rome and Persia in Late Antiquity","Blockley",1985,"Phoenix","https://doi.org/10.2307/1088870","Subsidienzahlungen waren ein zentrales, aber politisch heikles Instrument spätrömischer Friedenssicherung, das zwischen kostengünstiger Diplomatie und demütigendem Tribut schwankte."],
    ["The Peace of Westphalia, 1648–1948","Gross",1948,"American Journal of International Law","https://doi.org/10.2307/2193560","Der Westfälische Friede gilt als Gründungsurkunde einer Staatenordnung souveräner Territorialstaaten, an der sich noch die UN-Charta messen lassen muss."],
    ["To Order the Minds of Scholars: The Discourse of the Peace of Westphalia in International Relations Literature1","Schmidt",2011,"International Studies Quarterly","https://doi.org/10.1111/j.1468-2478.2011.00667.x","Das „Westfälische System“ ist eher ein nachträglich konstruierter Idealtyp der Politikwissenschaft als eine historische Beschreibung des Friedens von 1648."],
    ["Power Transitions and Great Power War from Westphalia to Waterloo","Kim",1992,"World Politics","https://doi.org/10.2307/2010522","Auch zwischen 1648 und 1815 brachen Großmachtkriege vor allem dann aus, wenn ein Herausforderer zur Vormacht aufschloss."],
    ["The Congress of Vienna and its Legacy: War and Great Power Diplomacy after Napoleon","Jarrett",2013,"I.B.Tauris","https://doi.org/10.5040/9780755621170","Der Wiener Kongress und das Kongresssystem waren der erste bewusste Versuch einer kooperativen internationalen Friedensordnung und markieren den Beginn moderner Großmachtdiplomatie."],
    ["The Concert of Europe: A Fresh Look at an International System","Elrod",1976,"World Politics","https://doi.org/10.2307/2009888","Das Europäische Konzert von 1815 bis 1854 war ein bewusst gestaltetes und weitgehend erfolgreiches System der Friedenssicherung unter den Großmächten."],
    ["War and Punishment: The Causes of War Termination and the First World War","Goemans",2000,"Princeton University Press","https://doi.org/10.1515/9781400823956","Ob und wann Kriege enden, hängt wesentlich vom Regimetyp und den innenpolitischen Risiken der Führer ab, wie der Erste Weltkrieg zeigt."],
    ["The Treaty of Versailles: A Reassessment after 75 Years","Boemeke u. a.",1998,"Cambridge University Press","https://doi.org/10.1017/cbo9781139052450","Der Versailler Vertrag war ein Kompromiss divergierender alliierter Friedensziele, den schon seine Urheber als vorläufig und revisionsbedürftig ansahen."],
    ["The Guardians: The League of Nations and the Crisis of Empire","Pedersen",2015,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780199570485.001.0001","Der Völkerbund prägte über das Mandatssystem die moderne Weltordnung, indem er imperiale Herrschaft internationaler Kontrolle unterwarf und den Weg zur Eigenstaatlichkeit veränderte."],
    ["The League of Nations' Rescue of Armenian Genocide Survivors and the Making of Modern Humanitarianism, 1920–1927","Watenpaugh",2010,"The American Historical Review","https://doi.org/10.1086/ahr.115.5.1315","Die Rettungsaktion des Völkerbunds für armenische Genozidüberlebende prägte den modernen Humanitarismus, war aber zugleich mit kolonialen Ordnungsvorstellungen verflochten."],
    ["Securing the World Economy: The Reinvention of the League of Nations, 1920-1946","Clavin",2013,"Oxford University Press","https://doi.org/10.1093/acprof:oso/9780199577934.001.0001","Der Völkerbund erfand sich als Hüter der Weltwirtschaft neu und legte damit Grundlagen für die internationalen Organisationen der Nachkriegsordnung."],
    ["From League of Nations to United Nations","Goodrich",1947,"International Organization","https://doi.org/10.1017/s002081830000655x","Die Vereinten Nationen standen trotz rhetorischer Abgrenzung in wesentlicher Kontinuität zum Völkerbund."],
    ["The emergence of cooperation: national epistemic communities and the international evolution of the idea of nuclear arms control","Adler",1992,"International Organization","https://doi.org/10.1017/s0020818300001466","Nukleare Rüstungskontrolle entstand aus Ideen einer nationalen Expertengemeinschaft, die sich über politische Auswahl international verbreiteten und im ABM-Vertrag institutionalisiert wurden."],
    ["Toward Nuclear Abolition: A History of the World Nuclear Disarmament Movement, 1971-Present","Wittner",2003,"Stanford University Press","https://doi.org/10.1515/9781503624320","Die weltweite Anti-Atom-Bewegung zwang Regierungen seit den 1970er-Jahren maßgeblich zu nuklearer Rüstungskontrolle und Abrüstung."],
    ["THE CAUSES OF WAR AND THE CONDITIONS OF PEACE","Levy",1998,"Annual Review of Political Science","https://doi.org/10.1146/annurev.polisci.1.1.139","Die Kriegsursachenforschung kennt kaum allgemeingültige Gesetze, ist aber theoretisch und methodisch deutlich präziser geworden."],
    ["New Histories of the United Nations","Amrith & Sluga",2008,"Journal of world history","https://doi.org/10.1353/jwh.0.0021","Die Geschichte der Vereinten Nationen ist mehr als Diplomatiegeschichte: Sie ist ein Schauplatz, an dem Fragen von Rasse, Dekolonisation, Entwicklung und Geschlecht in der Nachkriegsordnung verhandelt wurden."]
  ]
};
POLITIK.forEach(function (x) { x.f = FORSCHUNG_POLITIK[x.id] || []; });
// FORSCHUNG-ENDE
if (typeof module !== "undefined") module.exports = POLITIK;
