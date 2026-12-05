  document.querySelectorAll(".pi-prev-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var list = btn.closest(".pi-info").querySelector(".pi-prev-list");
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      list.hidden = open;
    });
  });
