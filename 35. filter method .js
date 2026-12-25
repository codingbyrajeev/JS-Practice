const students = [
  { name: "Amit", marks: 35 },
  { name: "Priya", marks: 78 },
  { name: "Suman", marks: 42 },
  { name: "Neha", marks: 90 }
];

const passStundents= students.filter(function(student){
            return student.marks>= 50

})
console.log(passStundents)