const sales = [
  { item: "TV", category: "Electronics", price: 30000 },
  { item: "Shirt", category: "Clothing", price: 1500 },
  { item: "Laptop", category: "Electronics", price: 50000 },
  { item: "Shoes", category: "Footwear", price: 2500 },
  { item: "Phone", category: "Electronics", price: 20000 }
];

const eletro = sales.filter(function(elec){
    return elec.category === "Electronics"
})
.map(function(item){
    return item.price * 0.95;
})
.reduce(function(total,sum){
    return total += sum
},0)
console.log(eletro)

