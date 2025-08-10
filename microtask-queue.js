/* Exampel #1 */
const messageQueue = [];

let sendMessage = (message) => {
  messageQueue.push(message);

  if (messageQueue.length === 1) {
    queueMicrotask(() => {
      const json = JSON.stringify(messageQueue);
      messageQueue.length = 0;
      console.log(json);
    });
  }
};

sendMessage('Hello');
sendMessage('World');
sendMessage('!');

/* Exampel #2 */
const callback = () => console.log('Regular timeout callback has run');

const urgentCallback = () =>
  console.log('*** Oh noes! An urgent callback has run!');

console.log('Main program started');
// urgentCallback executed first because it is a MICROtask
// callback next because it is a task
// microtasks execut from the promise job queue, while tasks form the task queue of the host env
setTimeout(callback, 0);
queueMicrotask(urgentCallback);
console.log('Main program exiting');

// same behavior is here
const doWork = () => {
  let result = 1;

  queueMicrotask(urgentCallback);

  for (let i = 2; i <= 10; i++) {
    result *= i;
  }
  return result;
};

console.log('Main program started');
setTimeout(callback, 0);
console.log(`10! equals ${doWork()}`);
console.log('Main program exiting');
