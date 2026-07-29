const fs = require("fs");

function readGrades() {
  const data = fs.readFileSync("./data/grades.json", "utf8");

  if (data === "") return [];

  return JSON.parse(data);
}

module.exports = readGrades;