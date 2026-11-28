// Error 1 (grade.html, Line 18): Script referenced "grades.js" instead of "grade.js".
// Error 2 (grade.html, Line 10): onsubmit="checkMark()" did not return false, causing form reload that cleared the result.
// Error 3 (grade.html, Line 16): onclick="showtable()" had wrong casing; function is named showTable().
// Error 4 (grade.js, Line 2): Missing '=' assignment operator in `let name document.forms...`.
// Error 5 (grade.js, Line 3): Missing '=' assignment operator and mismatched ')' bracket in `let mark document.forms["gradeForm"]["mark").value;`.
// Error 6 (grade.js, Line 4): Used assignment `=` instead of comparison `===` in `if (name = "")`.
// Error 7 (grade.js, Line 7): `isNan` was misspelled; standard function is `isNaN()`.
// Error 8 (grade.js, Line 14): `mark < 0 && mark > 100` is always false; must be `mark < 0 || mark > 100`.
// Error 9 (grade.js, Line 16): Missing '=' assignment operator in `mark parseInt(mark);`.
// Error 10 (grade.js, Line 23 & 24): Missing ')' in `else if (mark >= 50` and missing ';' after `grade = "C"`.
// Error 11 (grade.js, Line 26): Missing '=' operator in `grade "F";`.
// Error 12 (grade.js, Line 28 & 30): `getElementByID` and `.colour` were misspelled; should be `getElementById` and `.style.color`.
// Error 13 (grade.js, Line 38): Loop started at `let i = 1` instead of `let i = 0`, skipping Grade "A".
// Error 14 (grade.js, Line 43): `.innerHtml` was misspelled; should be `.innerHTML`.

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let markInput = document.forms["gradeForm"]["mark"].value.trim();

  // Validate empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extension: Validate empty mark field
  if (markInput === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Validate numeric mark
  if (isNaN(markInput)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  let mark = parseInt(markInput, 10);

  // Validate mark range (0 to 100)
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Extension: Color code result by grade (A/B = green, C = orange, F = red)
  let resultColor;
  if (grade === "A" || grade === "B") {
    resultColor = "green";
  } else if (grade === "C") {
    resultColor = "orange";
  } else {
    resultColor = "red";
  }

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = `${name} got grade ${grade}`;
  resultEl.style.color = resultColor;

  // Extension: Display date and time when checked
  const checkedEl = document.getElementById("checkedTime");
  checkedEl.innerHTML = `Checked on: ${new Date().toString()}`;
  checkedEl.style.color = resultColor;

  return false;
}

// Extension: Generates a random whole number from 0 to 100 into the mark input
function setRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Displays all four grade bands (A, B, C, F) in a table
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table class='grade-table'><tr><th>Grade</th><th>Mark range</th></tr>";

  for (let i = 0; i < grades.length; i++) {
    tableHTML += `<tr><td>${grades[i]}</td><td>${ranges[i]}</td></tr>`;
  }

  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}