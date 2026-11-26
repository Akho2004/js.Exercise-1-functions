// TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(num1, num2, num3){
    return num1 * num2 * num3;
}
console.log(multiply(5, 3, 4));

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a number of minutes as an argument and returns the amount in seconds. ***Do not use a console.log() inside of the functions***
const convertToseconds = function(minutes) {
return minutes * 60;
};
console.log(convertToseconds(5));

// TODO:Create a function called fahrenheitToCelsius that takes the temperature as an parameter and returns the equivalent temperature in Celsius. ***Do not use a console.log() inside of the function***

function fahrenheitToCelsius(temperature)
 {
   return (temperature - 32) * 5 /9;
}
console.log(fahrenheitToCelsius(100));

// TODO: Create a function that takes a string as a parameter and returns the reverse of the string. ***Do not use a console.log() inside of the function ***

function reverseString(text) {
    return text.split("").reverse().join("");
}
console.log(reverseString("olleh"));

// TODO: Create a function that takes in a string and returns the number of Vowels in the sentence. E.g. countVowels(‘Javascript’) //output =3 ***Do not use a console.log() inside of the function***

function countVowels(sentence) {
    let count = 0;

    for (let letter of sentence.toLowerCase()) {
        if ("aeiou".includes(letter)) {
            count++;
        }
    }

    return count;
}
console.log(countVowels ("javascript"));

//TODO: Create a “isPrime” function that takes a number as a parameter and returns true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers
 
function isPrime(number) {
    if (number <= 1) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}
console.log(isPrime(7));
console.log(isPrime(10));
console.log(isPrime(13));
console.log(isPrime(1));