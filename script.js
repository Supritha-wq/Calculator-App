const display = document.getElementById('display');

function append(value) {
  if (display.value === "0" && value !== ".") {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = "0";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
  if (display.value === "") display.value = "0";
}

function calculate() {
  try {
    if (display.value.includes("/0")) {
      display.value = "Error"; // prevent divide by zero
      return;
    }
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Allow typing numbers/operators from keyboard
function handleKey(event) {
  const allowedKeys = "0123456789+-*/.%";
  if (event.key === "Enter") {
    calculate();
    event.preventDefault();
  } else if (event.key === "Backspace") {
    // default backspace works
  } else if (!allowedKeys.includes(event.key)) {
    event.preventDefault(); // block invalid keys
  }
}