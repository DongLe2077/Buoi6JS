let students = [
  { name: "An", score: 8 },
  { name: "Bình", score: 7 },
];
students.push(
  { name: "Cường", score: 9 },
  { name: "Dũng", score: 6 },
  { name: "Long", score: 5 },
  { name: "Huy", score: 7 },
  { name: "Tuấn", score: 8 }
);
students.pop();
students.sort((a, b) => b.score - a.score);
for (students of students) {
  console.log(students.name + " - " + students.score);
}
