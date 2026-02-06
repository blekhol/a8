export default class Tanterem {
    constructor(epulet, sorszam, osztaly) {  
        this.epulet = epulet;
        this.sorszam = sorszam;
        this.osztaly = osztaly;
    }

    toString() {
        return `Épület: ${this.epulet}, sorszám: ${this.sorszam}, osztály: ${this.osztaly}`;
    }
}