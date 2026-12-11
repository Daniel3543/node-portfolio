const fs = require("fs");
const json_name = "./example.json";

fs.existsSync(json_name) ? array() : console.log("Nothing");

function array() {
    const chip = fs.readFileSync(json_name, { encoding : "utf-8", flag : "r+" });
    // console.log(chip);
    
    const object = JSON.parse(chip);

    

    console.log(object);

}


