const for_file = require("./index");

console.log(for_file);


for_file.forEach((elem, index) => {
    if(index % 2 === 0) {
        console.log(elem);
    }
});