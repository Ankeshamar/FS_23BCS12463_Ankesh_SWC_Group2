// const students = [
//   { name: "Riya", score: 92 },
//   { name: "Aman", score: 78 },
//   { name: "Sneha", score: 88 },
//   { name: "Karan", score: 65 },
//   { name: "Priya", score: 95 }
// ];
// const average = students.filter(student => student.score > 80);
// const averageScore = average.reduce((acc, average) => acc + average.score, 0) / average.length;
// const arr=average.map(average => average.name);
// console.log(arr);
// console.log(averageScore.toFixed(2));

// const items = [
//   { name: "Smartphone", price: 32000 },
//   { name: "Charger", price: 1200 },
//   { name: "Headphones", price: 4500 },
//   { name: "Power Bank", price: 1800 }
// ];
// const arr=items.filter(item => item.price > 1500);
// const totalAfterDiscount = arr.reduce((acc, item) => acc + item.price * 0.8, 0);
// console.log(Math.floor(totalAfterDiscount));

// const products = [
//   { brand: "Samsung", model: "S23", price: 72000, quantity: 5 },
//   { brand: "Apple", model: "iPhone 14", price: 89000, quantity: 2 },
//   { brand: "OnePlus", model: "Nord 3", price: 32000, quantity: 8 }
// ]; 

// const totalValue = products.reduce((acc, product) => acc + product.price * product.quantity, 0);
// const arr=products.map(product => product.brand+" "+product.model);
// console.log(arr);
// console.log(totalValue);

// const tasks = [
//   { title: "Database Migration", priority: "high", completed: true },
//   { title: "UI Redesign", priority: "medium", completed: true },
//   { title: "API Testing", priority: "high", completed: false },
//   { title: "Security Audit", priority: "high", completed: true }
// ];
// const arr=tasks.filter(task => task.priority === "high" && task.completed).map(task => task.title).filter(title => title.length > ;


const players = [
  { name: "Rohit", score: 168 },
  { name: "Virat", score: 142 },
  { name: "Shubman", score: 185 },
  { name: "Ishan", score: 134 }
];
const arr=players.filter(player => player.score > 150);
console.log(
    arr.map(player => `${player.name}: (${player.score})`)
);