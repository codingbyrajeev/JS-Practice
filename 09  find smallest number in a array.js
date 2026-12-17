function smallestNumber(num){
    let min= num[0];
    for(let i=0; i< num.length; i++ ){
        if(num[i]<min){
            min= num[i]
        }
    }
    return min;
}
console.log(smallestNumber([2,3,4]));