// helper function
function isPrime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

// generate numbers 1-100
const numbers = Array.from({ length: 100 }, (_, i) => i + 1);
const result = [];

// applied rules for print
for (let i = numbers.length - 1; i >= 0; i--) {
    const num = numbers[i];

    if (isPrime(num)) {
        continue;
    } 
    else if (num % 3 === 0 && num % 5 === 0) {
        result.push("FooBar");
    } else if (num % 3 === 0) {
        result.push("Foo");
    } else if (num % 5 === 0) {
        result.push("Bar");
    } else {
        result.push(num);
    }
}

console.log(result.join(", "));