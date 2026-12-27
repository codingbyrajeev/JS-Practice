const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", function() {
    // ১. খালী বক্স পৰীক্ষা কৰা হৈছে
    if (taskInput.value.trim() === "") {
        alert("Please write a task!");
        return; // বক্স খালী হ'লে তলৰ ক'ড নচলে
    }
    
    // ২. নতুন <li> বনাই তালিকাখনত ভৰাই দিয়া হৈছে
    const li = document.createElement('li');
    li.textContent = taskInput.value;
    taskList.appendChild(li); // ইয়াত appendChild দিয়া হৈছে
    
    // ৩. ইনপুট বক্সটো খালী কৰা হৈছে
    taskInput.value = "";
    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent="delete";
    li.appendChild(deleteBtn);
    deleteBtn.addEventListener('click', function(){
        li.remove()
    })
    

});
