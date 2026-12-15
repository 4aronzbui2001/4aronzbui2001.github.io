// Get the elements from the page by their ids
let loanInput = document.getElementById("loanInput");
let yearsInput = document.getElementById("yearsInput");
let rateInput = document.getElementById("rateInput");
let calcButton = document.getElementById("calcButton");
let monthlyResult = document.getElementById("monthlyResult");
let totalResult = document.getElementById("totalResult");
let interestResult = document.getElementById("interestResult");

function calculateMortgage() {
    let P = loanInput.valueAsNumber;           
    let years = yearsInput.valueAsNumber;       
    let annualRate = rateInput.valueAsNumber;  
    let r = annualRate / 100 / 12;

    let n = years * 12;

    let power = Math.pow(1 + r, n);
    let A = P * (r * power) / (power - 1);

    let totalPayment = A * n;
    let totalInterest = totalPayment - P;

    monthlyResult.innerHTML = "The monthly payment is $" + A.toFixed(2) + ".";
    totalResult.innerHTML = "The total payment is $" + totalPayment.toFixed(2) + ".";
    interestResult.innerHTML = "The total interest is $" + totalInterest.toFixed(2) + ".";
}

calcButton.addEventListener("click", calculateMortgage);