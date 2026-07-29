const readGrades = require("./read.grade");
const saveGrades = require("./save.grade");

function addGrade(id, name, subject, grade) {
  const grades = readGrades();

  grades.push({
    id,
    name,
    subject,
    grade,
  });

  saveGrades(grades);

  console.log("Grade added successfully.");
}

module.exports = addGrade;