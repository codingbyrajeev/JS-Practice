function secondSmallest(arr) {
  let smallest = Infinity;
  let second = Infinity;

  // 1st loop: find the smallest number
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }

  // 2nd loop: find the smallest number that is NOT equal to smallest
  for (let j = 0; j < arr.length; j++) {
    if (arr[j] < second && arr[j] !== smallest) {
      second = arr[j];
    }
  }

  return second;
}

console.log(secondSmallest([4, 4, 7, 9])); // Output: 7
