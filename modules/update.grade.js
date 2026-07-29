const readGrades = require("./read.grade");
const saveGrades = require("./save.grade");

function updateGrade(id, newGrade) {
  const grades = readGrades();

  const student = grades.find((s) => s.id === id);

  if (!student) {
    console.log("Student not found.");
    return;
  }

  student.grade = newGrade;

  saveGrades(grades);

  console.log("Grade updated successfully.");
}

module.exports = updateGrade;