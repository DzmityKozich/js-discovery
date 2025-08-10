const arrowCurry =
  (fn) =>
  (...args) =>
    fn.bind(null, ...args);

const map = arrowCurry((fn, arr) => arr.map(fn));

const result = map((x) => x * 2)([1, 2, 3]);

console.log('', result);

// posible ways to create curry function
const sum = (a, b, c) => a + b + c;

function curryWithApply(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      return function (...args2) {
        return curried.call(this, ...args, ...args2);
      };
    }
  };
}

const sumCur1 = curryWithApply(sum);
console.log(sumCur1(1, 2, 3));
console.log(sumCur1(1)(2, 3));
console.log(sumCur1(1)(2)(3));
console.log(sumCur1(1, 2)(3));
