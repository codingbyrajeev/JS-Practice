function mergeArrays(array1 , array2){
    let merge= [];
    for(let i=0 ; i<array1.length; i++){
        merge.push(array1[i])
    }
    for(let j=0; j<array2.length; j++){
        merge.push(array2[j])

    }
  
    for(let i=0;i<merge.length; i++ ){
        for (let j = i + 1; j < merge.length; j++) {
        if (merge[i] > merge[j]) {
        let temp = merge[i];
        merge[i] = merge[j];
        merge[j] = temp;
        }
    }
}
    return merge;
    
}
console.log(mergeArrays([1,5],[3,4]))