(() => {
  const home = document.getElementById("homeScreen"),
    checkout = document.getElementById("compra"),
    profile = document.getElementById("perfil");
  window.showScreen = (id) => {
    home.classList.toggle("hidden", id !== "homeScreen");
    checkout.classList.toggle("visible", id === "compra");
    profile.classList.toggle("visible", id === "perfil");
    document
      .querySelectorAll(".nav-item")
      .forEach((item) =>
        item.classList.toggle(
          "selected",
          item.dataset.screen === id ||
            (id === "homeScreen" && item.dataset.scroll === "cardapio"),
        ),
      );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  document.querySelectorAll(".nav-item").forEach((item) =>
    item.addEventListener("click", () => {
      window.showScreen(item.dataset.screen);
      if (item.dataset.scroll)
        setTimeout(
          () =>
            document
              .getElementById("categories")
              .scrollIntoView({ behavior: "smooth" }),
          50,
        );
    }),
  );
  document
    .getElementById("cartJump")
    .addEventListener("click", () => window.showScreen("compra"));
  document.getElementById("locationBtn").addEventListener("click", () => {
    window.showScreen("compra");
    setTimeout(() => document.getElementById("address").focus(), 350);
  });
})();
