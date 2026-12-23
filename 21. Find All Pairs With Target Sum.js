function findAllPairs(arr, target) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        result.push([arr[i], arr[j]]);
      }
    }
  }

  return result;
}

console.log(findAllPairs([1, 2, 3, 4, 5], 6)); // Output: [ [ 1, 5 ], [ 2, 4 ] ]
console.log(findAllPairs([2, 4, 3, 5, 7], 7)); // Output: [ [ 2, 5 ], [ 4, 3 ] ]
