
(() => {
  const products = window.SAKURA_PRODUCTS,
    categories = [
      "All",
      "Combos",
      "Sushi",
      "Hot dishes",
      "Poke",
      "Temaki",
      "Desserts",
    ];
  const cart = new Map();
  let activeCategory = "All";
  const $ = (id) => document.getElementById(id);
  const isPt = () => window.sakuraLang === "pt";
  const money = (value) =>
    value.toLocaleString(isPt() ? "pt-BR" : "en-US", {
      style: "currency",
      currency: isPt() ? "BRL" : "USD",
    });
  const catLabel = (c) =>
    isPt()
      ? {
        All: "Todos",
        Combos: "Combinados",
        Sushi: "Sushi",
        "Hot dishes": "Quentes",
        Poke: "Pokes",
        Temaki: "Temakis",
        Desserts: "Sobremesas",
      }[c] || c
      : c;
  const productText = (p, key) => (isPt() ? p.pt?.[key] || p[key] : p[key]);
  function renderCategories() {
    $("categories").innerHTML = categories
      .map(
        (c) =>
          `<button class="category ${c === activeCategory ? "active" : ""}" data-category="${c}">${catLabel(c)}</button>`,
      )
      .join("");
    document.querySelectorAll(".category").forEach((b) =>
      b.addEventListener("click", () => {
        activeCategory = b.dataset.category;
        renderCategories();
        renderProducts();
      }),
    );
  }
  function renderProducts() {
    const list =
      activeCategory === "All"
        ? products
        : products.filter((p) =>
          activeCategory === "Combos"
            ? p.id === "salmao" || p.id === "uramaki"
            : p.category === activeCategory,
        );
    $("categoryTitle").textContent = isPt()
      ? activeCategory === "All"
        ? "Mais pedidos"
        : catLabel(activeCategory)
      : activeCategory === "All"
        ? "Best sellers"
        : activeCategory;
    $("products").innerHTML = list
      .map(
        (p) =>
          `<article class="product-card"><div class="product-image" style="background-image:url('${p.image}')"><span class="product-tag">${productText(p, "tag")}</span></div><div class="product-info"><h3>${productText(p, "name")}</h3><p>${productText(p, "description")}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="${isPt() ? "Adicionar" : "Add"} ${productText(p, "name")}">+</button></div></div></article>`,
      )
      .join("");
    document
      .querySelectorAll("[data-add]")
      .forEach((b) =>
        b.addEventListener("click", () => changeQty(b.dataset.add, 1)),
      );
  }
  function changeQty(id, delta) {
    const value = (cart.get(id) || 0) + delta;
    if (value < 1) cart.delete(id);
    else cart.set(id, value);
    renderCart();
    if (delta > 0) toast("Added to your cart");
  }
  function renderCart() {
    const entries = [...cart],
      count = entries.reduce((n, [, q]) => n + q, 0);
    $("cartCount").textContent = count;
    $("navCartCount").textContent = count;
    if (!entries.length)
      $("cartItems").innerHTML =
        `<div class="empty-cart">${isPt() ? "Sua sacola está vazia." : "Your cart is empty."} <a href="#cardapio" data-go-menu>${isPt() ? "Ver cardápio →" : "Browse the menu →"}</a></div>`;
    else
      $("cartItems").innerHTML = entries
        .map(([id, q]) => {
          const p = products.find((x) => x.id === id);
          return `<div class="cart-row"><div class="cart-thumb" style="background-image:url('${p.image}')"></div><div><h4>${productText(p, "name")}</h4><small>${money(p.price)} · ${catLabel(p.category)}</small><div class="quantity"><button data-qty="${id}" data-delta="-1" aria-label="${isPt() ? "Remover um" : "Remove one"}">−</button><span>${q}</span><button data-qty="${id}" data-delta="1" aria-label="${isPt() ? "Adicionar um" : "Add one"}">+</button></div></div><b>${money(p.price * q)}</b></div>`;
        })
        .join("");
    document
      .querySelectorAll("[data-qty]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          changeQty(b.dataset.qty, Number(b.dataset.delta)),
        ),
      );
    document
      .querySelectorAll("[data-go-menu]")
      .forEach((b) =>
        b.addEventListener("click", () => window.showScreen("homeScreen")),
      );
    const subtotal = entries.reduce(
      (n, [id, q]) => n + products.find((p) => p.id === id).price * q,
      0,
    ),
      delivery = subtotal ? 6.9 : 0;
    $("subtotal").textContent = money(subtotal);
    $("delivery").textContent = money(delivery);
    $("total").textContent = money(subtotal + delivery);
  }
  let timer;
  function toast(msg) {
    $("toast").textContent = msg;
    $("toast").classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => $("toast").classList.remove("show"), 1900);
  }
  $("placeOrder").addEventListener("click", () => {
    if (!cart.size) {
      toast("Add a dish to your cart first");
      return;
    }
    if (!$("address").value.trim()) {
      $("address").focus();
      toast("Enter your delivery address");
      return;
    }
    toast("Order received! Sakura will confirm shortly.");
    $("addressLabel").textContent = $("address").value;
    cart.clear();
    renderCart();
  });
  $("addressFocus").addEventListener("click", () => $("address").focus());
  $("address").addEventListener("input", () => {
    $("addressLabel").textContent =
      $("address").value || "Add your delivery address";
  });
  $("backMenu").addEventListener("click", () =>
    window.showScreen("homeScreen"),
  );
  window.sakuraToast = toast;
  renderCategories();
  renderProducts();
  renderCart();
  window.addEventListener("sakura-language-change", () => {
    renderCategories();
    renderProducts();
    renderCart();
  });
  window.addEventListener("load", () =>
    setTimeout(
      () =>
        document.getElementById("splashScreen").classList.add("splash-hidden"),
      2100,
    ),
  );
})();
