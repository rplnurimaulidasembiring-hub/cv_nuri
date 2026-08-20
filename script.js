const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 300);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Tambahkan label kecil pada header bila belum ada.
const heroInfo = document.querySelector(".hero-info");
if (heroInfo && !heroInfo.querySelector(".hello")) {
  const label = document.createElement("div");
  label.className = "hello";
  label.textContent = "MY PERSONAL CV";
  heroInfo.prepend(label);
}

if (heroInfo && !heroInfo.querySelector(".role")) {
  const role = document.createElement("div");
  role.className = "role";
  role.textContent = "Pelajar Rekayasa Perangkat Lunak (RPL)";
  const title = heroInfo.querySelector("h1");
  title.insertAdjacentElement("afterend", role);
}
