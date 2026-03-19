document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const voltarBtn = document.getElementById("voltarBtn");
  if (voltarBtn) {
    voltarBtn.onclick = () => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = "/produtos";
      }
    };
  }

  const buyBtn = document.querySelector(".buy");
  const popup = document.getElementById("popupSuccess");
  const closePopup = document.getElementById("closePopup");

  if (buyBtn && popup && closePopup) {
    buyBtn.addEventListener("click", () => {
      popup.style.display = "block";
    });

    closePopup.addEventListener("click", () => {
      popup.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === popup) {
        popup.style.display = "none";
      }
    });
  }
});

const faviconURL = "/img/icon.png";

let link = document.querySelector("link[rel~='icon']");
if (!link) {
  link = document.createElement("link");
  link.rel = "icon";
  document.head.appendChild(link);
}

link.href = faviconURL;