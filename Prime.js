 // The idea: trial division: Every number factors into primes. If you repeatedly divide out the smallest divisor you find, whatever is left at the end is the largest prime factor.  

function largestPrimeFactor(n) {
  let largest = 1;

  // Pull out all factors of 2 first, so we can skip even numbers after
  while (n % 2 === 0) {
    largest = 2;
    n /= 2;
  }

  // Test odd candidates only
  for (let d = 3; d * d <= n; d += 2) {
    while (n % d === 0) {
      largest = d;
      n /= d;   // shrink n so the loop bound shrinks too
    }
  }

  // If n > 1 here, the leftover is itself prime (and the biggest factor)
  if (n > 1) largest = n;

  return largest;
}

console.log(largestPrimeFactor(984214889)); // 140602127
