function countVowels(str){
    let vowels = ['a', 'e', 'i', 'o' , 'u'];
    let count = 0;
    for (let i=0; i< str.length; i++){
        let letter = str[i].toLowerCase();
        if (vowels.includes(letter)){
            count ++;
        }
    }
    return count;
    }
    console.log(countVowels("javascript"));