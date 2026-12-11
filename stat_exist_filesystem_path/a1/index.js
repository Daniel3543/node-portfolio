// const arr = ["1.jpg"];

const fs = require("fs");

// function program_1 () {
    const image = "../images";

    const photo = fs.readdirSync(image);

    module.exports = photo;

// }
// program_1();


