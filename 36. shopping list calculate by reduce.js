const cart = [
  { item: "Rice", price: 500 },
  { item: "Dal", price: 200 },
  { item: "Oil", price: 300 },
  { item: "Sugar", price: 100 }
];

const totalAmount = cart.reduce(function(total,item){
     return total + item.price
},0)
console.log(totalAmount);