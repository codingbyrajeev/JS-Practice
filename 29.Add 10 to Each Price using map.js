function addPrices(prices){
    return prices.map(function(price){
        return price+=10;
    })
}
console.log(addPrices([10,20,30]))