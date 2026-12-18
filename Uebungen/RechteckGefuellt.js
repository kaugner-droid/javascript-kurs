// Klasse erbt von Rechteck
class RechteckGefuellt extends Rechteck {

    constructor(x, y, breite, hoehe, fuellung, rahmen, dicke) {

        // Eigenschaften der Elternklasse übernehmen
        super(x, y, breite, hoehe);

        // Zusätzliche Eigenschaften
        this.fuellung = fuellung;
        this.rahmen = rahmen;
        this.dicke = dicke;
    }

    // Füllungsfarbe ändern
    fuellungFaerben(farbe) {
        this.fuellung = farbe;
    }

    // Rahmenfarbe ändern
    rahmenFaerben(farbe) {
        this.rahmen = farbe;
    }

    // Rahmendicke verändern
    rahmenSkalieren(faktor) {
        this.dicke *= faktor;
    }

    // Ausgabe erweitern
    toString() {
        return super.toString() +
            `, Füllung: ${this.fuellung}, Rahmen: ${this.rahmen}/${this.dicke}`;
    }
}