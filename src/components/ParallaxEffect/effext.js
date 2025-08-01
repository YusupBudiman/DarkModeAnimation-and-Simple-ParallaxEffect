document.addEventListener("scroll", function () {
  let value = window.scrollY;
  document.getElementById("title").style.marginTop = value * 1.1 + "px";
  document.getElementById("leaf1").style.marginLeft = -value + "px";
  document.getElementById("leaf2").style.marginLeft = value + "px";
});
