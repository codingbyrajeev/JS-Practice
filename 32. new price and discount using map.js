const products = [ 
    {name : "shoe" , price :1000} ,
    {name : "longpent", price : 500 },
    {name : "trouser", price : 400 },
    {name : "shirt", price : 700 }
 ];

//  suppose discount 10%

 const discountProducts = products.map(function(item){
    return{
        name : item.name ,
        finalPrice : item.price*0.9
 }
 })
 console.log(discountProducts);