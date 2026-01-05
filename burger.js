const burger = document.querySelector(".burger");
const burgermenu = document.querySelector(".burgermenu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  burgermenu.classList.toggle("active");
});
