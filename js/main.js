const fBtn = document.getElementById('fBtn');
const sBtn = document.getElementById('sBtn');
const resultOne = document.getElementById('resultOne');
const resultTwo = document.getElementById('resultTwo');
const finalr = document.getElementById('finalr');
const reset = document.getElementById('reset')
let numOne = 0;
let numTwo = 0;

function generate() {
  return Math.floor(Math.random() * 50 + 1);
}

fBtn.addEventListener('click', function () {
  numOne = generate();
  resultOne.textContent = numOne;
});

sBtn.addEventListener('click', function () {
  numTwo = generate();
  resultTwo.textContent = numTwo;
});

function calculate(operator) {
  if (numOne && numTwo) {
    let result;

    switch (operator) {
      case '+':
        result = numOne + numTwo;
        break;
      case '-':
        result = numOne - numTwo;
        break;
      case '*':
        result = numOne * numTwo;
        break;
      case '/':
        result = (numOne / numTwo).toFixed(2);
        break;
      default:
        result = 'Invalid Operation';
    }

    finalr.textContent = `Result: ${result}`;
  } else {
    finalr.textContent = 'Please click both buttons first';
  }
}

document.getElementById('plus').addEventListener('click', () => calculate('+'));
document.getElementById('sub').addEventListener('click', () => calculate('-'));
document.getElementById('multi').addEventListener('click', () => calculate('*'));
document.getElementById('divide').addEventListener('click', () => calculate('/'));

reset.addEventListener('click',function(){
    resultOne.textContent=null
    resultTwo.textContent=null
    finalr.textContent=null
})
