// ძირითადი სამუშაო ფაილი ონლაინ ჩართვებისას

let arr = [2, 7, 9, 12, 34, 6, 2, 6];

let total = 0;
for (let index = 0; index < arr.length; index++) {
  total = total + arr[index];
}
let av = total / arr.length;
console.log(av);

total = 0;
for (let i = 3; i <= 7; i++) {
  total = total + i;
}
console.log(total);
