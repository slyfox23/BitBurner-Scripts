//The largest contiguous subarray sum is 18. I ran Kadane's algorithm and cross-checked it with an O(n²) brute force, and both agree.

function maxSubarray(a) {
  let best = a[0], cur = a[0];
  for (let i = 1; i < a.length; i++) {
    cur = Math.max(a[i], cur + a[i]);   // extend the run, or restart at a[i]
    best = Math.max(best, cur);
  }
  return best;
}

console.log(maxSubarray([0,-6,-5,-2,9,-2,1,1,5,-5,-9,9,1,6,-9,0,7,-9,-2,6,9,-7])); // 18
