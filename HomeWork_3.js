/* დავალებაში სადაც წერია რომ ფუნქციამ უნდა დააბრუნოს მნიშვნელობა - ფუნქციის მიერ დაბრუნებული
 მნიშვნელობა/შედეგი/result უნდა დაიბეჭდოს ფუნქციის გარეთ 
*/

/* დავალებაში რომელშიც წერია რომ ფუნქციამ უნდა დაბეჭდოს result ნიშნავს რომ
 ფუნქციას არ აქვს return და ფუნქციაშივე უნდა დაიბეჭდოს შედეგი. 
*/

// 1. დაწერეთ ფუნქცია რომელსაც გადასცემ ორ რიცხვს (m,n) და დააბრუნებს რომელიც მეტია იმ რიცხვს , თუ რიცხვები ტოლია დააბრუნებს 0 -ს

function maxNumber(a, b) {
  if (a > b) {
    return a;
  } else if (b > a) {
    return b;
  } else {
    return 0;
  }
}
console.log(maxNumber(5, 5));

// 2. დაწერეთ ფუნქცია რომელსაც გადასცემთ ორ ცვლადს(რიცხვს), დააბრუნეთ რიცხვების ჯამი

function sum(c, d) {
  return c + d;
}
console.log(sum(5, 10));

// 3. დაწერეთ ფუნქცია რომელიც დააბეჭდავს თქვენ სახელს და გვარს ( ფუნქციას არ აქვს პარამეტრი)

function name() {
  console.log("Paata Seturidze");
}
name();

/* 4. დაწერეთ ფუნქცია ორი პარამეტრით : firstname და lastname დააბრუნეთ სრული სახელი და
 დაბეჭდეთ ( ფუნქცია აბრუნებს სრულ სახელს და ფუნქციის გარეთ ბეჭდავთ
*/

function fullName(firstname, lastname) {
  return firstname + " " + lastname;
}
console.log(fullName("Paata", "Seturidze"));

/* 5. Დაწერეთ ფუნქცია რომელსაც გადასცემთ ერთ რიცხვს (n) და ფუნქციამ უნდა დააბრუნოს 1 დან ამ 
 რიცხვამდე  (n-მდე) რიცხვების ნამრავლი ( ანუ თუ რიცხვი არის 3 ფუნქციამ უნდა დააბრუნოს 1*2*3 -ის 
 მნიშვნელობა, დაგჭირდებათ ახალი ცვლადის გამოცხადება ფუნქციის შიგნით რომელსაც მიანიჭებთ ნამრავლის 
 მნიშვნელობას. Პ.ს. გამოიყენეთ თქვენთვის სასურველი ციკლი) 
*/

function product(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}
console.log(product(5));

/* Შემდეგი დავალებებისთვის გამოიყენეთ :ობიექტი student - რომელსაც
 აქვს შემდეგი properties: firstName, lastName, age, scores (scores არის შემდეგი რიცხვების მასივი: 4,7,5,3,2) და .
 მეთოდი fullName რომელიც აბრუნებს სტუდენტის სრულ სახელს ( ობიექტი შეიცავს მეთოდს, ცალკე ფუნქციად არ უნდა დაწეროთ ) 
*/

let student = {
  firstName: "Paata",
  lastName: "Seturidze",
  age: 25,
  scores: [4, 7, 5, 3, 2],
  fullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

// 6. დაბეჭდეთ  სტუდენტის სრული სახელი და ასაკი (სახელი+გვარი+ასაკი  გამოიყენეთ student ობიექტის მეთოდი)

console.log(student.fullName() + " " + student.age);

// 7. Დაწერეთ ფუნქცია რომელსაც გადასცემთ სტუდენტის ქულებს ( scores) და ფუნქცია დააბრუნებს  ქულების ჯამს

function sumScores(scores) {
  let result = 0;
  for (let i = 0; i < scores.length; i++) {
    result += scores[i];
  }
  return result;
}
console.log(sumScores(student.scores));

// 8. დაბეჭდეთ სტუდენტის სახელი და ასაკი ცალცალკე(ფუნქციისა და მეთოდის გარეშე)

console.log(student.firstName);
console.log(student.age);
