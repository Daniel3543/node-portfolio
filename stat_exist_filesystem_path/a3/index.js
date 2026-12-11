const fs = require("fs");
const path = require("path");
const folder_name = "../videos/1.mp4";

function stugum() {
    fs.existsSync(folder_name) ? logic() : console.log("Nothing");

    function logic() {
        const kilobite = fs.statSync(folder_name);

        if(kilobite.size <= 68296165) {
            console.log("Կարող եք Ծրագրել Ներբեռնման Պրոցեսսը;");
        }
        else {
            console.log("Վիդեոն Cup-Cut Արեք, Այն Ծավալուն է;");
        }
    }

}
// stugum();

// isFile()      > Ֆայլեր,
// isDirectory() > Պապկաներ,
// size          > Չափ;
function next() {
    const a3 = "./";

    fs.existsSync(a3) ? logic() : console.log("Nothing");
    
    function logic() {
        // console.log("Includes");

        const chip = fs.statSync(a3);

        if(chip.isDirectory()) {
            console.log("Սա Պանակ է");
        }
        else {
            console.log("Սա Ֆայլ է");
        }

    }

}
// next();

function end() {
    try {
        console.log("Ամեն Բան Կարգին է");

        const img = '...../images';

        const chip = fs.statSync(img);
        
        console.log(chip);
        
    }
    catch {
        console.log("Ունենք Համակարգում Խնդիր՛");
    }
}
end();



