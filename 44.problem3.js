const examResults = [
  { name: "Bikash", marks: 78 },
  { name: "Priya", marks: 94 },
  { name: "Karnavjit", marks: 88 },
  { name: "Neha", marks: 91 }
];

// আকাংক্ষিত ফলাফল: "Topper is Priya with 94 marks"

const topper = examResults.reduce(function(highest, current) {
    // যদি বৰ্তমানৰ ছাত্ৰজনৰ নম্বৰ আগৰজনতকৈ বেছি হয়, তেন্তে তাক ৰাখিব
    if (current.marks > highest.marks) {
        return current;
    }
    return highest;
});
const { name, marks } = topper;
console.log(`the toppers name is ${topper.name} and marks is ${topper.marks}`)
