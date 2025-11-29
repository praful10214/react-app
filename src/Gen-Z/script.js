const students = [
    { name: "Alice", age: 8, birthYear: 2017 },
    { name: "Bob", age: 12, birthYear: 2013 },
    { name: "Charlie", age: 15, birthYear: 2010 },
    { name: "Diana", age: 9, birthYear: 2016 },
    { name: "Eve", age: 20, birthYear: 2005 }
];

// Names only
document.getElementById("namesList").innerHTML = students.map(s => `<li>${s.name}</li>`).join("");

// Filter age < 10
document.getElementById("underTenList").innerHTML = students
    .filter(s => s.age < 10)
    .map(s => `<li>${s.name} (${s.age})</li>`).join("");

// Average age
document.getElementById("averageAge").textContent = (
    students.reduce((sum, s) => sum + s.age, 0) / students.length
).toFixed(1);

// Check if all are GenZ (1997-2012)
const allGenZ = students.every(s => s.birthYear >= 1997 && s.birthYear <= 2012);
document.getElementById("allGenZ").textContent = allGenZ ? "Yes" : "No";

// List GenZ students
document.getElementById("genZList").innerHTML = students
    .filter(s => s.birthYear >= 1997 && s.birthYear <= 2012)
    .map(s => `<li>${s.name} (${s.birthYear})</li>`).join("");