const { parentPort } = require('worker_threads');

parentPort.on('message', (num) => {
  let sum = 0;
  const { isMainThread } = require('worker_threads');

if (isMainThread) {
  console.log('Main thread');
} else {
  console.log('Worker thread');
}

  for (let i = 0; i < num; i++) {
    sum += i;
  }

  parentPort.postMessage(sum);
});