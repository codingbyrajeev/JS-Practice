function findLongestWord(sentence) {
  let currentWord = "";
  let longestWord = "";

  for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] !== " ") {
      currentWord += sentence[i];
    } else {
      // স্পেচ পোৱাৰ লগে লগে শব্দটো আগৰ longestWord-তকৈ দীঘল নেকি পৰীক্ষা কৰা
      if (currentWord.length > longestWord.length) {
        longestWord = currentWord;
      }
      currentWord = ""; // নতুন শব্দৰ বাবে আকৌ খালী কৰা
    }
  }

  // শেষৰ শব্দটোৰ বাবেও এবাৰ পৰীক্ষা কৰা (কাৰণ শেষত স্পেচ নাথাকে!)
  if (currentWord.length > longestWord.length) {
    longestWord = currentWord;
  }

  return longestWord;
}

console.log(findLongestWord("I love learning JavaScript")); // উত্তৰ: "JavaScript"
console.log(findLongestWord("Assam is very beautiful"));    // উত্তৰ: "beautiful"
console.log(findLongestWord("hello how are you"));    // উত্তৰ: "beautiful"
