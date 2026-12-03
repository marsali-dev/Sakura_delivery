
(() => {
  window.sakuraLang = "en";
  const $ = (s) => document.querySelector(s);
  const copy = {
    en: {
      delivery: "DELIVER TO",
      address: "Your address",
      special: "WEEKLY SPECIAL",
      headline: "A festival<br>of flavor.",
      deal: "Your favorite sushi combo<br>with 20% off",
      order: "ORDER NOW",
      welcome: "HELLO, WE'RE GLAD YOU'RE HERE", 
      craving: "What are we <em>craving?</em>",
      open: "Open",
      view: "View all",
      selection: "YOUR SELECTION",
      cart: "Your cart",
      empty: "Your cart is empty.",
      browse: "Browse the menu →",
      where: "DELIVERY ADDRESS",
      addAddress: "Add your delivery address",
      payment: "PAYMENT METHOD",
      choose: "Choose at checkout",
      subtotal: "Subtotal",
      deliveryFee: "Delivery",
      total: "Order total",
      addressLabel: "DELIVERY ADDRESS",
      placeholder: "Street, number, apartment",
      paymentLabel: "PAYMENT",
      orderButton: "Place order",
      confirm: "The restaurant will confirm your order shortly.",
      profileWelcome: "WELCOME TO SAKURA",
      account: "Your account",
      orders: "My orders",
      favorites: "Favorites",
      addresses: "Saved addresses",
      preferences: "Preferences",
      profileNote: "Made with care, every day.",
      home: "Home",
      menu: "Menu",
      cartTab: "Cart",
      profile: "Profile",
    },
    pt: {
      delivery: "ENTREGAR EM",
      address: "Seu endereço",
      special: "ESPECIAL DA SEMANA",
      headline: "Um festival<br>de sabores.",
      deal: "Seu combinado favorito<br>com 20% de desconto",
      order: "PEDIR AGORA",
      welcome: "OLÁ, QUE BOM TER VOCÊ AQUI",
      craving: "O que vamos <em>saborear?</em>",
      open: "Aberto",
      view: "Ver todos",
      selection: "SUA SELEÇÃO",
      cart: "Sacola",
      empty: "Sua sacola está vazia.",
      browse: "Ver cardápio →",
      where: "LOCAL DE ENTREGA",
      addAddress: "Informe seu endereço",
      payment: "FORMA DE PAGAMENTO",
      choose: "Escolha ao finalizar",
      subtotal: "Subtotal",
      deliveryFee: "Entrega",
      total: "Total do pedido",
      addressLabel: "ENDEREÇO DE ENTREGA",
      placeholder: "Rua, número, complemento",
      paymentLabel: "PAGAMENTO",
      orderButton: "Fazer pedido",
      confirm: "A loja confirmará seu pedido em seguida.",
      profileWelcome: "BEM-VINDO AO SAKURA",
      account: "Sua conta",
      orders: "Meus pedidos",
      favorites: "Favoritos",
      addresses: "Meus endereços",
      preferences: "Preferências",
      profileNote: "Feito com carinho, todos os dias.",
      home: "Início",
      menu: "Cardápio",
      cartTab: "Sacola",
      profile: "Perfil",
    },
  };
  function setLanguage(lang) {
    window.sakuraLang = lang;
    const t = copy[lang];
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    $(".location span:nth-child(2)").innerHTML =
      `${t.delivery}<b>${t.address}</b>`;
    $(".promo-copy>span").textContent = t.special;
    $(".promo h1").innerHTML = t.headline;
    $(".promo p").innerHTML = t.deal;
    $(".promo-copy a").innerHTML = `${t.order} <b>↗</b>`;
    $(".promo-stamp small").textContent = lang === "pt" ? "FRESCO" : "FRESH";
    $(".welcome>div>span").textContent = t.welcome;
    $(".welcome h2").innerHTML = t.craving;
    $(".open-badge").innerHTML = `<i></i> ${t.open}`;
    $(".menu-meta a").innerHTML = `${t.view} <span>→</span>`;
    $(".checkout-title small").textContent = t.selection;
    $(".checkout-title h2").textContent = t.cart;
    $(".delivery-card small").textContent = t.where;
    $("#addressLabel").textContent = $("#address").value || t.addAddress;
    $(".payment-card small").textContent = t.payment;
    $(".payment-card b").textContent = t.choose;
    const rows = document.querySelectorAll(".summary-row span");
    rows[0].textContent = t.subtotal;
    rows[1].textContent = t.deliveryFee;
    rows[2].textContent = t.total;
    $('.input-label[for="address"]').textContent = t.addressLabel;
    $("#address").placeholder = t.placeholder;
    $('.input-label[for="payment"]').textContent = t.paymentLabel;
    $("#placeOrder").innerHTML = `${t.orderButton} <span>→</span>`;
    $(".secure-note").textContent = t.confirm;
    $(".profile-head small").textContent = t.profileWelcome;
    $(".profile-head h2").textContent = t.account;
    const items = document.querySelectorAll(".profile-menu button span");
    [t.orders, t.favorites, t.addresses, t.preferences].forEach(
      (v, i) => (items[i].textContent = v),
    );
    $(".profile-note").innerHTML =
      `${t.profileNote}<br><small>SAKURA · ${lang === "pt" ? "COZINHA JAPONESA" : "JAPANESE KITCHEN"}</small>`;
    const paymentOptions =
      lang === "pt"
        ? ["Pix", "Cartão na entrega", "Dinheiro"]
        : ["Credit or debit card", "Apple Pay", "Cash on delivery"];
    document
      .querySelectorAll("#payment option")
      .forEach((option, i) => (option.textContent = paymentOptions[i]));
    const tabs = document.querySelectorAll(".nav-item");
    [t.home, t.menu, t.cartTab, t.profile].forEach(
      (v, i) => (tabs[i].lastChild.textContent = v),
    );
    $("#languageToggle").textContent = lang === "en" ? "PT" : "EN";
    $("#languageToggle").setAttribute(
      "aria-label",
      lang === "en"
        ? "Mudar idioma para português"
        : "Change language to English",
    );
    document.dispatchEvent(new CustomEvent("sakura-language-change"));
  }
  $("#languageToggle").addEventListener("click", () =>
    setLanguage(window.sakuraLang === "en" ? "pt" : "en"),
  );
})();
