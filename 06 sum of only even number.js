function sumOfEvenNumbers(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++)
    if (numbers[i] % 2 === 0) {
      sum = sum + numbers[i];
      return sum ;
    }
}
console.log(sumOfEvenNumbers([1,2,3, ,104, 6]));
