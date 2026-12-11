function p_1 () {
    const array = require("../a1/index");

    const resultat = [];

    for (let i = 0; i < array.length; i++) {
        if (i === 6 || i === 8 || i === 3) {
            continue;
        }
        else {
            resultat.push(array[i]);
        }
    }

    console.log(resultat);
    
}
// p_1();

const array = require("../a1/index");

function p_2 () {
    array.forEach((elem, index) => {
        console.log(elem);
    });
}
p_2();