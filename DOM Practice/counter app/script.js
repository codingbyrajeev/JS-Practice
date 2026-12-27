const count = document.querySelector("#count");
const increaseBtn = document.querySelector("#increaseBtn");
const decreaseBTn = document.querySelector("#decreaseBtn");
const resetBtn = document.querySelector("#resetBtn");

let number = 0 ;
    increaseBtn.addEventListener("click", function() {
    number = number + 1;
    count.textContent = number;
});

    decreaseBTn.addEventListener("click", function() {
      if (number > 0) {
        number = number - 1;
        count.textContent = number;
    }
});
    resetBtn.addEventListener("click", function() {
    number = 0;
    count.textContent = number;
});

