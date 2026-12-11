const fs = require("fs");

// Ծրագիր որը կգտնի Երգ,
// Կստուգենք Երգի Կիլոբայթը;
const music_3 = "../images/audio/3.mp3";

function program_1() {

    if(fs.existsSync(music_3)) {
        program_2();
    }
    else {
        console.log("Nothing;");
    }
    
}

// Երգի Կիլոբայթի Ծրագիրը Կազմել Ներքևում և Կանչել if(){}_ում;
function program_2() {
    console.log("So Good, Just Includes Your File Then Music :" + music_3);
    
    const kilobite = fs.statSync(music_3).size;
    
    if(kilobite) {
        console.log(kilobite);
    }
    
}

// program_1();

// Վերցնել Օրինակ Վիդեո > Ստուգել > Ֆայլ է, Պապկա է, Ունի Կիլոբայթ;
function program_3 () {
    const video_3 = "../images/video/3.mp4";

    try {
        const video_3_file   = fs.statSync(video_3).isFile(); // console.log(video_3_file);
        const video_3_folder = fs.statSync(video_3).isDirectory(); console.log(video_3_folder);
        const video_3_size   = fs.statSync(video_3).size; console.log(video_3_size);

    }
    catch {
        console.log("Համակարգում Ունենք Խնդիր");
    }

}
// program_3();

function program_4() {
    const for_state = "./";

    if(fs.existsSync(for_state)) {
        console.log("Includes;");

        const for_this = fs.statSync(for_state);

        if (for_this.isDirectory()) {
            console.log("Այո Այդպես է, Այն Պապկա է;");
        }
        else {
            console.log("Ոչ Սա Պապկա Չէ, Այլ Ֆայլ է;");
        }

    }
    else {
        console.log("Nothing");
    }

}
// program_4();


// Ստուգել Ֆայլին;
function program_5() {
    const x_name = "../images/public/1.jpg";
    try {
        if(fs.existsSync(x_name)) {
            console.log("Ունենք");

            const img = fs.statSync(x_name);

            if(img.isFile()) {
                console.log("Սա Նկար է որը Հասկացվում է Ֆայլ, բայց կոնկռետ Ֆայլ Չէ");
            }
            else {
                console.log("Ոչ Սա Ֆայլ Չէ;");
            }

        }
        else {
            console.log("Չունենք");
        }
    }
    catch {
        console.log("Ունեք Համակարգում Խնդիր;");
    }
}
program_5();




