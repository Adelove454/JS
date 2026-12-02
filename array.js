// higher order array methods
const products = [
    { name: "Rice", price: 455500, inStock: true },
    { name: "Beans", price: 30000, inStock: false },
    { name: "Yam", price: 20000, inStock: true },
    { name: "Plantain", price: 15000, inStock: true },
];

// forEach method do something for each item in the array
products.forEach((product) => {
    console.log(product.name);
});

// You also get the position(index)
products.forEach((product, index) => {
    console.log(`${index + 1}. ${product.name}`);
});
products.forEach(p => {
    console.log(p.inStock === true);
})

// Array of numders
let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
arrOfNums.forEach(num => {
    console.log(num * 2);
});
// return only items that are true using filter method
const inStockProducts = products.filter((product) => product.inStock);
console.log(inStockProducts);

const cheap = products.filter(product => product.price < 10000);
const available = products.filter(product => product.inStock);
const result = products.filter(product => product.name.toLowerCase().includes(p.name.toLowerCase()));
console.log(cheap);
console.log(available);
console.log(result);

console.log ("This a new change")