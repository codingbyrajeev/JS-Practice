// problem :1
const cities = ["Guwahati", "Sorbhog", "Barpeta", "Tezpur"];

// .forEach() আৰু Template Literal ব্যৱহাৰ কৰি প্ৰতিখন চহৰৰ বাবে প্ৰিন্ট কৰক:
// "Delivery available in Guwahati" (এনেদৰে আটাইকেইখন চহৰৰ বাবে)

    cities.forEach(function(city){
        console.log(`delivery in available in ${city}`)
    });


// problem:2
    const fruits1 = ["Apple", "Mango"];
const fruits2 = ["Banana", "Orange"];

// ১. Spread operator ব্যৱহাৰ কৰি দুয়োটা এৰে লগ লগাই allFruits বনাওক।
// ২. Template Literal ব্যৱহাৰ কৰি প্ৰিন্ট কৰক: "Total fruits count is 4"
const allFruits = [...fruits1,...fruits2];
console.log(allFruits);
console.log(`total fruits is ${allFruits.length}`)

// prooblem 3
const prices =[
    {item:"mango", price : 10000},
    {item:"apple" , price : 100},
    {item:"orange" , price : 1000},
];


// .map() ব্যৱহাৰ কৰি প্ৰতিটো দামৰ লগত ১৮% GST যোগ কৰি নতুন এৰে বনাওক।
// আকাংক্ষিত ফলাফল: [118, 236, 354, 472]

const gstAdd = prices.map(function(item){
    return totalprice= item.price + item.price*0.18 
})
console.log(gstAdd)

// problem 4

const book = {
  title: "JavaScript Allonge",
  author: "Reginald Braithwaite",
  pages: 300
};

// Destructuring ব্যৱহাৰ কৰি title আৰু author উলিয়াওক আৰু প্ৰিন্ট কৰক:
// "JavaScript Allonge is written by Reginald Braithwaite"

const {title,author}= book;
console.log(`${title} is written by ${author}`);

// problem 5

const users = [
  { id: 1, username: "rajeev_01", isActive: true },
  { id: 2, username: "rahul_99", isActive: false },
  { id: 3, username: "karnav_07", isActive: true }
];

// .find() ব্যৱহাৰ কৰি username === "rahul_99" থকা ইউজাৰজনক বিচাৰি উলিয়াওক
// আৰু প্ৰিন্ট কৰক: "User rahul_99 active status is false"
const user = users.find(function(item){
    return item.id===2;
})
console.log(`${user.username} is active status is ${user.isActive}`);


// problem 6

const mobiles = [
  { brand: "Samsung", price: 18000 },
  { brand: "Apple", price: 65000 },
  { brand: "Realme", price: 12000 },
  { brand: "OnePlus", price: 32000 }
];

// ১. ২০,০০০ টকাতকৈ কম দামৰ মোবাইলবোৰ বাছি উলিয়াওক।
// ২. কেৱল সেই মোবাইলবোৰৰ নাম (brand) ডাঙৰ আখৰত (Uppercase) ঘূৰাই দিয়ক।
// আকাংক্ষিত ফলাফল: ["SAMSUNG", "REALME"]

const  lowBudget = mobiles.filter(function(item){
    return item.price < 20000 
}).map(function(item){
 return item.brand.toUpperCase();
})
console.log(lowBudget);


// problem 7
const expenses = [
  { title: "Internet", amount: 800 },
  { title: "Books", amount: 1200 },
  { title: "Coffee", amount: 300 }
];

// .reduce() ব্যৱহাৰ কৰি মুঠ খৰচ উলিয়াওক আৰু প্ৰিন্ট কৰক:
// "Total monthly expense is 2300"

const totalCost=expenses.reduce(function(total,item){
    return total+item.amount
},0)
console.log(totalCost);

// problem 8 

const inventory = [
  { item: "Mouse", price: 500, qty: 2, inStock: true },
  { item: "Keyboard", price: 1000, qty: 1, inStock: false },
  { item: "Monitor", price: 8000, qty: 2, inStock: true }
];

// ১. কেৱল inStock === true থকা সামগ্ৰীবোৰ বাছি উলিয়াওক।
// ২. সেই সামগ্ৰীবোৰৰ মুঠ মূল্য (price * qty যোগ কৰি) উলিয়াওক।
// আকাংক্ষিত ফলাফল: 17000
const inStock = inventory.filter(function(item){
    return item.inStock===true;
}).reduce(function(total,item){
    return total +item.price * item.qty

},0)
console.log(inStock);

// problem 9
const trainees = [
  { name: "Bikash", score: 82, module: "DOM" },
  { name: "Neha", score: 45, module: "Arrays" },
  { name: "Priya", score: 91, module: "DOM" }
];

// ১. ৬০ বা তাতকৈ বেছি নম্বৰ পোৱাসকলক বাছি উলিয়াওক।
// ২. প্ৰতিজনৰ বাবে Destructuring ব্যৱহাৰ কৰি প্ৰিন্ট কৰক:
//    "Congratulations Bikash! You passed the DOM module."
const passStudent = trainees.filter(function(student){
        return student.score>=60;
});
passStudent.forEach(function(student) {
    const { name, module } = student; // ইয়াত object-ৰ key নাম দুটা দিব লাগে
    console.log(`Congratulations ${name}! You passed the ${module} module.`);
});

// problem 10

const teamA = [
  { name: "Rajeev", role: "Developer", salary: 20000 },
  { name: "Rahul", role: "Designer", salary: 18000 }
];
const teamB = [
  { name: "Hira", role: "Tester", salary: 15000 }
];

// ১. teamA আৰু teamB লগ লগাই fullTeam বনাওক।
// ২. fullTeam-ৰ প্ৰতিজন সদস্যৰ পুৰণি তথ্য অক্ষুণ্ণ ৰাখি নতুনকৈ company: "AssamTech" যোগ কৰি নতুন এৰে বনাওক।

const fullTeam = [...teamA,...teamB];

console.log(fullTeam);

const updatedTeam = fullTeam.map(function(member) {
    return {
        ...member,              // পুৰণি নাম, role আৰু salary অক্ষুণ্ণ ৰাখিলে
        company: "AssamTech"    // নতুনকৈ company যোগ কৰিলে
    };
});

console.log(updatedTeam);


