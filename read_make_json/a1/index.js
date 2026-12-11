const fs = require("fs");

const file_name = "./example.json";

function stugum () {
    if(fs.existsSync(file_name)) {
        logic();
    }
    else {
        console.log("Nothing;");
    }
}
stugum();

function logic() {
    const chip = fs.readFileSync(file_name, { encoding : "utf-8", flag : "r" });
    console.log(chip); // > String;
    
    const obj = JSON.parse(chip);
    console.log(obj);

    console.log(obj.bool, obj.test, obj.txtNum);
    
}



