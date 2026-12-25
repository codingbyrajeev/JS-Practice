const employees = [
    {firstName:"rajeev", lastName : "das", salary : 5000},
    {firstName:"rahul", lastName : "das", salary : 10000},
    {firstName:"karnav", lastName : "das", salary : 15000},
    {firstName:"hira", lastName : "das", salary : 20000},
];

const Bonus = employees.map(function(employee){
     let bonus = 5000;
    return {
        fullName : employee.firstName +" " + employee.lastName ,
        newSalary: employee.salary + bonus 
    }
})
console.log(Bonus);