// console.log("Worked");

// Ամենօրյա Օգտագործվող Կոդեր,

const x1 = "String";
const x2 = 99;
const x3 = Math.round(Math.random() * 739);
const x4 = [];
const x5 = { name : "Անի", surname : "Սարգսյան", birthday : 2003 };
const x6 = null;
const x7 = NaN;
var x8 = "Հասկացար";
const x9 = true;

// console.log(x1, x2, x3, x4, x5, x6, x7, x8, x9);
// console.log(x1);
// console.log(x2);
// console.log(x3);
// console.log(x4);
// console.log(x5);
// console.log(x6);
// console.log(x7);
// console.log(x8);
// console.log(x9);

function for_three () {
    let resultat = x1 * x3;
    
    if(Number.isNaN(resultat)) { // Այսպես NaN_ին Պայման Կապել;
        console.log(x7);
    }
    else {
        console.log("Նորմալ է՛");
    }
}
// for_three();

function for_array_in_obj() {
    x4.unshift(x5); //unshift Добавляет один или несколько элементов в начало массива, Сдвигает все существующие элементы вправо, чтобы освободить место в начале, Возвращает новую длину массива после добавления элементов.
    x4.push(x5); //push добавляет один или несколько элементов в конец массива.

    console.log(x4);
}
// for_array_in_obj();

function for_end() {
    console.log(typeof(x8));
    
    if(x8 === undefined) {
        if(x6 === null) {
            console.log("Worked");
        }
    }
    else {
        console.log("Dont Includes undefined, just match this is a > " + x8);
    }
}
for_end();


