const fs   = require("fs");
const path = require("path");

function program_1() {
    const path_to_file = "../images/public/4.jpg"; // Ինքն է,
    console.log(path_to_file);

    const for_parent = path.dirname(path_to_file); // Իր Ծնողը,
    console.log(for_parent);

    const for_ext = path.extname(path_to_file); // Ֆորմատը,
    console.log(for_ext);

    const for_object = path.parse(path_to_file); // Այս Իրի Տվյալները Object_ում;
    console.log(for_object);

}
// program_1();

// Ստացիր Գնտելով Նկարններին > Դարձրու Զանգված,
// Ցիկով Ստացիր Զանգվածի Բոլոր Նկարներին > Որպես String;

