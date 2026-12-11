const fs = require("fs");
const path = require("path");

const resultat = [];

const path_to_dir_1 = "../images/audio";
const path_to_dir_2 = "../images/public";
const path_to_dir_3 = "../images/video";

const array_1 = fs.readdirSync(path_to_dir_1);
const array_2 = fs.readdirSync(path_to_dir_2);
const array_3 = fs.readdirSync(path_to_dir_3);

const all = [];

for (let i = 0; i < array_2.length; i++) {
    if (i === 2 || i === 5 || i === 8) {
        continue;
    }
    else {
        all.push(array_2[i]);
    }
}

resultat.push(array_1, all, array_3);

module.exports = resultat;

