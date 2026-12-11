const fs = require("fs");

const info = './info.doc';

fs.existsSync(info) ? console.log("Includes") : console.log("Nothing");

function program() {
    const for_file = fs.readFileSync(info, { encoding : "utf8", flag : "r+" });

    const array = for_file.split(" ");
    
    module.exports = array;
    
}
program();
