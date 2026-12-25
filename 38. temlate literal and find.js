const gadgets = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1200 },
  { name: "Laptop", price: 45000 }
];

 const want =gadgets.find(function(item){
       return item.name=== "Mouse"
})
console.log(`the things i have to buy is ${want.name} and price is ${want.price}`)