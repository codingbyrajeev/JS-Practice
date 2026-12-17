function isPalindrome(str){
let reverse= str.split("").reverse().join("");

    if (str == reverse){
        console.log("its palindrome")
    }else{
        console.log("its not palindrome")
    }
    return str === reverse;
}
console.log(isPalindrome("madam"));