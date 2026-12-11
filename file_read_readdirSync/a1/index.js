// Ինչպես Նկատի Ունենալ Ձախակողմյան Ֆայլերի, Պապկաների․․․ և այլն,
// Նրանց Լինել թէ Չլինելու Հանգամանքի Վրա Գործարկել, Ծրագիր;

const HTML = "./index.html";

const fs = require("fs");
const { global } = require("../for_all/index");

function program() {
    if(fs.existsSync(HTML)) {
        console.log("Ամեն Բան Նորմալ է, Գործողությունը ընթացքի Մեջ է");
        console.log(global);
    }
    else {
        console.log("Համակարգում Ունենք Խնդիր");
    }
}
program();

