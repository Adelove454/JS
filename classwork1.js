// A1
const name = " Adediran Adeife ";
console.log(name.trim());

// A2
const word = "javascript";
console.log(word.toUpperCase());
console.log(word.length); 

// A3
const city = "Lagos";
console.log(city.charAt(0));
console.log(city.at(-1)); 

// A4
console.log("Welcome to TechCrush".includes("Tech")); 

// A5
const file = "resume.pdf";
console.log(file.endsWith(".pdf"));
console.log(file.startsWith("cv")); 

// A6
const phrase = "I love coding";
console.log(phrase.indexOf("love"));

//  A7
console.log("Ha".repeat(3));

// A8
const text = "JavaScript";
console.log(text.slice(4)); 
console.log(text.substring(0, 4)); 

// A9
const email = " Esther.Ogbu@Gmail.COM ";
console.log(email.trim().toLowerCase());

// A10
const fullName = "Adediran Adeife Temiloluwa";
const parts = fullName.split(" ");
const username = parts[0].toLowerCase() + "_" + parts.at(-1).toLowerCase();
console.log(username); 

// A11
const name2 = "Tunde Bakare";
const names = name2.split(" ");
console.log(names[0].charAt(0) + names[1].charAt(0)); 

// A12
const msg = "I am a fronted developer";
console.log(msg.replace("fronted", "frontend"));

// A13
const phone = "0803-123-4567";
console.log(phone.replaceAll("-", ""));

// A15
const sentence = "Backend development is fun";
console.log(sentence.split(" ").length);

// A16
console.log("hello".split("").reverse().join("")); 

// A17
const lower = "nigeria";
console.log(lower.charAt(0).toUpperCase() + lower.slice(1)); 

// A18
const bio = "I am a software engineer who loves building products";
console.log(bio.slice(0, 20) + "...");

// A19
// ?

// A20