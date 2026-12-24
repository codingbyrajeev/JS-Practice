function capitalizeWords(sentence) {
  let result = "";

  for (let i = 0; i < sentence.length; i++) {
    if (i === 0 || sentence[i - 1] === " ") {
      result += sentence[i].toUpperCase();
    } else {
      result += sentence[i];
    }
  }

  return result;
}

console.log(capitalizeWords("hello world from assam")); // উত্তৰ: "Hello World From Assam"
console.log(capitalizeWords("javascript is fun"));      // উত্তৰ: "Javascript Is Fun"
