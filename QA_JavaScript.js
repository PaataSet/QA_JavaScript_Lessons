// ძირითადი სამუშაო ფაილი ონლაინ ჩართვებისას

let students = [
  {
    name: "paata",
    lastname: "seturidze",
    mark: [65, 84, 35, 72],
  },
  {
    name: "ana",
    lastname: "anidze",
    mark: [45, 85, 42, 98],
  },
  {
    name: "giorgi",
    lastname: "giorgaZe",
    mark: [3, 5],
  },
];

for (const element of students) {
  let total = 0;
  for (const qula of element.mark) {
    total = total + qula;
  }
  console.log(element.name, element.lastname, total);
}
