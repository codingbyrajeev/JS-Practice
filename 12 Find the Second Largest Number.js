 function secondLargest(number) {
  let largest = -Infinity;
  let secondLarge = -Infinity;

  // ১ম লুপ: আটাইতকৈ ডাঙৰ সংখ্যাটো (largest) বিচৰা
  for (let i = 0; i < number.length; i++) {
    if (number[i] > largest) {
      largest = number[i];
    }
  }

  // ২য় লুপ: largest-তকৈ সৰু কিন্তু বাকীবোৰৰ ভিতৰত ডাঙৰ সংখ্যাটো বিচৰা
  for (let j = 0; j < number.length; j++) {
    if (number[j] > secondLarge && number[j] !== largest) {
      secondLarge = number[j];
    }
  }

  return secondLarge;
}

console.log(secondLargest([2, 3, 4, 5, 100])); // উত্তৰ: 5
console.log(secondLargest([9, 9, 5, 7]));       // উত্তৰ: 7

  
console.log(secondLargest([2,3,4,5,100]))