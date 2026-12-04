// 1.   გამოაცხადეთ ორი ცვლადი , მიანიჭეთ მნიშვნელობები 87 და 65, დაბეჭდეთ ორი რიცხვის ჯამი
// 2.   გამოაცხადეთ ობიექტი student, ფროფერთებით: firstName, lastName, age, email, marks[8,6,4,12], დაბეჭდეთ student ის სახელი
// 3.   დაბეჭდეთ student ის მესამე ქულა (4)
// 4.   გამოაცხადეთ ცვლადი a, b და c. სადაც a = 23, b=a-ნახევარი, c= a-ს და b-ს ჯამი. დაბეჭდეთ c.
// 5.   გამოაცხადეთ მასივი phones ელემენტებით : Iphone, Samsung, Pixel, Huawei, Xiaomi და დაბეჭდეთ.
// 6.   დაბეჭდეთ phones მასივის პირველი და ბოლო ელემენტი ( ცალ-ცალკე console.log ეგში)

// 1.   გამოაცხადეთ ორი ცვლადი , მიანიჭეთ მნიშვნელობები 87 და 65, დაბეჭდეთ ორი რიცხვის ჯამი
{
  let a = 87;
  let b = 65;
  console.log(a + b);
}

// 2.   გამოაცხადეთ ობიექტი student, ფროფერთებით: firstName, lastName, age, email, marks[8,6,4,12], დაბეჭდეთ student ის სახელი
{
  // 3-ე დავალებაში განმეორებით აკრეფა რომ ავიცილოთ ცვლადის გამოცხადებისას გამოყენებულია  "var"
  var student = {
    firstName: "Paata",
    lastName: "Seturidze",
    age: "41",
    email: "paataseturidze@gmail.com",
    marks: [8, 6, 4, 12],
  };
  console.log(student.firstName);
}

// 3.   დაბეჭდეთ student ის მესამე ქულა (4)
{
  console.log(student.marks[2]);
}

// 4.   გამოაცხადეთ ცვლადი a, b და c. სადაც a = 23, b=a-ნახევარი, c= a-ს და b-ს ჯამი. დაბეჭდეთ c.
{
  let a = 23;
  let b = a / 2;
  let c = a + b;
  console.log(c);
}
// 5.   გამოაცხადეთ მასივი phones ელემენტებით : Iphone, Samsung, Pixel, Huawei, Xiaomi და დაბეჭდეთ.
{
  // 6-ე დავალებაში განმეორებით აკრეფა რომ ავიცილოთ ცვლადის გამოცხადებისას გამოყენებულია  "var"

  var phones = ["Iphone", "Samsung", "Pixel", "Huawei", "Xiaomi"];
  console.log(phones);
}
// 6.   დაბეჭდეთ phones მასივის პირველი და ბოლო ელემენტი ( ცალ-ცალკე console.log ეგში)
{
  console.log(phones[0]);
  console.log(phones[4]);
}
