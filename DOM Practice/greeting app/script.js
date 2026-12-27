const nameInput = document.querySelector("#nameInput");
const greetBtn = document.querySelector("#greetBtn");
const greetingOutput = document.querySelector("#greetingOutput");

greetBtn.addEventListener('click', function(){
    let value = nameInput.value;
    if(value.trim() === ""){
        greetingOutput.textContent="please enter your name";
        greetingOutput.style.color= "red" ;
    }else{
        greetingOutput.textContent= `hello, ${value} ! happy new Year 2027`;
        greetingOutput.style.color= "green"
        nameInput.value = "";
    }
})