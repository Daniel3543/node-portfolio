// Պատրաստել JSON,
// Երբ Ունենք Արժեքներ Հասարակ Տվյալի Տեսակներով,
// JSON.stringify() > Դարձնել JSON, Հասարակ Object_ից,
// Շարունակելու Համար > Պարտադիր Նշել > a2 > index.js;

const fs = require("fs");

const arr = ["BMW", "Mazda", "Mercedes-Benz", "Volvo", "Hyundai"];

let obj = {
    "course"  : "Node.js 2026",
    "sprints" : 12,
    "tasks"   : 19,
}

// Դրսից Ավելացնել Object_ում;
obj.array = arr;

// console.log(arr);
// console.log(obj.array);

function program() {
    const make_file = "./example.json";
    fs.writeFileSync(make_file, JSON.stringify(obj, null, 2), { encoding : "utf8", flag : "w" });
}
program();


