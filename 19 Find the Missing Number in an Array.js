function findMissingAnyOrder(arr) {
  let n = arr.length + 1;
  let expectedSum = 0;
  let actualSum = 0;

  // ১. ১ ৰ পৰা n লৈকে আচল যোগফল কিমান হ'ব লাগিছিল
  for (let i = 1; i <= n; i++) {
    expectedSum += i;
  }

  // ২. এৰেটোত থকা সংখ্যাবোৰৰ যোগফল কিমান হৈছে
  for (let j = 0; j < arr.length; j++) {
    actualSum += arr[j];
  }

  return expectedSum - actualSum;
}

console.log(findMissingAnyOrder([4, 1, 5, 2])); // উত্তৰ: 3
