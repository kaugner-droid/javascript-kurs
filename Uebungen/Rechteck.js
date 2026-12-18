// Klasse für geometrische Rechtecke
class Rechteck {

    constructor(x, y, breite, hoehe) {
        this.x = x;
        this.y = y;
        this.breite = breite;
        this.hoehe = hoehe;
    }

    verbreitern(wert) {
        this.breite += wert;
    }

    erhoehen(wert) {
        this.hoehe += wert;
    }

    skalieren(faktor) {
        this.breite *= faktor;
        this.hoehe *= faktor;
    }

    verschieben(x, y) {
        this.x += x;
        this.y += y;
    }

    toString() {
        return `Ort: ${this.x}/${this.y}, Größe: ${this.breite}/${this.hoehe}`;
    }
}