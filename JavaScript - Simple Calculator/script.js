function calculate(operator) {
  const first = document.getElementById("a").value;
  const second = document.getElementById("b").value;
  const output = document.getElementById("result");

  if (first === "" || second === "") {
    output.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(first);
  const b = Number(second);

  if (operator === "/" && b === 0) {
    output.textContent = "Cannot divide by zero.";
    return;
  }

  let result;
  if (operator === "+") result = a + b;
  else if (operator === "-") result = a - b;
  else if (operator === "*") result = a * b;
  else result = a / b;

  output.textContent = "Result: " + Number(result.toFixed(10));
}