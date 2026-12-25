// অংশ ১: Destructuring
const student = { fullName: "Karnavjit Das", age: 20, course: "JavaScript" };

// ইয়াত const { ... } = student লিখি fullName আৰু course বাহিৰলৈ উলিয়াওক

const { fullName,course } = student


// ইয়াত console.log(`...`) ব্যৱহাৰ কৰি "Karnavjit Das is learning JavaScript" প্ৰিন্ট কৰক
console.log(`${fullName} is learning ${course}`);

// অংশ ২: Spread Operator (...)
const batch1 = ["Rajeev", "Rahul"];

// ইয়াত [...batch1, "Hira"] ব্যৱহাৰ কৰি allStudents নামৰ নতুন এৰে বনাওক আৰু প্ৰিন্ট কৰক

const allStudents = [...batch1,"hira"];
console.log(allStudents)