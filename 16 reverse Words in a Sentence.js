function reverseWord(sentence){
        let words= [];
        let current="";
    for(let i=0 ; i<sentence.length; i++){
        if(sentence[i]!== " "){
            current += sentence[i]
        }else{
            words.push(current);
            current="";
        }
    }  words.push(current);
    let result = "";
    for(let j = words.length - 1; j >= 0; j--){
        result += words[j];
        if(j>0){
            result += " ";
        }
    } return result;
}
console.log(reverseWord("i have a plan"));
