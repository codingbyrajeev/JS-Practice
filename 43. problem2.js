const accounts = [
  { accountNo: 1001, holder: "Rajeev", balance: 12000 },
  { accountNo: 1002, holder: "Rahul", balance: 8000 },
  { accountNo: 1003, holder: "Hira", balance: 15000 }
];

// আকাংক্ষিত ফলাফল: Rahul-ৰ balance 13000 হ'ব, বাকী দুজনৰ একেই থাকিব

const updatedAccounts = accounts.map(function(user) {
    // ১. যদি একাউণ্ট নম্বৰ 1002 হয়, তেন্তে পুৰণি তথ্য ৰাখি balance-ত 5000 যোগ কৰিব
    if (user.accountNo === 1002) {
        return {
            ...user,
            balance: user.balance + 5000
        };
    }
    // ২. নহ'লে বাকীসকলক একো সলনি নকৰাকৈ আগৰ দৰেই ঘূৰাই দিব
    return user;
});

console.log(updatedAccounts);