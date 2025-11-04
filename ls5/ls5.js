// 1. Ստեղծել person օբյեկտ, որը ունի name, age, city հատկությունները
// ավելացնել isStudent: true հատկությունը
// ջնջել city հատկությունը
// ստուգել արդյոք person-ը ունի age հատկություն

// let person = {
//     name: "Gor",
//     age: 25,
//     city: "New York"
// };
// person.isStudent = true;
// delete person.city;

// console.log( "age" in person);   




// 2.Գրել ֆունկցիա, որը ստանում է օբյեկտ 
obj = {
	key1: "Hello",
	key2: undefined,
	key3: 123,
	key4: undefined
}
// և ջնջում այն հատկությունները, որոնց արժեքը undefined է։

function delette(ob){
  for(let key in ob){
    if(obj[key]== undefined){
      delete obj[key];
    }
}}
delette(obj);
console.log(obj);