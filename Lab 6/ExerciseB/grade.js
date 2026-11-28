 function checkMark() {
   let name = document.forms["gradeForm"]["name"].value;
   let mark = document.forms["gradeForm"]["mark"].value;
   // Error 4 (grade.js, Line 5):Use comparison operator (==) instead of assignment operator (=).
   if ((name == "")) {
     alert("Name must be filled out.");
     return false;
   }
   // Error 5 (grade.js, Line 9):isNan() should be isNaN().
   if (isNaN(mark)) {
     alert("Please enter a valid numeric value.");
     return false;
   }
   mark = parseInt(mark);
   // Error 6 (grade.js, Line 14): Use || instead of && to check marks outside the range of 0 to 100.
   if (mark < 0 || mark > 100) {
     alert("Mark must be between 0 and 100.");
     return false;
   }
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
   // Error 7 (grade.js, Line 28):getElementByID() should be getElementById().
   document.getElementById("result").innerHTML = name + " got grade " + grade;
   // Error 8 (grade.js, Line 30):style.colour should be style.color.
   document.getElementById("result").style.color = "green";
   // Error 9 (grade.js, Line 31):Return false instead of true to prevent the form from refreshing the page.
   return false;
 }

function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table>";
  // Error 10 (grade.js, Line 38):The loop should start from 0 instead of 1 to display all grades.
  for (let i = 0; i < grades.length; i++) {
    tableHTML +=
      "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";
  // Error 11 (grade.js, Line 42):innerHtml should be innerHTML.
  document.getElementById("tableContainer").innerHTML = tableHTML;
}