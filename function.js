'use strict';

// function definition
function sum1(a, b) {
  return a + b;
}

console.log('sum1 function name is', sum1.name);

// function expression
// This function has no name, so the name is the variable name then
const sum2 = function (a, b) {
  return a + b;
};

console.log('sum2 function name is', sum2.name);

// sum2 name is still `sum2` here
const sum3 = sum2;
console.log('sum3 function name is', sum3.name);

// function know its name so we can use it inside the function
const sum4 = function (a, b) {
  let result = a + b;
  return result < 100 ? sum4(result, result) : result; // <- here we use `sum4` function without a problem
};

console.log('sum4 function name is', sum4.name);
console.log('sum4 result: ', sum4(4, 4));

// There is a way to set a name for function expression
// but this name will be used only inside the function!
const sum5 = function sum6(a, b) {
  console.log(
    'but sum6 function can be found inside the sum5 function: ',
    sum6.name // <- we have `sum6` function only here
  );
  console.log('the sum5 function name inside the sum6 function is', sum5.name);
  return a + b;
};

console.log('sum5 function name is', sum5.name);
try {
  console.log('sum6 function name is', sum6.name);
} catch (error) {
  console.error('you see this error because `sum6` function cannot be found');
}
console.log('sum6 result is', sum5(5, 5));

// difference between `function declaration` and `function expression`
declaration();
try {
  expression();
} catch (error) {
  console.error('you cannot execute function expression before it defined');
}

function declaration() {
  console.log('this is a function declaration');
}

const expression = function () {
  console.log('this is a function expression');
};

// callback function name
const hof = (fn) => {
  console.log('the callback function name is', fn.name || '<empty>');
};

hof(function () {});
hof(function callback1() {});
function callback2() {}
hof(callback2);
const callback3 = function () {};
hof(callback3);
