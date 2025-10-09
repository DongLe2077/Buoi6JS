let users = [
  { name: "An", age: 25 },
  { name: "Bình", age: 30 },
  { name: "Cường", age: 28 },
];
let ten = users.find((user) => user.name === "Bình");
let tuoi = users.findIndex((user) => user.age == 28);
console.log("Đối tượng = ", ten, tuoi);
