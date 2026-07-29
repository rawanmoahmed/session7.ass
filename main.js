
const addGrade = require("./modules/add.grade");
const deleteGrade = require("./modules/delete.grade");
const updateGrade = require("./modules/update.grade");
const readGrades = require("./modules/read.grade");

addGrade(1, "Ahmed", "Math", 95);
addGrade(2, "Sara", "Science", 88);

console.log(readGrades());

updateGrade(2, 99);

console.log(readGrades());

deleteGrade(1);

console.log(readGrades());