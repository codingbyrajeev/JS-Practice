function countVowels(str){
    let vowel = ['a', 'e', 'i', 'o', 'u'];
    let count= 0;

    for(let i =0; i < str.length ; i++ ){
        let letter = str[i].toLowerCase();
        if(vowel.includes(letter)){
            count++;
        }
    }
    return count;
}
console.log(countVowels("javascript"));