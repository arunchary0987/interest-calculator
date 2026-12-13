const form = document.querySelector("#interest-form");
const principalInput = document.querySelector("#principal");
const rateInput = document.querySelector("#rate");
const timeInput = document.querySelector("#time");
const interestOutput = document.querySelector("#interest");
const totalOutput = document.querySelector("#total");
const errorOutput = document.querySelector("#error");

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const principal = Number(principalInput.value);
  const rate = Number(rateInput.value);
  const time = Number(timeInput.value);

  if (
    principalInput.value.trim() === "" ||
    rateInput.value.trim() === "" ||
    timeInput.value.trim() === ""
  ) {
    errorOutput.textContent = "Please enter principal, rate, and time.";
    return;
  }

  if (![principal, rate, time].every(Number.isFinite) || principal < 0 || rate < 0 || time < 0) {
    errorOutput.textContent = "Please enter valid, non-negative numbers.";
    return;
  }

  const interest = (principal * rate * time) / 100;
  const total = principal + interest;

  interestOutput.textContent = currency.format(interest);
  totalOutput.textContent = currency.format(total);
  errorOutput.textContent = "";
});
