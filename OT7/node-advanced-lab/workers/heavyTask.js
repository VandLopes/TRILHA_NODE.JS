const { parentPort } = require("worker_threads");

function isPrime(value) {
  if (value < 2) return false;
  for (let divisor = 2; divisor <= Math.sqrt(value); divisor += 1) {
    if (value % divisor === 0) return false;
  }
  return true;
}

function calculatePrimes(limit) {
  const primes = [];
  for (let number = 2; number <= limit; number += 1) {
    if (isPrime(number)) primes.push(number);
  }
  return primes;
}

parentPort.on("message", ({ limit }) => {
  const start = Date.now();
  const result = calculatePrimes(limit);
  const duration = Date.now() - start;
  parentPort.postMessage({
    primeCount: result.length,
    result: result.slice(0, 20),
    duration,
  });
});
