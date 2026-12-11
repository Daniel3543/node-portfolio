const fs = require("fs");

// 1ին > Ստուգում,
function for_log() {
    const file_make = "../a1/make.doc";

    if(fs.existsSync(file_make)) {
        logic(file_make);
    }
    else {
        console.log("Nothing;");
    }
}
for_log();

// 2րդ > Ստացում,
function logic(file_make){
    // console.log("Includes;");
    const chip = fs.readFileSync(file_make, { encoding : "utf-8", flag : "r" });
    // console.log(chip) > TypeOf > String,

    const array = chip.split("\r\n");
    end(array);
}

// 3րդ > Որոշում;
function end(array) {
    const for_export = [];

    for(let i = 0; i < array.length; i++) {
        if(i % 3 === 0) {
            continue;
        }
        else {
            for_export.push(array[i]);
        }
    }

    module.exports  = for_export;
    
}
