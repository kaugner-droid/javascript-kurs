class Textanalyse {

    anzahlZeichen(text) {
        let anzahlZeichen = text.length;
        return anzahlZeichen;
    }

    anzahlWoerter(text) {
        let woerter = text.split(" ");
        let anzahlWoerter = woerter.length;
        return anzahlWoerter;
    }

}