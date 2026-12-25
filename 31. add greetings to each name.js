function addGreet(greet){
    let result= greet.map(function (greeting){
        return "hello" + " " + greeting;
    })
    return result
}
console.log(addGreet(['kaji', 'scout', 'gullu']))