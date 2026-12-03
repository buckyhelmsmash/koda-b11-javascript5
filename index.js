const numbers = [12, 5, 8, 21, 3, 17];

let max = numbers[0];
let min = numbers[0];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
  if (numbers[i] < min) {
    min = numbers[i];
  }
  sum += numbers[i];
}

const avg = sum / numbers.length;

// console.log("Max:", max);
// console.log("Min:", min);
// console.log("Average:", avg);
