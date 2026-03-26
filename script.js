//ex1
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
//ex2
function countChars(str) {
  return str.length;
}

console.log(countChars("Hello World")); 
// ex3
function capitalizeWords(sentence) {
  return sentence
    .toLowerCase() // Ensure the rest of the word is lowercase
    .split(" ")    // Split into an array of words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize first letter
    .join(" ");    // Join back into a single string
}

console.log(capitalizeWords("the quick brown fox")); // "The Quick Brown Fox"
// ex4
function findMinMax(arr) {
  if (arr.length === 0) return { max: null, min: null };

  let max = arr[0];
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
    if (arr[i] < min) min = arr[i];
  }

  return { max, min };
}
// ex 05:

function Somme(tab){
    let s=0;
    for(let i=0; i< tab.length; i++){
        s= s+ tab[i];

    }
    return s;
}
console.log(Somme([1, 7, 90, 5]))


// ex 06:

function filter(tab){
    let aux=[];
    for (let i = 0; i < tab.length; i++) {
        if (tab[i]> 10){
            aux.push(tab[i]);
        }

    }
    return aux;
}

function newfilter(arr){
    let t=arr.filter((el)=>el>=10);
    return t
}

console.log(newfilter([1, 7, 90, 5, 20,14, 74]))

// ex 07:

function factorial(f){
    let x=1;
    for(let i=1; i<=f; i++){
        x = x* i;
    }
    return x;
}

console.log(factorial(4))


// // ex 08:

function Premier(n){
    if (n<=1) 
        return false;
    for (let i= 2; i< n;i++){
        if (n%i ==0){
            return false;
        }
    }
    return true;
}

console.log(Premier(23))
console.log(Premier(9))

//  ex09:

function fibonacci(n) {
    var fib = [0, 1];
    for (var i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib;
}
console.log(fibonacci(6))