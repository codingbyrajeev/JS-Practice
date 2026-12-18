function twoSum(array, target) {
  for (let i = 0; i < array.length; i++) {
    for (let j = i + 1; j < array.length; j++) {
      if (array[i] + array[j] === target) {
        return [i, j];
      }
    }
  }
  return null;
}

console.log(twoSum([1, 2, 3, 4, 5], 4)); // উত্তৰ: [0, 2] (কাৰণ 1 + 3 = 4)