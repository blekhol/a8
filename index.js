import readline from "readline/promises";
import fs from "fs";
import { beolvas } from "./beolvas.js";
import chalk from "chalk";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const db = await rl.question("Mennyi teszt adat legyen generálva?");

let magassagok = [];

for (let i = 0; i < db; i++) {
    magassagok.push(Math.floor((Math.random() * 50) + 150));
}

magassagok.sort();
console.log(magassagok);

for (let magassag of magassagok) {
    fs.appendFileSync("magassagok.txt", magassag + "\n");
}

console.log("==== Tantermek ============================");

if (fs.existsSync("petrik-termek.csv")) {
    let aa = beolvas("petrik-termek.csv");

    aa.forEach(element => {
        console.log(element.toString());
    });
}
else {
    console.log(chalk.red("Nem létezik ilyen file"));
}

rl.close();