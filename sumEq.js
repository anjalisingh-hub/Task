let num = [5, 7, 9,2, 4];
let n = num.length;

for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
        if (num[j] > num[j + 1]) {
            let temp = num[j];
            num[j] = num[j + 1];
            num[j + 1] = temp;
        }
    }
}

console.log("Bubble Sort:", num);
