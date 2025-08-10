const debounce = (fn, timeout) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, timeout);
  };
};

let counter = 0;
const logDebounce = debounce(() => {
  console.log(counter);
}, 300);

counter++;
logDebounce();
counter++;
logDebounce();
counter++;
logDebounce();
counter++;
logDebounce();
counter++;
logDebounce();
counter++;
logDebounce();
