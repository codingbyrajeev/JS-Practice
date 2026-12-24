function makeUpperCase(words){
    return words.map(function(word){
       return word.toUpperCase();
    });
}
console.log(makeUpperCase(["assam", "india"]))