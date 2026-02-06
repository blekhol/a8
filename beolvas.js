import Tanterem from "./Tanterem.js";
import fs from "fs";
import * as csv from "csv/sync";

export function beolvas(fajlnev) {
    let tantermek = []; 
    
    let szoveg = fs.readFileSync(fajlnev).toString();

    let adat = csv.parse(szoveg, {
        delimiter : ";",
        columns : true
    });

    adat.forEach(element => {
        tantermek.push(new Tanterem(element.epulet, element.sorszam, element.osztaly));
    });

    return tantermek;
}