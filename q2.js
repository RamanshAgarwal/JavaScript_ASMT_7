let n = 345654;

let count = 0;

while (n > 0) {
    if (n % 10 === 5) {
        count++;
    }
    n = Math.floor(n / 10);
}

console.log(count);