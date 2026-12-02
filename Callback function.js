// A function that takes a function = higher-order
function calculate(a, b, operation) {
    return operation(a,b);
}

calculate(5, 3, (x, y) => x + y); // 8
calculate(5, 3, (x, y) => x * y); // 15
calculate(5, 3, (x, y) => x - y); // 2


function appendName(name, append){
    return append(name);
}
console.log(appendName)("Adeife", () => "NIITIKD" + "Esther" )
console.log(appendName)("Adeife", () => "NIITikj" + "titi" )
console.log(appendName)("Adeife", () => "NIITAjah" + "joy" )

function calculate(a, b, c, operation) {
    return operation(a, b, c);
}
console.log(calculate(5, 3, 7, (x, y, z) => x + y - z));
console.log(calculate(5, 3, 7, (x, y, z) => x + y * z));
console.log(calculate(5, 3, 7, (x, y, z) => x + y / z));

