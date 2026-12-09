// Task 10: once (Hard)
// Write a function that lets another function run only one time.
//
// - once(callback) returns a new function.
// - The first call runs callback. Every next call does nothing.
// - Call the new function three times. "Hi!" must be logged only once.
//
// Expected result:
// Hi!

const sayHi = () => console.log("Hi!");

// your code
const once = (callback) => {
  let called = false;

  return function (...args) {
    if (called) return;
    called = true;
    return callback.apply(this, args);
  };
};

const sayHi = () => console.log("Hi!");
const sayHiOnce = once(sayHi);

sayHiOnce(); 
sayHiOnce(); 
sayHiOnce();