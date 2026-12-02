// function greet() {
//     alert("Hello world")
//     console.log("Hello world");
// }

// greet()

// function with parameters
// function greeting(name){
//     alert(`Hello ${name}`);
//     console.log(`Hello ${name}`);
// }
// greeting("Juwon");


// function addTwoNumders(x,y){
//     console.log(x + y)
// }
// addTwoNumders(10 ,20)

// function mulitiplication(x,y){
//     console.log(x * y);
// }
// function modulo(x,y){
//     console.log(x % y);
// }
// function subtraction(x,y){
//     console.log(x - y)
// }
// function division(x,y){
//     console.log(x / y)
// }

// mulitiplication(13, 3);
// modulo(13, 3);+
// subtraction(13, 3);
// division(13, 3);



//  arrow functions
const arrFunc = (name, course => {
    console.log(`My name is ${name} and i am taking $
    {course}`);
})
arrFunc("ife", "Javascript")


const getGrade = (score) => {
    if (score >= 70) {
        console.log(`With your score of ${score} , your grade is A`);
    } else if (score >= 60) {
        console.log(`With your score of ${score} , your grade is B`);
    } else if (score > 50) {
        console.log(`With your score of ${score} , your grade is C`);
    } else {
        console.log("Plese retake the exam");
    }
};
getGrade(20)
getGrade(60)
getGrade(40)


const getJs = (name, score) => {
    if (score >= 70) {
        console.log(`Your name is ${name} ,with the score of ${score} , your grade is A`);
    } else if (score >= 60) {
        console.log(`Your name is ${name} ,with the score of ${score} , your grade is B`);
    } else if (score >= 50) {
        console.log(`Your name is ${name} ,with the score of ${score} , your grade is F`);
    } else {
        console.log("Plese retake the exam");
    };
    getJs("adeife", 99)
    getJs("isaac", 60)
    getJs("john", 35)