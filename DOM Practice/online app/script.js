const btn = document.querySelector("#loginBtn");
btn.addEventListener("click", function () {
  const status = document.querySelector("#status");

  status.textContent = "Status: Online";
  status.style.color = "green";
  btn.textContent = "Connected";
});
