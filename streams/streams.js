import fs from 'node:fs';
import readLine from "node:readline";
import {Titanic} from "../titanic/titanic.js";

const fileStream = fs.createReadStream('./train.csv', 'utf-8');

const reader = readLine.createInterface({
    input: fileStream,
    crlfDelay: Infinity
});

const stats = new Titanic(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
let isFirstLine = true;

reader.on('line', (line) => {
    if(isFirstLine) {
        isFirstLine = false;
        return;
    }
    stats.addRow(line);
})


reader.on('close', () => {
    console.log(`Total Fares:`, stats.totalFares.toFixed(2));
    console.log(`Average fares by classes:`, stats.avgFaresByClasses);
    console.log(stats.totalSurvived);
    console.log(stats.totalSurvivedByGender);
    console.log(stats.totalSurvivedChildren);
})
