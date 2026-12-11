const fs = require("fs");
const resultat = require("../logic/index");

const image_folder = "../images";

function test_1() {
    if(fs.existsSync(image_folder)) {
        console.log("Կարող եք Ծրագրել if(){}_ում, Ամեն Բան Նորմալ է;");
        console.log(resultat);
    }
    else {
        console.log("Դուք Չունեք Այդպիսի Ֆայլ;");
    }
}
// test_1();

// Թհերների Պայման Կապել;
function test_2() {
    const index = "../for_html/index.html";
    const next  = "../for_html/next/next.html";
    const end   = "../for_html/next/end/end.html";

    fs.existsSync(index) ? for_true("index") : console.log("Nothing");
    fs.existsSync(next)  ? for_true("next")  : console.log("Nothing");
    fs.existsSync(end)  ? for_true("end")    : console.log("Nothing");

    function for_true (y) {
        console.log("Ճիշտ է; " + y);
    }

}
test_2();


