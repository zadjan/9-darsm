
// 1-masala 
// const number = [1, 2, 3, 4]
// number.push(5),
// console.log(number);


// 2-masala 
// function removeLast(arr){
//     arr.pop()
// }
// const sonlar = [1, 2, 3, 4]
// removeLast(sonlar);
// console.log(sonlar);


// 3- masala 
// function addToStart(arr, value){
//     arr.unshift(value);
// }
// const sonlar = [ 2, 3, 4]
// addToStart(sonlar, 1)
// console.log(sonlar);


// // 4-masala 
// function removeFirst(arr){
//     arr.shift();
// }
// const sonlar = [1, 2, 3, 4]
// removeFirst(sonlar)
// console.log(sonlar);


// 5-masala 
// function cleanString(str){
//     return str.trim();
// }
// let text = "   sonlar qani";
// text = cleanString(text);
// console.log(text); 


// 6-masala 
// function shout(str){
//    return str.toUpperCase()
// }
//  let text = "salom";
// text = shout(text);
// console.log(text);


// 7-masala 
// function hasValue(arr, value){
//     return arr.includes(value);
// }
// const matn = [1, 2, 3, 4]
// const bormi = hasValue(matn, 3)
// console.log(bormi);

// 8-masala 
// let matin = prompt("matin kiriting")
// function startsWithA(str){
//      return str.toLowerCase().startsWith("a");
// }
// console.log(startsWithA(matin));


// 9-masala 
// function containsApple(arr){
//     return arr.includes("olma")
// }
// const mevalar = ["olma", "banan", "nok"]
// console.log(containsApple(mevalar));


// 10-masala 
// function getKeys(obj) {
//   return Object.keys(obj);
// }
// const user = {
//   name: "Ozodbek",
//   age: 19,
//   study: "university"
// };
// const result = getKeys(user);
// console.log(result);


// 11-masala 
// function getValues(obj) {
//   return Object.values(obj);
// }
// const user = {
//   name: "Ozodbek",
//   age: 19,
//   study: "university"
// };
// const result = getValues(user);
// console.log(result);


// 12-masala 
// function removeSpaces(str) {
//   return str.replaceAll(" ", "");
// }
// const text = "bu yerda juda ko‘p bo‘sh joy bor";
// const result = removeSpaces(text);
// console.log(result); 


// 13-masala 
// function reverseArray(arr) {
//   return arr.reverse();
// }
// const sonlar = [1, 2, 3, 4, 5];
// const teskari = reverseArray(sonlar);
// console.log(teskari); 


// // 14-masala
// function objectToEntries(obj) {
//   return Object.entries(obj);
// }
// const odam = { ism: "Ozodbek", yosh: 19, kasb: "talaba" };
// const juftliklar = objectToEntries(odam);
// console.log(juftliklar);


// 15-masala
// function hasAdmin(obj) {
//   return obj.hasOwnProperty("admin");
// }
// const foydalanuvchi = { name: "Ozodbek", age: 19, admin: true };
// console.log(hasAdmin(foydalanuvchi)); 


// // 16-masala 
// function lastThree(str) {
//   return str.slice(-3);
// }
// const matn = "nima gapp";
// console.log(lastThree(matn)); 


// 17-masala 
// function increaseAge(obj) {
//   const entries = Object.entries(obj); 
//   const updatedEntries = entries.map(([key, value]) => {
//     if (key === "age") {
//       return [key, value + 1]; 
//     }
//     return [key, value]; 
//   });
//   return Object.fromEntries(updatedEntries);
// }


// 18-masala 
// function addComma(str) {
//   return str.replaceAll(" ", ", ");
// }
// const matn = "bu yer juda chiroyli";
// const natija = addComma(matn);
// console.log(natija); 


// 19-masala 
// function lastBananaIndex(arr) {
//   return arr.lastIndexOf("banana");
// }
// const mevalar = ["apple", "banana", "cherry", "banana", "kiwi"];
// const index = lastBananaIndex(mevalar);
// console.log(index);


// 20-masala 

// function sliceMiddle(arr) {
//   return arr.slice(2, 6); 
// }
// const mevalar = ["olma", "banan", "nok", "uzum", "shaftoli", "anor", "gilos"];
// const natija = sliceMiddle(mevalar);
// console.log(natija);


// 21-masala 

// function shortenJS(str) {
//   return str.replaceAll("javascript", "JS");
// }
// const matn = "Men javascript o‘rganmoqdaman. javascript juda qiziq.";
// const natija = shortenJS(matn);
// console.log(natija);

