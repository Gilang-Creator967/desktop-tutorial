const humburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

humburger.addEventListener("click", () => {
  nav.classList.toggle("hidden");
  nav.classList.toggle("flex");
  nav.classList.toggle("flex-col");
});
let a = 5;
console.log(a);
