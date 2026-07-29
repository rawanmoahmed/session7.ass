const readGrades = require("./read.grade");
const saveGrades = require("./save.grade");

function deleteGrade(id) {
  const grades = readGrades();

  const newGrades = grades.filter((student) => student.id !== id);

  saveGrades(newGrades);

  console.log("Grade deleted successfully.");
}

module.exports = deleteGrade;