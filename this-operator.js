/* Do not use strinct mode here because this should be global object */
// 'use strict';

/*
 `this` identifier that is determined from the call conditions
 In simple words it the reference to the value befor the dot `<this value>.<some function>`
*/
function action() {
  console.log(this.toLowerCase());
}

const arrowAction = () => {
  console.log(this.toLowerCase());
};

/*
 There is ability to bind `this` for non-object values
*/
const bindedAction = action.bind('HELLO!');
bindedAction();

try {
  const bindedArrowAction = arrowAction.bind('HELLO!');
  bindedArrowAction();
} catch (error) {
  console.log('You see the error because arrow function has no `this`');
}

/*
 There is also way to apply `this` for non-object values
*/
String.prototype.action = action;
'STRING'.action();

/* Example #1 */
function foo() {
  const x = 10;

  return {
    x: 20,

    bar() {
      console.log(this.x);
    },

    baz: () => {
      console.log(this.x);
    },
  };
}

const obj = foo();
obj.bar(); // 20
obj.baz(); // undefined

const obj2 = foo.call({ x: 30 });
let y = obj2.bar;
let x = obj2.baz;

y(); // undefined
x(); // 30

// `bar` is still attached to returned object from `foo` fn. It mean that for `bar` this.x === 20
obj2.bar(); // 20
// `baz` attached to the `foo` function object, it means that for `baz` fn this.x === 30 form line 53
obj2.baz(); // 30

/* Example #2 */
function Cat() {
  this.name = 'cat';

  this.getNameArrow = () => {
    console.log(this.name);
  };

  this.getName = function () {
    console.log(this.name);
  };
}

const cat = new Cat();
cat.getNameArrow(); // cat
cat.getName(); // cat

const { getName, getNameArrow } = cat;

// getName is a ordinary functiona and it expect an operatore that would execute it
// but here isn't any operator, so `this` is global
getName(); // undefined
getNameArrow(); // cat

/* Example #3 */
class Pro {
  constructor() {
    this.id = 'pro';
    this.print();
  }

  print() {
    console.log(`pro ${this.id}`);
  }
}

class Bar extends Pro {
  constructor() {
    // When call super constructor it will execute constructor of the parent
    // BUT `this` is setted to curent class, it means `this` attached to Bar!
    super();

    this.id = 'bar';
    this.print();
    // Will execute parent `print` method
    // BUT `this` is still Bar!
    super.print();
  }

  print() {
    console.log(`bar ${this.id}`);
  }
}

new Bar();

/**
 * result:
 * bar pro
 * bar bar
 * pro bar
 */
