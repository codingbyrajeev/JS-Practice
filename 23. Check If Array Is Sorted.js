function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false; // Found two numbers out of order!
    }
  }

  return true; // Every number was in order
}

console.log(isSorted([1, 2, 3, 4, 5, 6])); // Output: true
console.log(isSorted([1, 5, 10, 20]));     // Output: true
console.log(isSorted([1, 3, 2, 4]));       // Output: false
