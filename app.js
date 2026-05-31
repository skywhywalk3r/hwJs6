let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

for (let i = 2; i <= 20; i++) {
    if (i % 2 !== 0) {
        continue;
    } 
    console.log(i);
}

const number = 7;

for (let i = 1; i <= 10; i++) {
    console.log(`${number} * ${i} = ${number * i}`);
}

const n = 14;

for (let i = 1; ; i++) {
    if (i >= n) {
        break;
    }
    console.log(i);
}

let counter = 1;

while (counter <= 20) {
    if (counter % 3 ===0) {
        counter++;
        continue;
    }
    console.log(counter);
    counter++;
}