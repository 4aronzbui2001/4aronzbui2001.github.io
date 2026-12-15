let hoursInput = document.getElementById("hoursInput");
let rateInput = document.getElementById("rateInput");
let regularInput = document.getElementById("regularInput");
let overtimeInput = document.getElementById("overtimeInput");
let calcButton = document.getElementById("calcButton");
let result = document.getElementById("result");

function calculateWage() {
    let hours = hoursInput.valueAsNumber;
    let rate = rateInput.valueAsNumber;
    let regularHours = regularInput.valueAsNumber;
    let overtimeRate = overtimeInput.valueAsNumber;

    let wage = 0;

    if (hours > regularHours) {
        let overtimeHours = hours - regularHours;
        wage = regularHours * rate + overtimeHours * overtimeRate;
    } else {
        wage = hours * rate;
    }

    result.innerHTML = "Your wage for today is: $" + wage;
}

calcButton.addEventListener("click", calculateWage);