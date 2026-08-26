const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.onclick = () => {
  menu.classList.toggle("aktif");
};