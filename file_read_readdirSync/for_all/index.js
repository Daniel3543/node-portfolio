// fs   > Ֆայլ Սիստեմ, Ձախակողմյան Հատված,
// path > Ճանապարհ Դեպի > Պապկաներ և Ֆայլեր,
const fs = require("fs");
const path = require("path");

const image = "../image";

const all_pictures = fs.readdirSync(image);

let ztvac = [];

for (let i = 0; i < all_pictures.length; i++) {
    if (i % 2 === 0) {
        continue;
    }
    else {
        ztvac.push(all_pictures[i]);
    }
}

module.exports.global = ztvac;


// Վերցնել Ցանկացած Ուղղաություն Նշված Կարգով,
// console.log(path.join(__dirname, "../image"));


