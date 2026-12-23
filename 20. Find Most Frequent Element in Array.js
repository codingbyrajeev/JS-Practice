function frequentElement(arr){
    let maxCount = 0;
    let frequentElement= arr[0];
    
    for (let i=0;  i<arr.length; i++){
        let count =0;
        for (let j=0; j<arr.length ; j++){
            if(arr[i]=arr[j]){
                count ++;
            }
        }
        if(count>maxCount){
            maxCount= count;
            frequentElement= arr[i]
        }
    }return frequentElement;
}
console.log (frequentElement([1,1,2,2,3,3,4,4,5,2]))