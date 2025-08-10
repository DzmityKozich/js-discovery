'use strict';

// function expression
const sum1 = (a, b) => {
  return a + b;
};

// this function has a name
console.log('sum1 function name is ', sum1.name);

// hof also this the name
function hof(fn) {
  console.log('the callback function name is ', fn.name || '<empty>');
}

hof(sum1);
hof(() => {});

// this with an arrow function
// arrow function has no `this`!
const af = () => {
  console.log('this name is ', this.name);
};

af(); // <- this name is  undefined
af.call({ name: 'test' }); // <- this name is  undefined
