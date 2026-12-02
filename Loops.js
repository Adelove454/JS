// Repeat 5 times
//  For loop
/* for of
       in
       each
       for(initial; condition;increment){
       Statement to run
    }  
       */
for (let i = 1; i <= 5; i++) {
    console.log("Lap " + i);
}

for (let x = 0; x <= 72; x++) {
    console.log("this is x", x)
    console.log(`2 * ${x} = ${x * 2}`);
}


for (let x = 0; x <= 72; x++) {
    console.log("this is x", x)
    console.log(`3 * ${x} = ${x * 3}`);
}

const offenders = ["Shina", "Zep", "Adeife", "Juwon", "Henry"];
for (let names = 0; names <= offenders.length; names++) {
    console.log("malt :" + offenders[names]);
}

const names = ["Adeife", "Zep", "Juwon", "Henry", "Ayo", "Ayomi",];
for (let i = 0; i < names.length; i++) {
    console.log(`My name is ${names[i]} and I am taking JavaScript`);
}

// While loop u set the Duration for the loop

let count = 3;
while (count > 0) {
    console.log(count);
    count--;
}


let count = 70;
while (count > 18) {
    console.log("you are permitted to enter: ", count)
    count--
}

// 

let i = 1;
while (i <= 10) {
    console.log("this is: ", i);
    i++;
}

let x = 2;
while (x <= 20) {
    console.log(x);
    x += 2;
}

let y = 10;
while (y >= 1) {
    console.log(y);
    y--;
}


// <h1 id="tit"