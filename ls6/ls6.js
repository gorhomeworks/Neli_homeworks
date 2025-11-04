// 1.Ստեղծել զանգված
// ավելացնել տարր վերջից
// ավելցանել երկու տարր սկզբից
// ջնջել վերջին տարրը
// ջնջել առաջին տարրը

// const arr = [1, 2, 3];

// arr.push(4);  
// arr.unshift(0, -1);
// arr.pop();
// arr.shift();

// console.log(arr); 
//2.
// Տրված է const numbers = [3, 7, 10, 15, 20, 25]; զանգվածը։ 
// Գտնել առաջին 10-ից մեծ թիվը, որը հանդիպում է զանգվածի մեջ։
// Գտնել առաջին տարրը, որը բաժանվում է 5-ի

// const numbers = [3, 7, 10, 15, 20, 25];
// let first = numbers.find(num=> num > 10);
// let first2 = numbers.find(num=> num % 5 ===0);

// console.log(first,first2);

//3
// Տրված է const numbers = [5, 12, 8, 130, 44]; զանգվածը
// Ֆիլտրել 10-ից մեծ թվերը
// Ֆիլտրել զույգ թվերը

// const numbers = [5, 12, 8, 130, 44];
// let filtered = numbers.filter(num=> num > 10);
// let filtered2 = numbers.filter(num=> num % 2 ===0);

//4
// Տրված է const words = ["spray", "limit", "elite", "exuberant", "destruction", "present"]; զանգվածը
// Ֆիլտրել այն բառերը, որոնց երկարությունը 6-ից մեծ է

// const words = ["spray", "limit", "elite", "exuberant", "destruction", "present"];
// let longWords = words.filter(word => word.length > 6);

// console.log(longWords); 

//5
// Տրված է const numbers = [1, 2, 3, 4, 5]; զանգվածը
// Զանգվածի բոլոր տարրերը մեծացնել երկու անգամ (map)
// Զանգվածի բոլոր տարրերին գումարել 10 (map)

// numbers = [1, 2, 3, 4, 5];
// numbers=numbers.map(num=> num * 2);
// numbers=numbers.map(num=> num + 10);
//6
// Տրված է 

const people = [
{ name: "Anna", age: 17 },
{ name: "Karen", age: 22 },
{ name: "Aram", age: 15 },
{ name: "Mery", age: 19 }
];
// // զանգվածը


// Գտնել առաջին մարդուն, ում տարիքը մեծ է 18-ից
// Ֆիլտրել միայն չափահասներին
// Ստեղծել նոր զանգված, որը պարունակում է միայն անունները (map)

first= people.find(person => person.age > 18);
mec=people.filter(person => person.age >= 18);
names=people.map(person => person.name);
