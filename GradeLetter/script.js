let scoreInput = document.getElementById("scoreInput")
let result = document.getElementById("result")
let convertButton = document.getElementById("convertButton")

function convertGrade() {
    let score = scoreInput.valueAsNumber
    let grade = ""

    if (score > 100) {
        grade = "invalid"
    } else if (score >= 97) {
        grade = "A+"
    } else if (score >= 93) {
        grade = "A"
    } else if (score >= 90) {
        grade = "A-"
    } else if (score >= 87) {
        grade = "B+"
    } else if (score >= 83) {
        grade = "B"
    } else if (score >= 80) {
        grade = "B-"
    } else if (score >= 77) {
        grade = "C+"
    } else if (score >= 73) {
        grade = "C"
    } else if (score >= 70) {
        grade = "C-"
    } else if (score >= 67) {
        grade = "D+"
    } else if (score >= 63) {
        grade = "D"
    } else if (score >= 60) {
        grade = "D-"
    } else if (score >= 0) {
        grade = "F"
    } else {
        grade = "invalid"
    }

    if (grade === "invalid") {
        result.innerHTML = "Please enter a number between 0 and 100."
    } else {
        result.innerHTML = "Your letter grade is: " + grade
    }
}

convertButton.addEventListener("click", convertGrade)
