let letter = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F"];
let minGrade = [97, 93, 90, 87, 83, 80, 77, 73, 70, 67, 63, 60, 0];

let inputGrade = document.getElementById("scoreInput");
let result = document.getElementById("result");
let convertButton = document.getElementById("convertButton");

function convertGrade() {
    let score = scoreInput.valueAsNumber;
    if (isNaN(score) || score < 0 || score > 100) {
        result.innerHTML = "Please enter a valid number between 0 and 100.";
        return;
    }
let grade = "F";
for (let i = 0; i < letter.length; i++) {
    if (score >= minGrade[i]) {
        grade = letter[i];
        break;
    }
}
result.innerHTML = `Your letter grade is: ${grade}`;
}

convertButton.addEventListener("click", convertGrade);
