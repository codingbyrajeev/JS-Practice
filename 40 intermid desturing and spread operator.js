const morningBatch = ["Rajeev", "Rahul"];
const eveningBatch = ["Karnavjit", "Hira"];

const topper = {
  studentName: "Karnavjit Das",
  marks: 95,
  city: "Sorbhog"
};
const totalStudents =[...morningBatch, ...eveningBatch] ;
console.log(totalStudents);

const {studentName , marks}= topper;

console.log(`the toppers name is ${studentName} and marks is ${marks}`)