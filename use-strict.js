(() => {
  console.group('sloppy mode');

  // ===
  const obj = {
    p: 1,
    p: 2,
  };

  console.dir(obj);

  {
    foo();
    function foo() {
      console.log('foo function call');
    }
  }

  foo();

  var x = 17;
  var evalX = eval('var x = 42; x;');
  var strictEvalX = eval("'use strict'; var x = 42; x;");
  console.log('`x` now is ', x); // 17 becamse 42
  console.log('`evalX` now is', evalX);
  console.log('`strictEvalX` now is', strictEvalX);

  function thisTest() {
    console.log(this);
  }
  thisTest.call(); // global obj
  thisTest.call(2); // [Number: 2]
  thisTest.call({ a: 1 }); // { a: 1 }
  thisTest.call(null); // global obj

  const arrowFn = () => {
    console.log('`this` in an arrow function is', this);
  };
  arrowFn();
  // ===

  console.groupEnd('sloppy mode');
})();

(() => {
  'use strict';
  console.group('strict mode');

  // ===
  const obj = {
    p: 1,
    p: 2,
  };

  console.dir(obj);

  {
    foo();
    function foo() {
      console.log('strict foo function call');
    }
  }

  try {
    foo();
  } catch (error) {
    console.error(
      'You see this error because you cannot execute function outside of block'
    );
  }

  var x = 17;
  var evalX = eval('var x = 42; x;');
  var strictEvalX = eval("'use strict'; var x = 42; x;");
  console.log('`x` now is ', x); // x is still 17
  console.log('`evalX` now is', evalX);
  console.log('`strictEvalX` now is', strictEvalX);

  function thisTest() {
    console.log(this);
  }
  thisTest.call(); // undefined
  thisTest.call(2); // 2
  thisTest.call({ a: 1 }); // { a: 1 }
  thisTest.call(null); // null

  const arrowFn = () => {
    console.log('`this` in an arrow function is', this);
  };
  arrowFn();
  // ===

  console.groupEnd('strict mode');
})();
