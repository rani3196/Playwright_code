/**
 1. Synchronous (Sync) in TypeScript
Synchronous code executes one line at a time. The next line waits until the current line finishes executing.

Example:


typescript
console.log("Start");

console.log("Processing");

console.log("End");
Output:


text
Start
Processing
End
Execution happens in order:

First, Start prints.

Then, Processing prints.

Finally, End prints.

2. Asynchronous (Async) in TypeScript
Asynchronous code allows certain operations, such as API calls, timers, and file operations, to complete later without blocking the JavaScript event loop.

Example:


typescript
console.log("Start");

setTimeout(() => {
    console.log("Processing");
}, 2000);

console.log("End");
Output:


text
Start
End
Processing
Why?

Start executes first.

setTimeout schedules a callback for later.

End executes without waiting for the timer.

After approximately 2 seconds, Processing executes.

3. What is async and await?
TypeScript provides two keywords to make asynchronous code easier to write and understand.

async: Makes a function return a Promise.

await: Waits for a Promise to settle before continuing inside that async function.


Synchronous                                            Asynchronous



Executes sequentially..                             Allows work to complete later



Current operation blocks further execution          Doesn't block the event loop while waiting



Easier to understand                                Useful for API calls and timers



Example: normal function                            Example: Promise, async/await



6. Important Interview Question
Q: Does async/await make JavaScript multithreaded?

No. async/await does not automatically create a new thread.

JavaScript generally executes code on a single main thread. 
Asynchronous operations use mechanisms such as the event loop, browser APIs, and Node.js APIs to handle waiting without blocking the main thread.


 */

console.log("Step1")

 setTimeout (()=>

console.log("Step2")
 ),3000

 console.log("Step3")

