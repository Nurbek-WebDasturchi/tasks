const students = [
  { id: 1, name: "Ali", age: 20, score: 85 },
  { id: 2, name: "Vali", age: 19, score: 65 },
  { id: 3, name: "Sardor", age: 21, score: 92 },
  { id: 4, name: "Aziza", age: 20, score: 45 },
  { id: 5, name: "Madina", age: 18, score: 78 },
];
function getProperty(massiv) {
  massiv.forEach((person) => {
    object.push(person.property);
    scores.push(person.score);
  });
}
// 1. Barcha studentlarning ismlarini chiqarish.
let names = [];
// 2. Balli 70 dan yuqori studentlarni topish.
let scores = [];
// sikl
students.forEach((person) => {
  names.push(person.name);
  if (person.score > 70) {
    scores.push(person.score);
  }
});
// results
console.log(names);
console.log(scores);

// 3.Barcha studentlarning o‘rtacha ballini hisoblash.
let total = scores.reduce((total, current) => total + current, 0);
console.log(total);

// 4.Eng yuqori ball olgan studentni aniqlash.
let maximal = scores.reduce((prev, current) => {
  if (current > prev) {
    console.log("looped");
    return current;
  } else {
    return prev;
  }
});
console.log(maximal);
students.forEach((person) => {
  if (person.score === maximal) {
    console.log("eng geniy student:", person.name);
  }
});
// 5.Studentlarni ball bo‘yicha kamayish tartibida saralash.
let generated = [];
students.sort((prev, current) => current.score - prev.score);
console.log("massive is sorted:");
console.log(students);
