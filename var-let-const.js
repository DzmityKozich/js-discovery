// TODO:
// var declarations are globally scoped or function/locally scoped
{
  var hello = 'hello';
  var world = 'world';
}

console.log(hello, world, '!');

// we can use var even outside of if statement
if (true) {
  var ifStatmentVar = 'if statement var';
}

console.log(ifStatmentVar);

// But not outside of functions
function varFunction() {
  var functionVar = 'function var';
}

try {
  console.log(functionVar);
} catch (error) {
  console.error('You see this error because functionVar is not defined');
}

// var variables can be re-declared and updated
var greeter = 'hey hi';
var greeter = 'say Hello instead';

console.log(greeter);

// var variables are hoisted to the top of their scope and initialized with a value of undefined
console.log(hostedVar);
var hostedVar = 'hosted';

// BUT
try {
  console.log(hostedLet);
  let hostedLet = 'hosted';
} catch (error) {
  console.error(
    'You see this error beacuse let hosted, but value is not initialized'
  );
}
