// The Promise.resolve() static method "resolves" a given value to a Promise. If the value is a promise, that promise is returned
const p1 = new Promise(() => {});
const p2 = Promise.resolve(p1);
const p3 = Promise.resolve(p2);

console.log(p3 === p1);

// if the value is a thenable, Promise.resolve() will call the then() method with two callbacks it prepared;
const thenableObj = {
  then: (next, errCb) => {
    next(2);
  },
};

const p4 = Promise.resolve(thenableObj);
p4.then(console.log);

// otherwise the returned promise will be fulfilled with the value
const p5 = Promise.resolve(5);

p5.then(console.log);

/* Example #1 */
