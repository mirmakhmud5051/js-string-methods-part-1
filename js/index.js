// length 
let userName = ("Abdulaziz")
console.log(userName.length);

let sentence = ("Hello world")
console.log(sentence.length);

let password = (Number(prompt("Parolni kiriting")));
if(
  password > 8 ) {
    console.log("bu parol 8tadan katta");
    
  }else{
    console.log("bu parol 8tadan kichik");
    
  }

  let stringText = "lenovo"
  console.log(stringText.length);
  
  let bigSentence = prompt("sonni kiriting")
  let secSentence = prompt("sonni kiriting")
  if(bigSentence.length > secSentence.length){
    console.log("bu son katta");
    
  }else{
    console.log("bu son kichik");
    
  }

  // to uppercase

let turnUppercase = "hello guys"
console.log(turnUppercase.toUpperCase());

let userUppercase = prompt("Ismingizni kiritng")
console.log(userUppercase.toUpperCase());

let changeUppercase = "frontend"
console.log(changeUppercase.toUpperCase());

let Upperkeys = "men keldim"
console.log(Upperkeys.toUpperCase());

let letters = "abcdefghijklmonpqrstuvwxyz"
console.log(letters.toUpperCase());


// to lowercase
let hi = "HELLO"
console.log(hi.toLowerCase());

let email = "MIRMAHMUDJUNAYDULLAYEV@GMAIL.COM"
console.log(email.toLowerCase());

let js = "JAVASCRIPT"
console.log(js.toLowerCase());

let userEmail = prompt("Loginni kiritng")
console.log(userEmail.toLowerCase());

let mix = ("CHeK THe EmAIl")
console.log(mix.toLowerCase());

// slice 

let jsSlice = "javascript"
console.log(jsSlice.slice(0,3));

let hiSlice = "Amazon"
console.log(hiSlice.slice(-3));

let phoneNumber = "913635051"
console.log(phoneNumber.slice(-4));

let frontendSlice = "frontend"
console.log(frontendSlice.slice(-3));

let middleSlice = "Javascript"
console.log(middleSlice.slice(2,5));

// includes
let checkJs = "i am leraning IT"
console.log(checkJs.includes("js"));

let emailIncludes = "mirmahmudjunaydullayev@gmail.com"
console.log(emailIncludes.includes("@"));

let checkBanan = "Banana"
console.log(checkBanan.includes("na"));

let checkHi = "hello world"
console.log(checkHi.includes("world"));

charAt
let checkChart = "diyor"
console.log(checkChart.charAt(0));

let charAtjs = "javascript"
console.log(charAtjs.charAt(4));

let myName = "Mirmaxmud"
console.log(myName.charAt(3));

let Symbol = "FDS'SF"
console.log(Symbol.CharAt(3));

// concat
let Ism = "Mirmaxmud"
let Familya = "junaydullayev"
console.log(Ism.concat(Familya));

let hiConcat = "Hello"
let worldConcat = "World"
console.log(hiConcat.concat(worldConcat));

let webConcat = "web"
let siteConcat = "Site"
console.log(webConcat.concat(siteConcat));

let frontConcat = "Front"
let endConcat = "end"
console.log(frontConcat.concat(endConcat));

// trim
let hiTrim = " hello "
console.log(hiTrim.trim(0, 6));

let jsTrim = "  js  "
console.log(jsTrim.trim(0,1,4,5));

