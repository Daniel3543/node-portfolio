function obj_litle() {
    let obj = {
        title_1: "Info_1", title_2: "Info_2", title_3: "Info_3", title_4: "Info_4", title_5: "Info_5"
    }

    obj.title_1 = "???";
    obj.title_2 = "???";
    obj.title_3 = "???";
    obj.title_4 = "???";
    obj.title_5 = "???";

    for (let key in obj) { // Key, Պայման;
        // console.log(key);
    }

    for (let key in obj) { // Value;
        console.log(obj[key]);
    }

}
// obj_litle();

function object_large() {
    const object = {
        a: {
            title_1: "A_Info_1", title_2: "A_Info_2", title_3: "A_Info_3", title_4: "A_Info_4", title_5: "A_Info_5"
        },
        b: {
            title_1: "B_Info_1", title_2: "B_Info_2", title_3: "B_Info_3", title_4: "B_Info_4", title_5: "B_Info_5"
        },
        c: {
            title_1: "C_Info_1", title_2: "C_Info_2", title_3: "C_Info_3", title_4: "C_Info_4", title_5: "C_Info_5"
        },
    }

    object.b.title_1 = "???";
    object.b.title_2 = "???";
    object.b.title_3 = "???";
    object.b.title_4 = "???";
    object.b.title_5 = "???";

    for (let key in object) {
        for (let x in object[key]) {
            // console.log(object[key][x]); > Բոլորը;
        }
    }

    for (let key in object.b) {
        console.log(object.b[key]); // Միայն Նախնտրածին;
    }

}
// object_large();

function long() {
    const object = Object.create({}, {
        name: {
            value: "Dodo",
            enumerable: true,
            writable: true,
            configurable : true
        },
        surname: {
            value: "Dodashvili",
            enumerable: true,
            writable: true
        },
        birthday: {
            value: 1997,
            enumerable: true,
            writable: true
        },
        age: {
            get() {
                return new Date().getFullYear() - this.birthday;
            }
        }
    });


    object.name     = "Անի";
    object.surname  = "Աբգարյան";
    object.birthday = 2003;

    delete object.name;

    for (let key in object) {
        console.log(object[key]); // Միայն Նախնտրածին;
    }



}
long();


