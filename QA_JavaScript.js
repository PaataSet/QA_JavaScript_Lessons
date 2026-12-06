// 1. Დაბეჭდეთ რიცხვები 2 დან 8 მდე
// 2. 5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)
// 3. დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი
// 4. Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, lastName, age და დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)
// 5. დაბეჭდეთ ბონუსი: თუ
// ხელფასი არის 1000 - ბონუსი ხელფასის 20%
// ხელფასი არის 1000 დან 2000მდე  - ბონუსი ხელფასის 10%
// ხელფასი არის 2000 დან 5000მდე  - ბონუსი ხელფასის 5%
// თუ ხელფასი 5000 მეტია - ბონუსი არის 0
// 6. დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"]; დაბეჭდეთ მასივის თითოეული წევრი.
// 7. დაამატეთ fruits მასივის თავში Grapes და ბოლოში  Pineapples დაბეჭდეთ fruits
// 8.დაბეჭდეთ 1 დან 34 მდე რიცხვების ჯამი

// 1. Დაბეჭდეთ რიცხვები 2 დან 8 მდე
{
  let a;
  for (a = 2; a < 8; a++) {
    console.log(a);
  }
}

// 2. 5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)
{
  let b;
  for (b = 5; b <= 35; b += 4) {
    console.log(b);
  }
}

// 3. დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი
{
  let c = 1;
  for (let d = 3; d < 8; d++) {
    c *= d;
  }

  console.log(c);
}

// 4. Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, lastName, age და დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)
{
  let obj = { firstName: "Paata", lastName: "Seturidze", age: 41 };
  console.log(obj.firstName.concat(" ", obj.lastName));
}

// 5. დაბეჭდეთ ბონუსი: თუ
// ხელფასი არის 1000 - ბონუსი ხელფასის 20%
// ხელფასი არის 1000 დან 2000მდე  - ბონუსი ხელფასის 10%
// ხელფასი არის 2000 დან 5000მდე  - ბონუსი ხელფასის 5%
// თუ ხელფასი 5000 მეტია - ბონუსი არის 0
{
  let salary = 1000;
  if (salary === 1000) {
    console.log(salary * 0.2);
  } else if (salary > 1000 && salary < 2000) {
    console.log(salary * 0.1);
  } else if (salary >= 2000 && salary < 5000) {
    console.log(salary * 0.05);
  } else if (salary >= 5000) {
    console.log(salary * 0);
  }
}

// 6. დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"]; დაბეჭდეთ მასივის თითოეული წევრი.
{
  let fruits = ["Apple", "Banana", "Orange"];
  for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
  }
}

// 7. დაამატეთ fruits მასივის თავში Grapes და ბოლოში  Pineapples დაბეჭდეთ fruits
{
  let fruits = ["Apple", "Banana", "Orange"];
  fruits.unshift("Grapes");
  fruits.push("Pineapples");
  console.log(fruits);
}

// 8.დაბეჭდეთ 1 დან 34 მდე რიცხვების ჯამი
{
  let e = 0;
  for (let f = 1; f < 34; f++) {
    e += f;
  }
  console.log(e);
}
