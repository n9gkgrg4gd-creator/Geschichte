// Vertiefung aus der Forschung: ausführliche Texte zu Epochen, Ländern, Politik und Biografien.
// Aufbau: VERTIEFUNG[bereich][id] = [Absatz, Absatz, ...]
// Belege im Text als [[Autor Jahr]] – sie werden mit der Fachliteratur der Datenbank verlinkt.
var VERTIEFUNG = {
  epochen: {},
  laender: {},
  politik: {},
  biografien: {}
};
if (typeof module !== "undefined") module.exports = VERTIEFUNG;
