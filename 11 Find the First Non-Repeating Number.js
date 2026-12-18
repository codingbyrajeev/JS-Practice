function firstNonRpeat(number){
 
    for (let i=0 ; i< number.length; i++){
           let count = 0;

        for(let j=0; j<number.length ; j++){
            if(number[i]===number[j]){
                count++;
            }
        } if(count===1){
        return number[i]
    }
    }
    return null;
}
console.log(firstNonRpeat([2,3,4,5,5,6,6]));