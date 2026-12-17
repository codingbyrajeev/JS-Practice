function biggestNumber(num){
    let max = num[0];
    for(let i=0; i<num.length; i++){
        if(num[i]>max){
            max=num[i];
        }
    }
    return max;
}
console.log(biggestNumber([1,2,5,4]));