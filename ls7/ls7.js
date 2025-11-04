// 1. ջնջել զանգվածի 3-րդ տարրը
//  let arr1 = [1, 2, 3, 4, 5];
//  arr1.splice(2, 1);
//  console.log(arr1);

// 2. ջնջել զանգվածի առաջին երեք տարրը և փոխարինել այլ տարրերով
// let arr2 = [1, 2, 3, 4, 5];
// arr2.splice(0, 3, 'a', 'b', 'c');
// console.log(arr2);


// 3. գրել ֆունկցիա որը ստանում է երկու զանգված և վերադարձնում դրանց միավորումը շրջված տարբերակով

// function mergeAndReverse(arr1, arr2) {
//    return arr1.concat(arr2).reverse();
// }
// console.log(mergeAndReverse([1, 2, 3], [4, 5, 6]));
// 4. տրված է "яблоко,банан,киви,груша", այն դարձնել զանգված

// let str = "яблоко,банан,киви,груша";
// let arr = str.split(",");
// console.log(arr);

// 5. տրված է ["Я", "учу", "JS"] վերափոխել string-ի

// let arr5 = ["Я", "учу", "JS"];
// let str5 = arr5.join(" ");
// console.log(str5);

// 6. տրված է let arr = ["html", "css", "js"]; ստուգել 'js' կա այս զանգվածի մեջ թե ոչ
// let arr = ["html", "css", "js"];
// console.log(arr.includes("js"));

// 7. գրել ֆունկցիա որը ստանում է string-ների զանգված և որևէ string, ստուգել այդ string-ը կա զանգվածի մեջ թե ոչ

//  function containsString(arr, str) {
//     return arr.includes(str);}
// console.log(containsString(["apple", "banana", "cherry"], "banana")); 


// 8. տրված է [10, 20, 30, 40, 50 ջնջել 1-3 տարրերը

//  let arr = [10, 20, 30, 40, 50];
//  arr.splice(0, 3);
//  console.log(arr);

// 9. տրված է ["red", "green", "blue", "yellow"], ջնջել 'blue' և դրա փոխարեն տեղադրել 'purple'

//  let colors = ["red", "green", "blue", "yellow"];
//  let index = colors.indexOf("blue");
//  colors.splice(index, 1, "purple");
//  console.log(colors);

// 10 տրված է "Привет как дела" տողը, գրել կոդ որը շրջում է տողը, արդյունքում կունենանք "дела как Привет"

//  let str = "Привет как дела";
//     let reverse = str.split(" ").reverse().join(" ");
//     console.log(reverse);

// 11 տրված է ["cat", "dog", "hamster", "parrot"], գտնել այն բառը որի մեջ կա 'r' տառը

//  let animals = ["cat", "dog", "hamster", "parrot"];
//  let bar =animals.find(animal=> animal.includes('r'));
//  console.log(bar);
