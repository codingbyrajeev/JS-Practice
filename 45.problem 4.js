const list1 = ["RAJEEV@GMAIL.COM", "amit@yahoo.com"];
const list2 = ["PRIYA@GMAIL.COM", "rohan@outlook.com", "Hira@Gmail.Com"];

// আকাংক্ষিত ফলাফল: ["rajeev@gmail.com", "priya@gmail.com", "hira@gmail.com"]

const fullList= [...list1,...list2];
const cleanGmail=fullList.filter(function(user){
    return user.toLowerCase().includes("@gmail.com");
}).map(function(emails){
    return emails.toLowerCase();

})
console.log(cleanGmail)