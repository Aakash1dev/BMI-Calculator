const form = document.querySelector('form');

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const heightValue = parseFloat(document.getElementById("height").value);
  const heightUnit = document.getElementById("heightUnit").value;
  const weightValue = parseFloat(document.getElementById("weight").value);
  const weightUnit = document.getElementById("weightUnit").value;
  const result = document.getElementById("result");

  if (isNaN(heightValue) || heightValue <= 0 || isNaN(weightValue) || weightValue <= 0) {
    result.innerHTML = `<span style="color: red;">Please enter valid positive numbers!</span>`;
    return;
  }

function toKg(val, unit) {
    return unit === "lb" ? val * 0.453592 : val;
  };

 function toMeter(val, unit) {
    if (unit === "cm") return val / 100;
    if (unit === "in") return val * 0.0254;
    return val;
  };

const height = toMeter(heightValue, heightUnit);
const weight = toKg(weightValue, weightUnit);

  const BMI = (weight / (height * height)).toFixed(2);


result.innerHTML = `<h3>Your BMI is: ${BMI}</h3>`;

});