// display the First and last numbers
const myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50];
console.log("first numbers:", myNumbers[0])
console.log("last numbers:" , myNumbers[myNumbers.length -1])

// add 55
myNumbers.push(55);
console.log(myNumbers)

// Remove the first numbers
myNumbers.shift();
console.log(myNumbers)

// add 5 to the beginning
myNumbers.unshift(5);
console.log(myNumbers)

//  Use forEach() to print every number multiplied by 3
const myMutiplication = myNumbers.forEach(num => ( console.log(num * 3)));
console.log(myMutiplication)

// Use map() to multiply every numbers by 2
const myMuti = myNumbers.map(num => num * 2);
console.log(myMuti)


// use filter() to create an array containing only numbers greater than 25
const filterNum = myNumbers.filter(p => p > 25);
console.log(filterNum)

// use find() to find the first number greater than 30
const findNum = myNumbers.find(p => p > 30);
console.log(findNum)

// use findIndex() to find the index of the first number greater than 30
const findIndexNum = myNumbers.findIndex(p => p > 30);
console.log(findIndexNum)

// Display the final original array and its length
console.log("Final arrayl:" , myNumbers)
console.log("Array length:" , myNumbers.length)