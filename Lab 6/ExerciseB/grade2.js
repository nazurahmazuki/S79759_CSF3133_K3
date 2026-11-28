function checkMark() {
  // Validate student information
  let name = document.forms["gradeForm"]["name"].value.trim();
  // Validate student calculate grade
  let mark = document.forms["gradeForm"]["mark"].value.trim();

  // Check empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Check empty mark
  if (mark === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check numeric value
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  mark = Number(mark);

  // Check mark range
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  let grade;

  // Determine student grade
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Display result
  document.getElementById("result").textContent = name + " got grade " + grade;

  // Change result colour according to grade
  if (grade === "A" || grade === "B") {
    document.getElementById("result").style.color = "green";
  } else if (grade === "C") {
    document.getElementById("result").style.color = "orange";
  } else {
    document.getElementById("result").style.color = "red";
  }

  // Display date and time
  document.getElementById("checkedTime").textContent = "Checked on: " + Date();

  return false;
}

// Generate grade table
function showTable() {
  let grades = ["A", "B", "C", "F"];

  let ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table>";
  tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>";

  // Display all grades using a for loop
  for (let i = 0; i < grades.length; i++) {
    tableHTML +=
      "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</table>";

  document.getElementById("tableContainer").innerHTML = tableHTML;
}

// Generate a random mark between 0 and 100
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}
