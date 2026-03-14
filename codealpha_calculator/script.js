let display = document.getElementById('display');

function appendValue(value) {
  if (display.innerText === '0') {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
  adjustFontSize();
}

function clearDisplay() {
  display.innerText = '0';
}

function backspace() {
  display.innerText = display.innerText.slice(0, -1);
  if (display.innerText === '') {
    display.innerText = '0';
  }
}

/*function calculate() {
  try {
    display.innerText = eval(display.innerText);
    adjustFontSize();
  } catch {
    display.innerText = 'Error';
  }
}*/

function calculate() {
  try {
    let result = eval(display.innerText);

    if (!Number.isInteger(result)) {
      result = parseFloat(result.toFixed(10));
    }
    display.innerText = result;
    adjustFontSize();
  } catch {
    display.innerText = 'Error';
  }
}
function adjustFontSize() {
  const display = document.getElementById('display');
  const length = display.innerText.length;

  if (length > 12) {
    display.style.fontSize = '40px';
  } else if (length > 9) {
    display.style.fontSize = '50px';
  } else {
    display.style.fontSize = '64px';
  }
}
