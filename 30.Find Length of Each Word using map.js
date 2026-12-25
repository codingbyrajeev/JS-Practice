function lengthOfWords(words){
    return words.map(function (word){
        return word.length;
    })
}
console.log(lengthOfWords(["assam", "india"]))