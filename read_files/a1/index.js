const fs = require("fs");

const file_name = "../a1/file.txt";

function stugum() {
    fs.existsSync(file_name) ? program_for_read() : console.log("Empty");
}

stugum();

function program_for_read() {
    // console.log("includes : " + file_name);

    // const chip = fs.readFileSync(file_name); // Buffer, Սխալ Չի;
    
    const chip_end = fs.readFileSync(file_name, { encoding : "utf-8", flag : "r" });
    // console.log(chip_end);

    // \r\n' + > Սխալ,
    const arr = [];
    arr.push(chip_end);
    // console.log(arr);
    
    // split() > Զանգված, Կտված Մեր Ուզածով;
    const for_split = chip_end.split("\r\n");
    
    console.log(for_split);
    
}

// encoding : "utf-8" > Ապահովել Կադիրովկան, Տառերի Ճանաչում;
