const employees= [
{firstName:"rajeev" , lastName: "das", salary:5000},
{firstName:"troilokya" , lastName: "das", salary:10000},
{firstName:"karnavjit" , lastName: "das", salary:15000},
];

const mapAndFilter = employees.filter(function(item){
    return item.salary < 15000; 
})

.map(function(item){
    let bonus = 1 ;
    return {
        fullName : item.firstName + " " + item.lastName ,
        newSalary : item.salary + bonus
    }
})
console.log(mapAndFilter);
