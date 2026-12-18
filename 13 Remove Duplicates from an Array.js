function removeDuplicate(number) {
  let unique = [];

  for (let i = 0; i < number.length; i++) {
    let isDuplicate = false;

    // নতুন unique এৰেটোত number[i] আগৰে পৰা আছে নেকি পৰীক্ষা কৰা
    for (let j = 0; j < unique.length; j++) {
      if (number[i] === unique[j]) {
        isDuplicate = true;
        break; // যদি পোৱা গ'ল, তেন্তে আৰু বিচৰাৰ দৰকাৰ নাই
      }
    }

    // যদি আগৰে পৰা নাই, তেন্তে unique এৰেটোত ভৰাই দিয়া
    if (isDuplicate === false) {
      unique.push(number[i]);
    }
  }

  return unique;
}

console.log(removeDuplicate([1, 1, 2, 2, 3, 3, 4, 5, 6])); // উত্তৰ: [1, 2, 3, 4, 5, 6]
