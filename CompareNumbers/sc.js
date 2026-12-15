let num1Input = document.getElementById("num1");
let num2Input = document.getElementById("num2");
let num3Input = document.getElementById("num3");
let maxValue = document.getElementById("maxValue");
let maxButton = document.getElementById("maxButton");

function findMax() {
    let a = num1Input.valueAsNumber;
    let b = num2Input.valueAsNumber;
    let c = num3Input.valueAsNumber;

if (isNaN(a) || isNaN(b) || isNaN(c)) {
        maxValue.innerHTML = "Please enter valid numbers in all fields.";
        return;
    }

let max = a;
if (b > max) {
    max = b;
}

if (c > max) {
    max = c;
}

maxValue.innerHTML = max;
}

maxButton.addEventListener("click", findMax);