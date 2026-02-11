var btn = document.querySelector("button");
var full = document.querySelector("#full-nav");
var flag = 0;

btn.addEventListener("click", function () {
  if (flag == 0) {
    full.style.right = 0;
    btn.innerHTML = '<i class="ri-close-line"></i>';
    flag = 1;
  } else {
    full.style.right = "-40%";
    btn.innerHTML = '<i class="ri-menu-3-fill"></i>';
    flag = 0;
  }
});
