function countPosNeg(arr){
    let pos =0;
    let neg=0;
    for (let  num of arr){
        if (num>0){
            pos++;
        }else if( num<0){
            neg++;
        }
    }
    return [pos,neg];
}
console.log(countPosNeg([-1,-2,-3,-4,-5,-6,7,8,2,33,44,553,3434,34,3]))